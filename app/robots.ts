import type { MetadataRoute } from "next";

// Demo only. Crawlers may read the pages so that they see the "noindex" rule.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
