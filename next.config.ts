import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 88, 92],
  },
  devIndicators: false,
};

export default nextConfig;
