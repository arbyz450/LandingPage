/**
 * While the pictures and films are licensed stock (content/credits.ts), keep
 * the files themselves out of image search: there they would appear under a
 * Huizar page title without their "(Representative image)" tag. `noindex` is
 * the directive for an image response; `noimageindex` is added for crawlers
 * that read it. Delete this once every placeholder is the firm's own work.
 */
const PLACEHOLDER_MEDIA_HEADERS = [{ key: "X-Robots-Tag", value: "noindex, noimageindex" }];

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
    // Sources in public/images are at most 2560 px wide (1280 CSS px at 2x),
    // so no larger variant is ever encoded.
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
    // Optimised images are cached for 31 days, in the browser and on the server.
    // Their URL only changes with the file name, so a picture replaced under the
    // same name can be served stale for that long: give the new file a new name,
    // or clear .next/cache/images (and any CDN image cache) when deploying it.
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      { source: "/images/:path*", headers: PLACEHOLDER_MEDIA_HEADERS },
      { source: "/media/:path*", headers: PLACEHOLDER_MEDIA_HEADERS },
      { source: "/_next/image", headers: PLACEHOLDER_MEDIA_HEADERS },
    ];
  },
};
