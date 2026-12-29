import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource/mukta/latin-400.css";
import "@fontsource/mukta/latin-500.css";
import "@fontsource/mukta/latin-600.css";
import "@fontsource/mukta/latin-700.css";
import "@fontsource/mukta/latin-800.css";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";
import SiteAnalytics from "@/components/SiteAnalytics";
import { LITE_SCRIPT } from "@/lib/lite";
import { BOOT_SCRIPT } from "@/lib/boot-log";
import { settings, SITE_URL } from "@/content/site";

export const metadata: Metadata = {
  // link previews need absolute URLs: the production domain Vercel reports (the custom domain once it's attached)
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://www.badrinaath.com",
  ),
  alternates: { canonical: "/" },
  title: { default: "Badrinaath Ashram, Guyana: Free Pandit School and 50 ft Shiva Murti", template: "%s | Badrinaath Ashram" },
  description:
    "A free school for pandits and musicians at Spring Garden, Essequibo Coast, Guyana, and home of the 50 ft Shiva murti. Darshan is open every day, all day and all night.",
  // the share image is src/app/opengraph-image.jpg (1200×630), picked up automatically
  openGraph: {
    type: "website",
    locale: "en_GY",
    siteName: "Badrinaath Ashram",
    title: "Badrinaath Ashram",
    description: "A free school for Guyana's future pandits, and home of the 50 ft Shiva murti.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0c2433",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HinduTemple",
  "@id": `${SITE_URL}/#ashram`,
  name: settings.fullName,
  alternateName: ["Badrinaath Aashram", "50 ft Badrinaath Mahadev"],
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
  image: `${SITE_URL}/opengraph-image.jpg`,
  description:
    "A tuition-free school that trains pandits and musicians at Spring Garden, Essequibo Coast, Guyana, and home of the 50 ft murti of Bhagwan Shiva. Darshan is open every day, all day and all night.",
  isAccessibleForFree: true,
  publicAccess: true,
  address: { "@type": "PostalAddress", streetAddress: "Spring Garden", addressRegion: "Essequibo Coast", addressCountry: "GY" },
  telephone: "+1-647-573-6574",
  email: settings.email,
  openingHours: "Mo-Su 00:00-23:59",
  hasMap: settings.mapsUrl,
  sameAs: [settings.social.instagram],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GY" className="is-loading">
      <body>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LITE_SCRIPT }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn btn-gold">
          Skip to content
        </a>
        {/* shared temple-arch clip path, in object bounding box units so it fits any element */}
        <svg width="0" height="0" aria-hidden className="absolute">
          <defs>
            <clipPath id="arch-clip" clipPathUnits="objectBoundingBox">
              <path d="M0,1 L0,0.34 C0,0.2 0.12,0.12 0.26,0.08 C0.38,0.05 0.45,0.035 0.5,0 C0.55,0.035 0.62,0.05 0.74,0.08 C0.88,0.12 1,0.2 1,0.34 L1,1 Z" />
            </clipPath>
          </defs>
        </svg>
        <ToastProvider>{children}</ToastProvider>
        <SiteAnalytics />
        <div className="film-grain" aria-hidden />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
