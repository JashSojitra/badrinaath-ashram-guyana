import type { Metadata, Viewport } from "next";
import "./globals.css";
import { cinzel, marcellus, mukta } from "@/fonts";
import { ToastProvider } from "@/components/ui/Toast";
import JsonLd from "@/components/seo/JsonLd";
import SiteAnalytics from "@/components/SiteAnalytics";
import { LITE_SCRIPT } from "@/lib/lite";
import { BOOT_SCRIPT } from "@/lib/boot-log";
import { settings, SITE_URL } from "@/content/site";

export const metadata: Metadata = {
  // link previews need absolute URLs: the production domain Vercel reports (the custom domain once it's attached)
  metadataBase: new URL(
    // while testing, previews load from the vercel.app address; once badrinaath.com is attached every page points to the www address
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.endsWith(".vercel.app") ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : SITE_URL,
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
    title: "Badrinaath Ashram, Guyana",
    url: "/",
    description: "A free school for Guyana's future pandits, and home of the 50 ft Shiva murti.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#930321",
};

const ashram = {
  "@type": ["HinduTemple", "EducationalOrganization"],
  "@id": `${SITE_URL}/#ashram`,
  name: settings.fullName,
  // spellings used in the news and by visitors
  alternateName: ["Badrinaath Aashram", "Badrinath Ashram", "Badrinauth Ashram"],
  slogan: settings.tagline,
  foundingDate: "2022",
  founder: { "@type": "Person", "@id": `${SITE_URL}/our-story#munesh`, name: "Pandit Munesh Dhanrajh" },
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
  image: `${SITE_URL}/opengraph-image.jpg`,
  description:
    "A tuition-free school that trains pandits and musicians at Spring Garden, Essequibo Coast, Guyana, and home of the 50 ft murti of Bhagwan Shiva. Darshan is open every day, all day and all night.",
  isAccessibleForFree: true,
  publicAccess: true,
  address: { "@type": "PostalAddress", streetAddress: "Spring Garden", addressRegion: "Essequibo Coast", addressCountry: "GY" },
  telephone: "+592-627-7612",
  contactPoint: [
    { "@type": "ContactPoint", contactType: "general enquiries", telephone: "+1-647-573-6574" },
    { "@type": "ContactPoint", contactType: "admissions", telephone: "+592-657-1278" },
  ],
  email: settings.email,
  openingHours: "Mo-Su 00:00-23:59",
  hasMap: settings.mapsUrl,
  sameAs: [settings.social.instagram],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GY" className={`${marcellus.variable} ${cinzel.variable} ${mukta.variable} is-loading`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LITE_SCRIPT }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn btn-gold">
          Skip to content
        </a>
        {/* shared round-arch clip path, after the ashram's own windows, in object bounding box units so it fits any element */}
        <svg width="0" height="0" aria-hidden className="absolute">
          <defs>
            <clipPath id="arch-clip" clipPathUnits="objectBoundingBox">
              <path d="M0,1 L0,0.4 C0,0.18 0.22,0 0.5,0 C0.78,0 1,0.18 1,0.4 L1,1 Z" />
            </clipPath>
          </defs>
        </svg>
        <ToastProvider>{children}</ToastProvider>
        <SiteAnalytics />
        <div className="film-grain" aria-hidden />
        <JsonLd graph={[ashram, { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: settings.name, url: SITE_URL, inLanguage: "en-GY", publisher: { "@id": `${SITE_URL}/#ashram` } }]} />
      </body>
    </html>
  );
}
