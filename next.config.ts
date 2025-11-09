/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Enables static export
  distDir: 'out', // Exports static files to `out/`
  images: {
    unoptimized: true, // Required because `next export` doesn't support Next.js Image Optimization
  },
};

module.exports = nextConfig;
