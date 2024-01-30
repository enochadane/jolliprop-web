import { NextResponse } from "next/server";

const { RetsRepository } = require('@/repositories/RetsRepository');

// To handle a GET request to /api
export async function GET(request) {

  const limit = request.nextUrl.searchParams.get('limit');
  
  const retsDB = new RetsRepository();
  const results = await retsDB.getListings(Object.fromEntries(request.nextUrl.searchParams), limit);

  const processedResults = await Promise.all(results.map(async listing => {
    const photos = await retsDB.getPhotos(listing.ml_num);
    return {
        ...listing,
        photos: photos
    }
  }));
  return NextResponse.json({ listings: processedResults }, { status: 200 });
}