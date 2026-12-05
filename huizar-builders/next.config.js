/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  // A second build directory lets a dev server run beside a production one.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Fonts read by the social-image routes, should they ever render at request time.
  experimental: {
    outputFileTracingIncludes: {
      "/opengraph-image": ["./assets/fonts/**"],
      "/services/opengraph-image": ["./assets/fonts/**"],
      "/services/[slug]/opengraph-image": ["./assets/fonts/**"],
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560, 3840],
  },
};
