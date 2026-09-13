/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'itn.1117.tokyo',
      },
      {
        protocol: 'https',
        hostname: 'moukimou.com',
      },
      {
        protocol: 'https',
        hostname: 'kld-magazine.sakura.ne.jp',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
