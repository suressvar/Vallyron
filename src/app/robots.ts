import { absolute, indexable } from "@/config/site";
export default function robots() {
  return indexable
    ? {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: absolute("/sitemap.xml"),
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
