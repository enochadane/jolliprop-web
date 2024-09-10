/* eslint-disable no-unused-vars */
const { RetsData } = require('../schemas/retsdata');
const {
  eq,
  desc,
  isNull,
  inArray,
  and,
  between,
  gte,
  lte,
  count,
  asc,
  sql,
  ilike,
  leftJoin,
  isNotNull,
} = require('drizzle-orm');
const { S3Client, ListObjectsV2Command } = require('@aws-sdk/client-s3');
const { neon } = require('@neondatabase/serverless');
const { RetsData: schema } = require('@/schemas/retsdata');
const { VowData } = require('@/schemas/vowdata');
const { drizzle } = require('drizzle-orm/neon-http');
const { resourceLimits } = require('worker_threads');
const dayjs = require('dayjs');
const utc = require('dayjs/plugin/utc');
const timezone = require('dayjs/plugin/timezone');
const console = require('console');
const {
  parseAreaRange,
  isWithinRange,
} = require('@/utils/homeValueCalculator');

dayjs.extend(utc);
dayjs.extend(timezone);

dayjs.tz.setDefault('America/Toronto');

require('dotenv').config({
  path: '.env.local',
});

const neonConnection = neon(process.env.NEON_URL);

const s3Bucket = new S3Client({
  region: 'us-west-2',
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
  },
});

class RetsRepository {
  constructor() {
    this.db = drizzle(neonConnection, { schema, logger: true });
  }

  getHomesInRadius = async (
    latitude,
    longitude,
    tableWhere,
    radiusInKm = 10
  ) => {
    const radiusInMeters = radiusInKm * 1000;

    const distanceFormula = sql`
      6371000 * acos(
        cos(radians(${latitude}))
        * cos(radians(${RetsData.latitude}))
        * cos(radians(${RetsData.longitude}) - radians(${longitude}))
        + sin(radians(${latitude}))
        * sin(radians(${RetsData.latitude}))
      )
    `;

    const homes = await this.db
      .select({
        ml_num: RetsData.ml_num,
        sp_dol: VowData.sp_dol,
        soldDate: VowData.cd,
        sqft: RetsData.sqft,
        neighborhood: RetsData.community,
        bedrooms: RetsData.br,
        additionalBedrooms: RetsData.br_plus,
        bathrooms: RetsData.bath_tot,
        address: RetsData.addr,
        county: RetsData.county,
        municipality: RetsData.municipality,
        propertyType: RetsData.type_own1_out,
      })
      .from(RetsData)
      .leftJoin(VowData, eq(RetsData.ml_num, VowData.ml_num))
      .where(and(lte(distanceFormula, radiusInMeters), ...tableWhere))
      .orderBy(asc(VowData.sp_dol));

    return homes;
  };

  getSoldListings = async ({
    neighborhood,
    bedroom,
    bathroom,
    sqft,
    lat,
    lng,
    propertyType,
    radiusInKm,
  }) => {
    radiusInKm = radiusInKm ? radiusInKm : 10;
    const tableWhere = [];

    tableWhere.push(isNotNull(VowData.sp_dol));

    tableWhere.push(eq(RetsData.s_r, 'Sale'));

    if (bedroom) {
      tableWhere.push(
        sql`coalesce(${RetsData.br}, 0) + coalesce(${RetsData.br_plus}, 0) = ${bedroom}`
      );
    }
    if (bathroom) {
      tableWhere.push(eq(RetsData.bath_tot, bathroom));
    }

    if (propertyType && propertyType !== '') {
      tableWhere.push(eq(RetsData.type_own1_out, propertyType));
    }

    const proximityListings = await this.getHomesInRadius(
      lat,
      lng,
      tableWhere,
      radiusInKm
    );

    let neighborhoodListings = [];
    if (neighborhood) {
      const neighborhoodWhere = [...tableWhere];
      neighborhoodWhere.push(ilike(RetsData.community, neighborhood));

      neighborhoodListings = await this.db
        .select({
          ml_num: RetsData.ml_num,
          sp_dol: VowData.sp_dol,
          soldDate: VowData.cd,
          sqft: RetsData.sqft,
          neighborhood: RetsData.community,
          bedrooms: RetsData.br,
          additionalBedrooms: RetsData.br_plus,
          bathrooms: RetsData.bath_tot,
          address: RetsData.addr,
          county: RetsData.county,
          municipality: RetsData.municipality,
          propertyType: RetsData.type_own1_out,
        })
        .from(RetsData)
        .leftJoin(VowData, eq(RetsData.ml_num, VowData.ml_num))
        .where(and(...neighborhoodWhere))
        .orderBy(asc(VowData.sp_dol));
    }

    const listings = [
      ...proximityListings,
      ...neighborhoodListings.filter(
        (nl) => !proximityListings.some((pl) => pl.ml_num === nl.ml_num)
      ),
    ];

    const filteredListings = listings.filter((listing) => {
      if (!listing.sqft || listing.sqft === '') {
        return true;
      }
      const parsedSqft = parseAreaRange(listing.sqft);
      return isWithinRange(parsedSqft, sqft);
    });

    return filteredListings;
  };

