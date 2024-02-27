import { IListing } from '@/types/listings';

export const mapListingData = (data: any): IListing => {
  return {
    uuid: data.uuid,
    totalParkingSpaces: data.tot_park_spcs,
    hasLink: data.link_yn,
    realtor: data.rltr,
    heatingSystem: data.heating,
    laundryLevel: data.laundry_lev,
    legalDescription: data.legal_desc,
    levels: {
      level1: data.level1,
      level2: data.level2,
      level3: data.level3,
      level4: data.level4,
      level5: data.level5,
      level6: data.level6,
      level7: data.level7,
      level8: data.level8,
      level9: data.level9,
      level10: data.level10,
      level11: data.level11,
      level12: data.level12,
    },
    lotSizeCode: data.lotsz_code,
    price: data.lp_dol,
    mlsNumber: data.ml_num,
    additionalText: data.ad_text,
    address: data.addr,
    saleOrRent: data.s_r,
    squareFeet: data.sqft,
    street: data.st,
    bedrooms: data.br,
    additionalBedrooms: data.br_plus,
    bathrooms: data.bath_tot,
    municipalityDistrict: data.municipality_district,
    municipality: data.municipality,
    picturesUpdated: data.pix_updt,
    insuranceBuilding: data.insur_bldg,
    municipalityCode: data.municipality_code,
    sharePercentage: data.share_perc,
    area: data.area,
    county: data.county,
    rooms: data.rms,
    yearBuilt: data.yr_built,
    garage: data.gar_spaces,
    style: data.style,
    additionalRooms: data.rooms_plus,
    photos: data.photos,
    createdAt: data.createdAt,
  };
};

export const mapListings = (listings: any[]) => {
  return listings?.map((listing) => mapListingData(listing));
};
