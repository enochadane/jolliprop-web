import { NextResponse } from 'next/server';
import { RetsRepository } from '../../../repositories/RetsRepository';

export const POST = async (req: Request) => {
  const data = await req.json();
  const retsDB = new RetsRepository();
  const results = await retsDB.getListings(data);

  const processedResults = await Promise.all(
    results['listings'].map(async (listing: any) => {
      const photos = await retsDB.getPhotos(listing.ml_num);
      return {
        ...listing,
        photos: photos,
      };
    })
  );
  return NextResponse.json(
    {
      numResults: results['numResults'],
      listings: processedResults,
      extra: 'this is just a test',
    },
    { status: 200 }
  );
};
