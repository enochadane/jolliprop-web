import { NextResponse } from 'next/server';

export const GET = async () => {
  const bucketName = await process.env.S3_IMAGE_BUCKET_URL;

  return NextResponse.json({ bucketName }, { status: 200 });
};
