/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'www.gravatar.com',
      'complego.com',
      'jolliprop-bucket-dev.s3.us-west-2.amazonaws.com',
    ],
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/for-sale',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
