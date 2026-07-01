import type { MetadataRoute } from "next";

// Crawlers ko crawl karne DO, taaki woh har page par lage `noindex` tag
// dekh sakein aur site ko search index se bahar rakhein.
// (Asli "non-searchable" kaam noindex meta tag karta hai — layout.tsx mein.)
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };
}
