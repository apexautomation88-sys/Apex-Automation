import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray package-lock.json in C:\Users\brian makes Turbopack infer the home
  // directory as the workspace root. Pin it to this project instead.
  turbopack: {
    root: __dirname,
  },
  // Serve the static homepage (public/home.html) at the site root.
  // Privacy, terms, cookies and accessibility pages still come from src/app.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/home.html" }],
    };
  },
};

export default nextConfig;
