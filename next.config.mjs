/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Updated to match the new repository name (case-sensitive)
  basePath: '/Engine',
  assetPrefix: '/Engine/',
};

export default nextConfig;
