/**
 * @jest-environment node
 */
const { NextResponse } = require("next/server");
const { RetsRepository } = require('@/repositories/RetsRepository');

const handler = async (req) => {

  let queryVars;
  if (!req.query) {  
    queryVars = Object.fromEntries(req.nextUrl.searchParams);
  } else {
    queryVars = req.query;
  }

  const retsDB = new RetsRepository();
  const results = await retsDB.getListings(queryVars);

  const processedResults = await Promise.all(results.map(async (listing) => {
    const photos = await retsDB.getPhotos(listing.ml_num);
    return {
        ...listing,
        photos: photos
    }
  }));
  return NextResponse.json({ listings: processedResults }, { status: 200 });
}

exports.GET = handler;
exports.handler = handler;