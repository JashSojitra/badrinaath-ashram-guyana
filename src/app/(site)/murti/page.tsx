import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RiverThread from "@/components/RiverThread";
import MurtiJourney from "@/components/MurtiJourney";
import AutoCarousel from "@/components/ui/AutoCarousel";
import { murtiPhotos, settings } from "@/content/site";

export const metadata: Metadata = { title: "The 50 ft Shiva Murti", alternates: { canonical: "/murti" }, description: "Badrinaath Mahadev, the 50 ft murti of Bhagwan Shiva at Spring Garden, Essequibo Coast, Guyana. Darshan is open every day, all day and all night." };

export default function MurtiPage() {
  return (
    <>
      <PageHero title="Badrinaath Mahadev" lede="The 50 ft murti of Bhagwan Shiva at Spring Garden, built by Pandit Munesh Dhanrajh in homage to Mahadev. Darshan is open day and night." image="/img/p/murti-inauguration.webp" imageAlt="The murti under strings of flags" position="62% 40%" narrow>
        <a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-gold">Get directions</a>
        <a href="#journey" className="btn btn-ghost-light">See how it was built</a>
      </PageHero>
      <RiverThread>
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
      </RiverThread>
    </>
  );
}
