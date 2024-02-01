/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['www.gravatar.com', 'complego.com'],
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
