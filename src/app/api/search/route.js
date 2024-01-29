import { NextResponse } from "next/server";

const { RetsService } = require('../../../lib/RetsService');
const { neon } = require('@neondatabase/serverless');
const { RetsData: schema } = require('../../../schemas/retsdata');
const { drizzle } = require('drizzle-orm/neon-http');

const sql = neon(process.env.NEON_URL);
const db = drizzle(sql, {schema});
const retsDB = new RetsService(db);

// To handle a GET request to /api
export async function GET(request) {
  const city = request.nextUrl.searchParams.get('city');
  const limit = request.nextUrl.searchParams.get('limit');
  const results = await retsDB.getListings({"municipality": city}, limit);
  const processedResults = await Promise.all(results.map(async listing => {
    const photos = await retsDB.getPhotos(listing.ml_num);
    return {
        ...listing,
        photos: photos
    }
  }));
  return NextResponse.json({ listings: processedResults }, { status: 200 });
}