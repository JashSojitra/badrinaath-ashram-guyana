import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RiverThread from "@/components/RiverThread";
import SectionHead from "@/components/ui/SectionHead";
import { NextEventCardLive } from "@/components/Live";
import { wrapCls } from "@/lib/ui";
import { settings } from "@/content/site";

export const metadata: Metadata = { title: "Visit", alternates: { canonical: "/visit" }, description: "Visit the 50 ft Shiva murti at Badrinaath Ashram, Spring Garden, Essequibo Coast, Guyana. Darshan is open every day, all day and all night." };

const dt = "font-display t-3 text-terra-deep";

export default function VisitPage() {
  return (
    <>
      <PageHero title="Plan Your Visit" lede="Darshan of Bhagwan Shiva is open every day, all day and all night. Everyone is welcome." image="/img/p/murti-fields.webp" imageAlt="The murti beside the green fields of Spring Garden">
        <a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-gold">Get directions</a>
        <a href={settings.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost-light">Message us</a>
      </PageHero>
      <RiverThread>
        <section aria-labelledby="visit" className="bg-ivory py-24 md:py-32">
          <div className={`${wrapCls} grid gap-12 md:grid-cols-12`}>
            <div className="md:col-span-5">
              <SectionHead id="visit" title="Come Any Time" lede="There are no opening hours to plan around. If you'd like to meet someone or see a class, message ahead." />
              <NextEventCardLive />
            </div>
            <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 md:col-span-7 md:pt-3">
              <div>
                <dt className={dt}>Where</dt>
                <dd className="mt-1"><a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="link-underline">{settings.address}</a></dd>
              </div>
              <div>
                <dt className={dt}>Darshan</dt>
                <dd className="mt-1">{settings.darshan}</dd>
              </div>
              <div>
                <dt className={dt}>Call or WhatsApp</dt>
                <dd className="mt-1"><a href={settings.whatsapp} target="_blank" rel="noreferrer" className="link-underline">{settings.phone}</a><br />Gauri Dhanrajh</dd>
              </div>
              <div>
                <dt className={dt}>Admissions</dt>
                <dd className="mt-1"><a href={settings.admissions.whatsapp} target="_blank" rel="noreferrer" className="link-underline">{settings.admissions.phone}</a><br />{settings.admissions.name}, on WhatsApp</dd>
              </div>
              <div>
                <dt className={dt}>Call in Guyana</dt>
                <dd className="mt-1"><a href={settings.localPhoneHref} className="link-underline">{settings.localPhone}</a></dd>
              </div>
              <div>
                <dt className={dt}>Email</dt>
                <dd className="mt-1"><a href={`mailto:${settings.email}`} className="link-underline break-all">{settings.email}</a></dd>
              </div>
            </dl>
          </div>
          <div className={`${wrapCls} mt-16`}>
            <div className="overflow-hidden rounded-[2rem] ring-1 ring-ink/10">
              <iframe title="Map of Spring Garden, Essequibo Coast" src={settings.mapEmbed} loading="lazy" className="h-[380px] w-full md:h-[480px]" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <p className="mt-3 text-sm text-ink/65">The pin marks Spring Garden village. Look for the murti, or call when you&apos;re close.</p>
          </div>
        </section>
      </RiverThread>
    </>
  );
}
