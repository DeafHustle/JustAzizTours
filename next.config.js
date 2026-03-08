/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'source.unsplash.com'],
    unoptimized: true // For static export to Netlify
  },
  output: 'export', // Static export for Netlify
  trailingSlash: true,
}

module.exports = nextConfig
