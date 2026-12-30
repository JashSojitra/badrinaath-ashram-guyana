import type { Metadata } from "next";
import { settings, SITE_URL } from "@/content/site";

/** Title, description, canonical address and share card for one page, so every page previews as itself. */
export function pageMeta({ title, path, description, card }: { title: string; path: string; description: string; /** a 1200x630 JPG in public/img/og */ card?: string }): Metadata {
  const images = card ? [{ url: `/img/og/${card}.jpg`, width: 1200, height: 630, alt: title }] : [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: settings.name }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_GY", siteName: settings.name, title, description, url: path, images },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

export const ASHRAM_ID = `${SITE_URL}/#ashram`;
const abs = (p: string) => (p.startsWith("http") ? p : `${SITE_URL}${p}`);

export const breadcrumb = (name: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name, item: abs(path) },
  ],
});

export type Faq = { q: string; a: string };
export const faqPage = (items: Faq[], path: string) => ({
  "@type": "FAQPage",
  "@id": `${abs(path)}#faq`,
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const image = abs;
