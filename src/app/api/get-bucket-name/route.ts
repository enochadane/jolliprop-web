import { NextResponse } from 'next/server';

export const GET = () => {
  const bucketName = process.env.S3_IMAGE_BUCKET_URL;

  return NextResponse.json({ bucketName }, { status: 200 });
};
