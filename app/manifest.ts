import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arab Pro Academy — Spoken Arabic",
    short_name: "Arab Pro",
    description:
      "In-person and live online spoken Arabic classes for non-native speakers.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d1b2a",
    theme_color: "#0d1b2a",
    lang: "en",
    dir: "ltr",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png", purpose: "any" },
    ],
  }
}
