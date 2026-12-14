import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    config.resolve.alias['@'] = path.join(__dirname, 'src');
    return config;
  },
  async redirects() {
    return [
      {
        source: '/technologies',
        destination: '/internship',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/send-message',
        destination: '/api/send-message',
      },
    ];
  },
};

export default nextConfig;
