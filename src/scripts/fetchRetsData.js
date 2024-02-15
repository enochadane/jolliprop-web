/* eslint-disable eqeqeq */
/* eslint-disable no-unreachable */
/* eslint-disable consistent-return */
const console = require('console');
const rets = require('@rechat/rets-client');
const through2 = require('through2');
const moment = require('moment');
const { v4: uuidv4 } = require('uuid');
const { RetsService } = require('../repositories/RetsRepository');
const { neon } = require('@neondatabase/serverless');
const { RetsData: schema } = require('../schemas/retsdata');
const { drizzle } = require('drizzle-orm/neon-http');
//const fs = require('fs');

const sql = neon(
  'postgresql://wocketships:Axw9Hp4nICkZ@ep-tight-scene-a5k5hdz7.us-east-2.aws.neon.tech/jolliprop?sslmode=require'
);
const db = drizzle(sql, { schema });
const retsDB = new RetsService(db);

function outputFields(obj, opts) {
  if (!obj) {
    console.log(`      ${JSON.stringify(obj)}`);
  } else {
    // if (!opts) opts = {};

    let excludeFields;
    let loopFields;
    if (opts.exclude) {
      excludeFields = opts.exclude;
      loopFields = Object.keys(obj);
    } else if (opts.fields) {
      loopFields = opts.fields;
      excludeFields = [];
    } else {
      loopFields = Object.keys(obj);
      excludeFields = [];
    }
    for (let i = 0; i < loopFields.length; i += 1) {
      if (excludeFields.indexOf(loopFields[i]) != -1) {
        /* eslint-disable no-continue */
        continue;
      }
      if (typeof obj[loopFields[i]] == 'object') {
        console.log(
          `      ${loopFields[i]}: ${JSON.stringify(
            obj[loopFields[i]],
            null,
            2
          ).replace(/\n/g, '\n      ')}`
        );
      } else {
        console.log(
          `      ${loopFields[i]}: ${JSON.stringify(obj[loopFields[i]])}`
        );
      }
    }
  }
  console.log('');
}

function processRow(row, stringFields, dateFields) {
  const lcaseRow = {};
  Object.keys(row).forEach((key) => {
    let newVal = row[key];
    const lKey = key.toLowerCase();
    if (stringFields.indexOf(lKey) < 0) {
      if (newVal == '') newVal = null;
    }
    if (dateFields.indexOf(lKey) >= 0) {
      if (row[key] === '') {
        newVal = null;
      } else {
        newVal = new Date(row[key]);
      }
    }
    lcaseRow[lKey] = newVal;
  });

  return lcaseRow;
}

function doAsyncProcessing(
  row,
  index,
  propType,
  callback,
  stringFields,
  dateFields
) {
  //fs.writeFileSync('./retsdata.json', JSON.stringify(row), { flag: 'a+' }, err => {});
  retsDB.findRetsDataByMLNum(row.Ml_num).then((data) => {
    if (data && data.uuid) {
      row['updatedAt'] = new Date(moment().toISOString());
      retsDB.updateRetsData(processRow(row, stringFields, dateFields));
    } else {
      const retsUuid = uuidv4();
      //const roomUuid = uuidv4()
      const lcaseRow = processRow(row, stringFields, dateFields);
      console.log(lcaseRow);
      const processedRow = {
        ...lcaseRow,
        building_type: propType,
        createdAt: new Date(moment().toISOString()),
        updatedAt: new Date(moment().toISOString()),
        uuid: retsUuid,
      };
      console.log(processedRow);
      retsDB.addRetsData(processedRow);
    }
    callback();
  });
}

const handler = async () => {
  //console.log(event)
  const processedProperties = [];
  const stringFields = [];
  const dateFields = [];
  Object.keys(schema).forEach((attObjKey) => {
    const attObj = schema[attObjKey];
    if (attObj.dataType == 'string') {
      stringFields.push(attObjKey);
    } else if (attObj.dataType == 'date') {
      dateFields.push(attObjKey);
    }
  });

  /*
  itemdata = fs.readFileSync('./retsdata.json', 'utf-8');
  const items = JSON.parse(itemdata);
  items.forEach(async (item, ind) => {
    await doAsyncProcessing(item, ind, 'Condo', () => {}, stringFields, dateFields)
  });
  return;
  //*/

  const clientSettings = {
    loginUrl: 'http://rets.torontomls.net:6103/rets-treb3pv/server/login',
    username: 'D22htg',
    password: 'D$3d782',
    version: 'RETS/1.7',
    userAgent: 'Harvast',
    method: 'GET', // this is the default, or for some servers you may want 'POST'
  };
  let count = 0;
  const propTypes = [];
  if (parseInt(moment().format('H'), 10) % 2 == 0) {
    propTypes.push('Residential');
  } else {
    propTypes.push('Condo');
  }
  await Promise.all(
    propTypes.map((propType) =>
      rets.getAutoLogoutClient(
        clientSettings,
        (client) =>
          new Promise((resolve, reject) => {
            console.log(`========  Streamed Results for ${propType}  ========`);
            const propDate = moment()
              .utcOffset('-05:00')
              .subtract(2, 'h')
              .startOf('hour')
              .format('YYYY-MM-DDTHH:mm:00');
            // let propType = 'Residential'
            const streamResult = client.search.stream.query(
              'Property',
              `${propType}Property`,
              `((Timestamp_sql=${propDate}+) | (Pix_updt=${propDate}+))`
            );
            const processorStream = through2.obj(
              (strevent, encoding, callback) => {
                switch (strevent.type) {
                  case 'headerInfo':
                    console.log('   ~~~~~~~~~ Header Info ~~~~~~~~~');
                    outputFields(strevent.payload, {});
                    callback();
                    break;
                  case 'data':
                    // event.payload is an object representing a single row of results
                    // make sure callback is called only when all processing is complete
                    count += 1;
                    // outputFields(strevent.payload, {})
                    doAsyncProcessing(
                      strevent.payload,
                      count,
                      propType,
                      callback,
                      stringFields,
                      dateFields
                    );
                    break;
                  case 'done':
                    // event.payload is an object containing a count of rows actually received, plus some other things
                    // now we can resolve the auto-logout promise
                    resolve(strevent.payload.rowsReceived);
                    callback();
                    break;
                  case 'error':
                    // event.payload is an Error object
                    console.log(
                      `Error streaming RETS results: ${strevent.payload}`
                    );
                    streamResult.retsStream.unpipe(processorStream);
                    processorStream.end();
                    // we need to reject the auto-logout promise
                    reject(strevent.payload);
                    callback();
                    break;
                  default:
                    // ignore other events
                    callback();
                }
              }
            );
            streamResult.retsStream.pipe(processorStream);
          })
      )
    )
  );

  return {
    statusCode: 200,
    body: JSON.stringify({ total: count, properties: processedProperties }),
  };
};

handler();

exports.handler = handler;
