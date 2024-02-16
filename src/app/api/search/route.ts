import { NextResponse } from "next/server";
const { RetsRepository } = require('@/repositories/RetsRepository');

export const POST = async (req: Request) => {
  const data = await req.json();
  const retsDB = new RetsRepository();
  const results = await retsDB.getListings(data);

  const processedResults = await Promise.all(
    results.map(async (listing: any) => {
      const photos = await retsDB.getPhotos(listing.ml_num);
      return {
        ...listing,
        photos: photos,
      };
    })
  );
  return NextResponse.json({ listings: processedResults }, { status: 200 });
}
