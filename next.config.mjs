// Newer Node versions expose a localStorage object without working methods, which crashes `next dev`.
if (globalThis.localStorage && typeof globalThis.localStorage.getItem !== "function") {
  delete globalThis.localStorage;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  // GitHub Pages serves the site from /<repository>; the deploy workflow sets this.
  basePath: process.env.BASE_PATH || "",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/unsplash-loader.ts"
  }
};

export default nextConfig;