  findRetsDataByMLNum = async (mlNum) => {
    const result = await this.db
      .select()
      .from(RetsData)
      .where(eq(RetsData.ml_num, mlNum));
    if (result.length > 0) {
      return result[0];
    } else {
      return result;
    }
  };

  addRetsData = async (retsData) => {
    await this.db.insert(RetsData).values(retsData);
  };

  updateRetsData = async (retsData) => {
    await this.db
      .update(RetsData)
      .set(retsData)
      .where(eq(RetsData.uuid, retsData.uuid));
  };

  getPhotolessRecords = async (limit) => {
    const result = await this.db
      .select()
      .from(RetsData)
      .where(isNull(RetsData.photosFetchedOn))
      .limit(limit)
      .orderBy(desc(RetsData.createdAt));
    return result;
  };

  setPhotosFetched = async (mlnums) => {
    await this.db
      .update(RetsData)
      .set({ photosFetchedOn: new Date() })
      .where(inArray(RetsData.ml_num, mlnums));
  };

  getListings = async (searchCriteria) => {
    const tableWhere = [];
    let tableHaving;
    const mappedFieldNames = { city: 'municipality' };
    const customFields = { br: 'br_combined' };
    const limit = searchCriteria.limit ? searchCriteria.limit : 27;
    const page = searchCriteria.page ? searchCriteria.page : 0;
    let sort = desc(RetsData['timestamp_sql']);
    if (searchCriteria.sort) {
      if (searchCriteria.sortDir) {
        if (searchCriteria.sortDir === 'desc') {
          sort = desc(RetsData[searchCriteria.sort]);
        } else {
          sort = asc(RetsData[searchCriteria.sort]);
        }
      } else {
        sort = asc(RetsData[searchCriteria.sort]);
      }
    }
    Object.keys(searchCriteria).forEach((srchFld) => {
      let retsSrchFld = mappedFieldNames[srchFld]
        ? RetsData[mappedFieldNames[srchFld]]
        : RetsData[srchFld];
      if (customFields[srchFld]) {
        retsSrchFld = customFields[srchFld];
      }
      let tmpWhere;
      let havingFunc;
      if (searchCriteria[srchFld]['eq']) {
        if (srchFld == 'municipality' || srchFld == 'city') {
          //sql`lower(${users.name}) = 'aaron'`
          //tmpWhere = sql`lower(${retsSrchFld}) = '${searchCriteria[srchFld]['eq'].toLowerCase()}'`
          tmpWhere = ilike(
            retsSrchFld,
            searchCriteria[srchFld]['eq'].toLowerCase()
          );
          console.log(tmpWhere);
          //tmpWhere = ilike(retsSrchFld, searchCriteria[srchFld]['eq']);
        } else {
          tmpWhere = eq(retsSrchFld, searchCriteria[srchFld]['eq']);
        }
        havingFunc = ({ br_combined }) =>
          eq(br_combined, searchCriteria[srchFld]['eq']);
      } else if (searchCriteria[srchFld]['set']) {
        tmpWhere = inArray(retsSrchFld, searchCriteria[srchFld]['set']);
        havingFunc = ({ br_combined }) =>
          inArray(br_combined, searchCriteria[srchFld]['set']);
      } else if (
        searchCriteria[srchFld]['min'] &&
        searchCriteria[srchFld]['max']
      ) {
        tmpWhere = between(
          retsSrchFld,
          searchCriteria[srchFld]['min'],
          searchCriteria[srchFld]['max']
        );
        havingFunc = ({ br_combined }) =>
          between(
            br_combined,
            searchCriteria[srchFld]['min'],
            searchCriteria[srchFld]['max']
          );
      } else if (searchCriteria[srchFld]['min']) {
        tmpWhere = gte(retsSrchFld, searchCriteria[srchFld]['min']);
        havingFunc = ({ br_combined }) =>
          gte(br_combined, searchCriteria[srchFld]['min']);
      } else if (searchCriteria[srchFld]['max']) {
        tmpWhere = lte(retsSrchFld, searchCriteria[srchFld]['max']);
        havingFunc = ({ br_combined }) =>
          lte(br_combined, searchCriteria[srchFld]['max']);
      } else if (searchCriteria[srchFld]['starts']) {
        tmpWhere = ilike(retsSrchFld, searchCriteria[srchFld]['starts'] + '%');
      }
      if (srchFld == 'br') {
        tableHaving = havingFunc;
      } else {
        tableWhere.push(tmpWhere);
      }
    });

    const numberOfListingsRes = await this.db
      .select({
        value: count(),
        br_combined: sql`coalesce(${RetsData.br},0)+coalesce(${RetsData.br_plus},0)`,
      })
      .from(RetsData)
      .where(and(...tableWhere))
      .groupBy(RetsData.br, RetsData.br_plus)
      .having(tableHaving);

    let numberOfListings = 0;
    numberOfListingsRes.forEach((cntRes) => {
      numberOfListings = numberOfListings + cntRes.value;
    });

    const listings = await this.db
      .select({
        ...RetsData,
        br_combined: sql`coalesce(${RetsData.br},0)+coalesce(${RetsData.br_plus},0)`,
        sp_dol: VowData.sp_dol,
        cd: VowData.cd,
      })
      .from(RetsData)
      .leftJoin(VowData, eq(RetsData.ml_num, VowData.ml_num))
      .where(and(...tableWhere))
      .groupBy((t) => [RetsData.uuid, VowData.cd, VowData.sp_dol])
      .having(tableHaving)
      .orderBy(sort)
      .limit(limit)
      .offset(page * limit);
    //console.log(listings);
    const processedListings = listings.map((listing) => {
      let newListing = {};
      Object.keys(listing).forEach((listingKey) => {
        if (listing[listingKey] instanceof Date) {
          //console.log('Is Date' + listing[listingKey]);
          const tzAdjust = dayjs(listing[listingKey])
            .tz('America/Toronto')
            .format()
            .toString()
            .slice(-6);
          const fakeDate =
            dayjs(listing[listingKey]).utc().format().toString().slice(0, -1) +
            tzAdjust;
          newListing[listingKey] = dayjs(fakeDate).utc().toISOString();
          //newListing[listingKey] = listing[listingKey];
        } else {
          newListing[listingKey] = listing[listingKey];
        }
        //console.log(listingKey + ' ' + typeof listing[listingKey]);
      });
      return newListing;
    });
    return { numResults: numberOfListings, listings: processedListings };
  };

  getPhotos = async (mlnum) => {
    const command = new ListObjectsV2Command({
      Bucket: 'jolliprop-bucket-dev',
      Delimiter: '/',
      Prefix: 'retsphotos/' + mlnum + '/',
    });
    const response = await s3Bucket.send(command);
    const photoUrls = response.Contents?.map((file) => {
      return file.Key;
    });
    return photoUrls;
  };
}

exports.RetsRepository = RetsRepository;
