/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  devIndicators: false, // hides the Next.js "N" dev badge
  cacheComponents: true,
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
