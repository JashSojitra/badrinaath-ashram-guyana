import type { Metadata } from "next";
import Link from "next/link";
import Image from "@/components/ui/SiteImage";
import PageHero from "@/components/PageHero";
import RiverThread from "@/components/RiverThread";
import SectionHead from "@/components/ui/SectionHead";
import AutoCarousel from "@/components/ui/AutoCarousel";
import { WhatsOnLive as WhatsOn } from "@/components/Live";
import { wrapCls } from "@/lib/ui";
import { curriculum, settings, teachers } from "@/content/site";

export const metadata: Metadata = { title: "Learn", alternates: { canonical: "/learn" }, description: "Train as a pandit or learn singing, harmonium and dholak at Badrinaath Ashram, Guyana. Every class is free." };

const music = [
  { src: "/img/p/class-harmonium-group.webp", alt: "A harmonium class" },
  { src: "/img/p/class-harmonium.webp", alt: "Students practising together" },
  { src: "/img/p/class-altar.webp", alt: "Learning at the altar" },
  { src: "/img/p/students-singing.webp", alt: "Students singing together" },
];

export default function LearnPage() {
  return (
    <>
      <PageHero title="Learn at the Ashram" lede="Training for Guyana's future pandits, and music for everyone. All classes are free." image="/img/p/class-pavilion.webp">
        <Link href="/admissions" className="btn btn-gold">How to apply</Link>
        <a href="#music" className="btn btn-ghost-light">Music classes</a>
      </PageHero>
      <RiverThread>
        <WhatsOn id="classes" only="classes" heading="Classes Running Now" />
        <section aria-labelledby="curriculum" className="bg-ivory py-24 md:py-32">
          <div className={wrapCls}>
            <SectionHead id="curriculum" title="The Purohit Karma Certification" lede="Students who finish the program are certified as pandits. The curriculum blends the shastras with the local reeti, the traditions of Guyana. By the end, they know:" />
            <ul className="mt-14">
              {curriculum.map((c, i) => (
                <li key={c.name} className="grid items-center gap-6 border-t border-ink/15 py-8 md:grid-cols-12 md:gap-10">
                  <div className={`relative aspect-[16/10] overflow-hidden rounded-[1.4rem] md:col-span-4 ${i % 2 ? "md:order-2 md:col-start-9" : ""}`}>
                    <Image src={c.image} alt="" fill sizes="(min-width: 768px) 32vw, 92vw" className="object-cover" />
                  </div>
                  <div className={`md:col-span-7 ${i % 2 ? "md:order-1 md:row-start-1" : ""}`}>
                    <h3 className="font-display t-1">{c.name}</h3>
                    <p className="t-lede measure mt-3 text-ink/75">{c.line}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section aria-labelledby="music" className="bg-sand py-24 md:py-32">
          <div className={`${wrapCls} grid gap-12 md:grid-cols-12 md:items-center`}>
            <div className="md:col-span-5">
              <SectionHead id="music" title="Sangeet for Everyone" lede="Singing, harmonium and dholak, taught to student pandits and to anyone in the community who is interested." />
              <a href={settings.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ink mt-8">Ask about music classes</a>
            </div>
            <AutoCarousel photos={music} label="Music classes" className="aspect-[4/3] md:col-span-7" />
          </div>
        </section>
        <section aria-labelledby="teachers" className="bg-ivory py-24 md:py-32">
          <div className={wrapCls}>
            <SectionHead id="teachers" title="Your Teachers" lede="Qualified teachers from India, with Pandit Munesh Dhanrajh overseeing every student's progress." />
            <ul className="mt-14 grid gap-12 md:grid-cols-2">
              {teachers.map((t) => (
                <li key={t.name} className="flex flex-col gap-6 sm:flex-row sm:items-end">
                  <div className="arch relative aspect-[4/5] w-full max-w-[260px] shrink-0 overflow-hidden bg-night">
                    <Image src={t.image} alt={t.name} fill sizes="260px" className="object-cover object-[50%_70%]" />
                  </div>
                  <div className="pb-2">
                    <h3 className="font-display t-2">{t.name}</h3>
                    <p className="mt-1 font-semibold text-terra-deep">{t.role}</p>
                    <p className="mt-3 text-ink/75">{t.bio}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </RiverThread>
    </>
  );
}
