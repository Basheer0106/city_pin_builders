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
      // Pages: keep them in the CDN for only a few minutes (Next's default is a whole year), so a new deploy reaches phones quickly.
      { source: "/", headers: [{ key: "Cache-Control", value: "public, max-age=0, s-maxage=300, stale-while-revalidate=600" }] },
      { source: "/:page(privacy|terms|review)", headers: [{ key: "Cache-Control", value: "public, max-age=0, s-maxage=300, stale-while-revalidate=600" }] },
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
