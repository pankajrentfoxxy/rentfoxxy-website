import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/laptop-rental", priority: 0.9, changeFrequency: "monthly" },
  { path: "/laptop-sales", priority: 0.9, changeFrequency: "monthly" },
  { path: "/laptops", priority: 0.8, changeFrequency: "weekly" },
  { path: "/industries", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about-us", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact-us", priority: 0.6, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
