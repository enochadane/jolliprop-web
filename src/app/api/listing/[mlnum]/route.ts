import { NextApiRequest } from "next";
import { NextResponse } from "next/server";

const { RetsService } = require('../../../../lib/RetsService');
const { neon } = require('@neondatabase/serverless');
const { RetsData: schema } = require('../../../../schemas/retsdata');
const { drizzle } = require('drizzle-orm/neon-http');

const sql = neon(process.env.NEON_URL);
const db = drizzle(sql, {schema});
const retsDB = new RetsService(db);

// To handle a GET request to /api
export async function GET(req: NextApiRequest, { params }: { params: { mlnum: string }} ) {
  const results = await retsDB.getListings({"ml_num": params.mlnum}, 1);
  const processedResults = await Promise.all(results.map(async (listing: any) => {
    const photos = await retsDB.getPhotos(listing.ml_num);
    return {
        ...listing,
        photos: photos
    }
  }));
  return NextResponse.json({ listing: processedResults[0] }, { status: 200 });
}