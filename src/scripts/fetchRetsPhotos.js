/* eslint-disable no-await-in-loop */
const console = require('console');
const rets = require('@rechat/rets-client');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { RetsService } = require('../repositories/RetsRepository');
const { neon } = require('@neondatabase/serverless');
const { RetsData: schema } = require('../schemas/retsdata');
const { drizzle } = require('drizzle-orm/neon-http');

const sql = neon(
  'postgresql://wocketships:Axw9Hp4nICkZ@ep-tight-scene-a5k5hdz7.us-east-2.aws.neon.tech/jolliprop?sslmode=require'
);
const db = drizzle(sql, { schema });
const retsDB = new RetsService(db);

const s3Bucket = new S3Client({
  region: 'us-west-2',
  credentials: {
    accessKeyId: 'AWS_ID_PLACEHOLDER',
    secretAccessKey: 'AWS_SECRET_PLACEHOLDER',
  },
});

const handler = async (event) => {
  console.log(event);

  const clientSettings = {
    loginUrl: 'http://rets.torontomls.net:6103/rets-treb3pv/server/login',
    username: 'D22htg',
    password: 'D$3d782',
    version: 'RETS/1.7',
    userAgent: 'Harvast',
    method: 'GET', // this is the default, or for some servers you may want 'POST'
  };

  const limit = 50;

  console.log(`Fetching ${limit}`);

  const res = await retsDB.getPhotolessRecords(limit);

  const mlnums = res.map((location) => location.ml_num);
  console.log(mlnums);
  console.log(mlnums.length);
  await rets.getAutoLogoutClient(clientSettings, (client) => {
    console.log('Get resources');
    return client.metadata
      .getResources()
      .then(() => {
        //console.log('Resource data')
        //console.log(data)
      })
      .then(() => {
        //console.log('Then 2')
        return client.objects
          .getAllObjects('Property', 'Photo', mlnums, {
            alwaysGroupObjects: true,
            ObjectData: '*',
          })
          .then(async (photoResults) => {
            console.log('Got Photo results');
            //console.log(photoResults)
            for (let i = 0; i < photoResults.objects.length; i += 1) {
              if (photoResults.objects[i].error) {
                console.log(`Error: ${photoResults.objects[i].error}`);
              } else if (photoResults.objects[i].data) {
                // console.log(photoResults.objects[i].data)
                const folder = `retsphotos/${photoResults.objects[i].headerInfo.contentId}`;

                const buf = Buffer.from(photoResults.objects[i].data, 'base64');
                const s3data = new PutObjectCommand({
                  Bucket: 'jolliprop-bucket-dev',
                  Key: `${folder}/photo${
                    photoResults.objects[i].headerInfo.objectId
                  }.${
                    photoResults.objects[i].headerInfo.contentType.match(
                      /\w+\/(\w+)/i
                    )[1]
                  }`,
                  Body: buf,
                  ContentEncoding: 'base64',
                });
                // console.log(`Send ${photoResults.objects[i].headerInfo.contentId}`)
                // console.log(s3data)
                try {
                  await s3Bucket.send(s3data);
                  //console.log('Response obtained', data)
                } catch (err) {
                  console.error('Error in uploading to S3 bucket', err);
                  throw err;
                }
              }
              // retsTest2()
            }
            console.log('Update fetched photos');
            try {
              await retsDB.setPhotosFetched(mlnums);
            } catch (err) {
              console.log('DB Error');
              console.log(err);
            }
          })
          .catch((e) => {
            console.log('Error fetching photos');
            console.log(e);
          });
      });
  });
};

handler();

exports.handler = handler;
