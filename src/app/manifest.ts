import type { MetadataRoute } from "next";
import { APP } from "@/content/copy.en";
import { SITE } from "@/config/site";

/**
 * Web app manifest (served at /manifest.webmanifest). Rocket Draft bills itself
 * as a free browser game, so it should be installable and declare its identity
 * for the browser / add-to-home-screen. Colors match the app shell (#070a11).
 * Icons reuse the brand hexagon (icon.svg) + the static apple-icon.png
 * (src/app/apple-icon.png → /apple-icon.png).
 */

// Required by `output: "export"`: written to out/manifest.webmanifest at build time.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: APP.description,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#070a11",
    theme_color: "#070a11",
    lang: "en",
    categories: ["games", "sports", "entertainment"],
    icons: [
      {
        src: "/icon.svg",
        type: "image/svg+xml",
        sizes: "any",
        purpose: "any",
      },
      // v2.2.1: the PNG sizes Chrome on Android wants before it offers to install (public/icons, from icon.svg).
      { src: "/icons/icon-192.png", type: "image/png", sizes: "192x192", purpose: "any" },
      { src: "/icons/icon-512.png", type: "image/png", sizes: "512x512", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", type: "image/png", sizes: "512x512", purpose: "maskable" },
    ],
  };
}
