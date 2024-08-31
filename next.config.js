/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY,
  },
  images: {
    domains: [
      'www.gravatar.com',
      'complego.com',
      'jolliprop-bucket-dev.s3.us-west-2.amazonaws.com',
    ],
    unoptimized: true,
  },
  async redirects() {
    return [];
  },
};

module.exports = nextConfig;
