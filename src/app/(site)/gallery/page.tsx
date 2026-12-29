import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RiverThread from "@/components/RiverThread";
import EventGallery from "@/components/EventGallery";
import { getGalleryEvents } from "@/lib/facebook";
import { wrapCls } from "@/lib/ui";
import { settings } from "@/content/site";

export const metadata: Metadata = { title: "Gallery", alternates: { canonical: "/gallery" }, description: "Photos of classes, pujas, celebrations and the 50 ft Shiva murti at Badrinaath Ashram, Guyana." };

export default async function GalleryPage() {
  const { events } = await getGalleryEvents();
  return (
    <>
      <PageHero title="Gallery" lede="Classes, pujas and celebrations at the ashram." image="/img/p/group-gate.webp" position="50% 60%">
        <a href={settings.social.instagram} target="_blank" rel="noreferrer" className="btn btn-gold">See more on Instagram</a>
      </PageHero>
      <RiverThread>
        <section aria-label="Photos by event" className="bg-ivory py-24 md:py-32">
          <div className={wrapCls}>
            <EventGallery events={events.map((e) => ({ ...e, photos: e.photos.map(({ src, thumb, caption, link }) => ({ src, thumb, caption, link })) }))} />
          </div>
        </section>
      </RiverThread>
    </>
  );
}
