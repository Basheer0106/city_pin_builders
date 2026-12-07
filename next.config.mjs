/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  devIndicators: false, // hides the Next.js "N" dev badge
  cacheComponents: true,
  partialPrefetching: true,
  // Long-lived cache for the site's fixed images and videos, so browsers and a CDN (e.g. Cloudflare) keep them instead of
  // downloading again. Files whose content changes get a new name or a ?v= number in the code. Photos and videos uploaded
  // from the admin panel get unique names and are cached for a year (see app/uploads/[name]/route.js).
  async headers() {
    const week = "public, max-age=604800, stale-while-revalidate=86400";
    return [
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: week }] },
    ];
  },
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
