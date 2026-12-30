import { SITE_URL as base, UPDATED, murtiPhotos } from "@/content/site";
import { getStories } from "@/lib/stories";
import type { MetadataRoute } from "next";

const routes = ["", "/murti", "/learn", "/admissions", "/events", "/gallery", "/our-story", "/visit", "/get-involved"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: UPDATED,
    images: r === "/murti" ? murtiPhotos.map((m) => `${base}${m.src}`) : undefined,
    changeFrequency: r === "" || r === "/events" || r === "/gallery" || r === "/stories" ? "weekly" : "monthly",
    priority: r === "" ? 1 : r === "/murti" || r === "/admissions" || r === "/visit" ? 0.9 : 0.7,
  }));
  // every published story gets its own entry, so festival write-ups show up in search
  const stories = (await getStories().catch(() => [])).map((s) => ({
    url: `${base}/stories/${s.slug}`,
    lastModified: s.updatedAt ? new Date(s.updatedAt) : undefined,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  // the stories page joins once there is something on it
  if (stories.length) pages.push({ url: `${base}/stories`, changeFrequency: "weekly", priority: 0.6 });
  return [...pages, ...stories];
}
