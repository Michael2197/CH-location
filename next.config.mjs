/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'chairlocation.com',
      },
      {
        protocol: 'https',
        hostname: 'www.chairlocation.com',
      },
      {
        protocol: 'https',
        hostname: 'chairlocation.s3.eu-central-1.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'api.chairlocation.com',
      },
    ],
  },
};

export default nextConfig;
