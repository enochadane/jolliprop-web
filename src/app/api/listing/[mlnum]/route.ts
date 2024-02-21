import { NextRequest, NextResponse } from 'next/server';

const { RetsRepository } = require('@/repositories/RetsRepository');

// To handle a GET request to /api
export const GET = async (
  req: NextRequest,
  { params }: { params: { mlnum: string } }
) => {
  const retsDB = new RetsRepository();
  const results = await retsDB.getListings({ ml_num: {"eq": params.mlnum }}, 1);
  const processedResults = await Promise.all(
    results['listings'].map(async (listing: any) => {
      const photos = await retsDB.getPhotos(listing.ml_num);
      return {
        ...listing,
        photos: photos,
      };
    })
  );
  return NextResponse.json({ listing: processedResults[0] }, { status: 200 });
};
