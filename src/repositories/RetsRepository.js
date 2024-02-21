const {RetsData} = require('../schemas/retsdata');
const { eq, desc, isNull, inArray, and, between, gte, lte, count, asc} = require('drizzle-orm');
const { S3Client, ListObjectsV2Command } = require('@aws-sdk/client-s3');
const { neon } = require('@neondatabase/serverless');
const { RetsData: schema } = require('@/schemas/retsdata');
const { drizzle } = require('drizzle-orm/neon-http');

require('dotenv').config({
  path: '.env.local',
});

const sql = neon(process.env.NEON_URL);

const s3Bucket = new S3Client({
  region: 'us-west-2',
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
  },
});

class RetsRepository {
  constructor() {
    this.db = drizzle(sql, { schema });
  }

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
    const mappedFieldNames = { city: 'municipality' };
    const limit = searchCriteria.limit ? searchCriteria.limit : 27;
    const page = searchCriteria.page ? searchCriteria.page : 0;
    let sort = desc(RetsData['createdAt']);
    if (searchCriteria.sort) {
      if (searchCriteria.sortDir) {
        if (searchCriteria.sortDir === "desc") {
          sort = desc(RetsData[searchCriteria.sort]);
        } else {
          sort = asc(RetsData[searchCriteria.sort]);
        }
      } else {
        sort = asc(RetsData[searchCriteria.sort]);
      }
    }
    Object.keys(searchCriteria).forEach((srchFld) => {
      const retsSrchFld = (mappedFieldNames[srchFld])?mappedFieldNames[srchFld]:srchFld;
      if (searchCriteria[srchFld]['eq']) {
        tableWhere.push(eq(RetsData[retsSrchFld], searchCriteria[srchFld]['eq']));        
      } else if (searchCriteria[srchFld]['set']) {
        tableWhere.push(inArray(RetsData[retsSrchFld], searchCriteria[srchFld]['set']))
      } else if (searchCriteria[srchFld]['min'] && searchCriteria[srchFld]['max']) {
        tableWhere.push(between(RetsData[retsSrchFld], searchCriteria[srchFld]['min'], searchCriteria[srchFld]['max']))
      } else if (searchCriteria[srchFld]['min']) {
        tableWhere.push(gte(RetsData[retsSrchFld], searchCriteria[srchFld]['min']))
      } else if (searchCriteria[srchFld]['max']) {
        tableWhere.push(lte(RetsData[retsSrchFld], searchCriteria[srchFld]['max']))
      }
    })

    const numberOfListings = await this.db.select({ value: count() }).from(RetsData).where(and(...tableWhere));

    const listings = await this.db.select().from(RetsData).where(and(...tableWhere)).orderBy(sort).limit(limit).offset((page * limit));
    
    return {"numResults": numberOfListings[0].value, "listings": listings};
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
