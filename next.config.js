/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Optional: Enable static exports if strict static hosting is needed
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;