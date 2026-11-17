import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },

  compress: true,
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "header",
            key: "host",
            value: "www.21fiftyone.com",
          },
        ],
        destination: "https://21fiftyone.com/:path*",
        permanent: true,
      },
      // friendly short URLs for the location pages
      { source: "/palakkad", destination: "/locations/palakkad", permanent: true },
      { source: "/thrissur", destination: "/locations/thrissur", permanent: true },
      { source: "/calicut", destination: "/locations/calicut", permanent: true },
      { source: "/kozhikode", destination: "/locations/calicut", permanent: true },
      { source: "/ernakulam", destination: "/locations/ernakulam", permanent: true },
      { source: "/kochi", destination: "/locations/ernakulam", permanent: true },
      { source: "/trivandrum", destination: "/locations/trivandrum", permanent: true },
      { source: "/thiruvananthapuram", destination: "/locations/trivandrum", permanent: true },
    ];
  },

  // long-lived browser caching for static media (videos, images, logos)
  async headers() {
    return [
      {
        source: "/:dir(videos|image|logo)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;