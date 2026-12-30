import { ASHRAM_ID, breadcrumb, faqPage, image, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Accordion from "@/components/ui/Accordion";
import SectionHead from "@/components/ui/SectionHead";
import { wrapCls } from "@/lib/ui";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import MurtiJourney from "@/components/MurtiJourney";
import AutoCarousel from "@/components/ui/AutoCarousel";
import { murtiFaqs, murtiPhotos, press, settings, SITE_URL } from "@/content/site";

export const metadata = pageMeta({
  title: "50 ft Shiva Murti in Guyana",
  path: "/murti",
  description: "Badrinaath Mahadev, the 50 ft murti of Bhagwan Shiva at Spring Garden, Essequibo Coast, Guyana: how it was built, when it was inaugurated and how to visit. Open day and night.",
  card: "murti",
});

const graph = [
  breadcrumb("The 50 ft Shiva Murti", "/murti"),
  faqPage(murtiFaqs, "/murti"),
  {
    "@type": ["Sculpture", "TouristAttraction"],
    "@id": `${SITE_URL}/murti#murti`,
    name: "Badrinaath Mahadev",
    alternateName: ["50 ft Shiva murti, Guyana", "Lord Shiva statue, Spring Garden, Essequibo"],
    description: "The 50 ft murti of Bhagwan Shiva at Badrinaath Ashram, Spring Garden, Essequibo Coast, Guyana, inaugurated on February 12, 2025.",
    url: `${SITE_URL}/murti`,
    image: murtiPhotos.map((m) => image(m.src)),
    height: { "@type": "QuantitativeValue", value: 50, unitCode: "FOT", unitText: "ft" },
    address: { "@type": "PostalAddress", streetAddress: "Spring Garden", addressRegion: "Essequibo Coast", addressCountry: "GY" },
    containedInPlace: { "@id": ASHRAM_ID },
    publicAccess: true,
    subjectOf: press.map((n) => ({ "@type": "NewsArticle", headline: n.title, url: n.url, datePublished: n.date, publisher: { "@type": "Organization", name: n.outlet } })),
  },
];

const day = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });

export default function MurtiPage() {
  return (
    <>
      <JsonLd graph={graph} />
      <PageHero title="Badrinaath Mahadev" lede="The 50 ft murti of Bhagwan Shiva at Spring Garden, built by Pandit Munesh Dhanrajh in homage to Mahadev. Darshan is open day and night." image="/img/p/murti-inauguration.webp" imageAlt="The murti under strings of flags" position="62% 40%">
        <a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-gold">Get directions</a>
        <a href="#journey" className="btn btn-ghost-light">See how it was built</a>
      </PageHero>
      <MurtiJourney />
      <section aria-labelledby="finished" className="on-night grid bg-night text-ivory md:grid-cols-12">
        <AutoCarousel photos={murtiPhotos} label="Photos of the murti" className="h-[72svh] md:col-span-7 md:h-[92svh]" frameClassName="rounded-none" dark />
        <div className="flex flex-col justify-center gap-5 p-8 py-16 md:col-span-5 md:p-14">
          <h2 id="finished" className="font-display t-1">Eyes Closed, Hand Raised</h2>
          <p className="t-lede text-ivory/80">Pandit Munesh asked for the eyes to be closed, to give Bhagwan Shiva a serene expression. Come and stand at his feet any time, day or night.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/visit" className="btn btn-gold">Plan your visit</Link>
            <Link href="/gallery" className="btn btn-ghost-light">More photos</Link>
          </div>
        </div>
      </section>
      <section aria-labelledby="questions" className="bg-ivory py-24 md:py-32">
        <div className={`${wrapCls} grid gap-12 md:grid-cols-12`}>
          <div className="md:col-span-5">
            <SectionHead id="questions" title="About the Murti" />
            <h3 className="font-display t-3 mt-10">In the news</h3>
            <ul className="mt-3">
              {press.map((n) => (
                <li key={n.url} className="border-t border-ink/12 py-3">
                  <a href={n.url} target="_blank" rel="noreferrer" className="group block max-w-md">
                    <span className="font-semibold leading-snug group-hover:text-terra">{n.title}</span>
                    <span className="mt-0.5 block text-sm text-ink/65">{n.outlet}, {day(n.date)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-7"><Accordion items={murtiFaqs} /></div>
        </div>
      </section>
    </>
  );
}
