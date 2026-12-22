import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    const legacyLandingPaths = {
      "/spoken-arabic-riyadh": "/spoken-arabic",
      "/arabic-crash-course-riyadh": "/arabic-crash-course",
      "/arabic-for-expats-riyadh": "/arabic-for-expats",
      "/online-arabic-saudi-gcc": "/online-arabic",
    }

    return Object.entries(legacyLandingPaths).flatMap(([source, destination]) =>
      ["", "/ar"].map((prefix) => ({
        source: `${prefix}${source}`,
        destination: `${prefix}${destination}`,
        permanent: true,
      })),
    )
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.qrserver.com",
        pathname: "/v1/create-qr-code/**",
      },
    ],
  },
  // Avoid Hostinger CDN / Next full-route cache serving stale HTML
  // that points at deleted /_next chunk hashes after redeploy
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "private, no-cache, no-store, max-age=0, must-revalidate",
          },
          {
            key: "CDN-Cache-Control",
            value: "no-store",
          },
          {
            key: "Surrogate-Control",
            value: "no-store",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ]
  },
}

export default nextConfig
