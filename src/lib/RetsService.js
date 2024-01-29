const {RetsData} = require('../schemas/retsdata');
const { eq, desc, isNull, inArray, and} = require('drizzle-orm');
const { S3Client, ListObjectsV2Command } = require('@aws-sdk/client-s3')

const s3Bucket = new S3Client({ region: 'us-west-2', credentials: {
  accessKeyId: process.env.S3_ACCESS_KEY_ID,
  secretAccessKey: process.env.S3_SECRET_ACCESS_KEY
} })


class RetsService {
  constructor(db) {
    this.db = db;
  }
  
  findRetsDataByMLNum = async (mlNum) => {
    console.log('Find');
    console.log(mlNum);
    const result = await this.db.select().from(RetsData).where(eq(RetsData.ml_num, mlNum));
    if (result.length > 0) {
      return result[0];
    } else {
      return result;   
    }
  }

  addRetsData = async (retsData) => {
    const insRes = await this.db.insert(RetsData).values(retsData);
  }

  updateRetsData = async (retsData) => {
    const updRes = await this.db.update(RetsData).set(retsData).where(eq(RetsData.uuid, retsData.uuid));
  }

  getPhotolessRecords = async (limit) => {
    const result = await this.db.select().from(RetsData).where(isNull(RetsData.photosFetchedOn)).limit(limit).orderBy(desc(RetsData.createdAt));
    return result;
  }

  setPhotosFetched = async (mlnums) => {
    const updRes = await this.db.update(RetsData).set({"photosFetchedOn": new Date()}).where(inArray(RetsData.ml_num, mlnums));
  }

  getListings = async (searchCriteria, limit = 27) => {
    const tableWhere = []
    Object.keys(searchCriteria).forEach((srchFld) => {
      tableWhere.push(eq(RetsData[srchFld], searchCriteria[srchFld]));
    })
    console.log(tableWhere);
    const result = await this.db.select().from(RetsData).where(and(...tableWhere)).limit(limit).orderBy(desc(RetsData.createdAt));
    
    return result;
  }

  getPhotos = async (mlnum) => {
    const command = new ListObjectsV2Command({
      "Bucket": 'jolliprop-bucket-dev',
      "Delimiter": "/",
      "Prefix": 'retsphotos/'+mlnum+'/'
    });
    const response = await s3Bucket.send(command);
    const photoUrls = response.Contents.map((file) => {
      return file.Key;
    });
    //console.log(response);
    return photoUrls;
  }

}

exports.RetsService = RetsService;
