import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Old Wix addresses keep working: Google rankings and shared links land on the new pages.
  async redirects() {
    const to = (dest: string, sources: string[]) => sources.map((source) => ({ source, destination: dest, permanent: true }));
    return [
      ...to("/visit", ["/contact"]),
      ...to("/our-story", ["/about"]),
      ...to("/learn#teachers", ["/staff"]),
      ...to("/learn", ["/academics", "/book-online", "/service-page/:slug*"]),
      ...to("/murti", ["/50ft-badrinaath-mahadev"]),
      ...to("/events", ["/event-list", "/event-details/:slug*", "/event-details-registration/:slug*"]),
    ];
  },
  // The temporary vercel.app address must never compete with the real domain on Google.
  async headers() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  // Small photos for slow connections: AVIF where the browser has it, few sizes, kept for a month.
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 640, 828, 1080, 1440, 1920],
    imageSizes: [32, 96, 200, 320],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
