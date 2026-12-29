import type { Metadata } from "next";
import { Suspense } from "react";
import EventsJsonLd from "@/components/seo/EventsJsonLd";
import PageHero from "@/components/PageHero";
import RiverThread from "@/components/RiverThread";
import { WhatsOnLive as WhatsOn } from "@/components/Live";
import { HanumanBand } from "@/components/home/Bands";
import { settings } from "@/content/site";

export const metadata: Metadata = { title: "Events", alternates: { canonical: "/events" }, description: "Events at Badrinaath Ashram, Spring Garden, Essequibo Coast, including the Hanuman Jayanti Chalisa competition for mandirs." };

export default function EventsPage() {
  return (
    <>
      <PageHero title="Events" lede="Celebrations at Spring Garden, open to every mandir and family. New dates are shared on Instagram." image="/img/p/students-stage.webp" position="50% 40%">
        <a href={settings.social.instagram} target="_blank" rel="noreferrer" className="btn btn-gold">Follow on Instagram</a>
        <a href={settings.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost-light">Ask on WhatsApp</a>
      </PageHero>
      <Suspense fallback={null}>
        <EventsJsonLd />
      </Suspense>
      <RiverThread>
        <WhatsOn id="coming-up" only="events" heading="Coming Up at the Ashram" />
        <HanumanBand page />
      </RiverThread>
    </>
  );
}
