/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    domains: ['via.placeholder.com', 'images.unsplash.com'],
  },
}

module.exports = nextConfig
