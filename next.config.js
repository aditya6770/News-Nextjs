/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "cdn.mos.cms.futurecdn.net",
      "cdn.cnn.com",
      "media.cnn.com",
      "ichef.bbci.co.uk",
      "dims.apnews.com",
      "images.ft.com",
      // add any other hostnames you see in NewsAPI article URLs
    ],
  },
};

module.exports = nextConfig;
