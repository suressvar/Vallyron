import { absolute, pages } from "@/config/site";
export default function sitemap() {
  return Object.keys(pages).map((path) => ({ url: absolute(path) }));
}
