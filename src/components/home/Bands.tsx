import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import SectionHead from "../ui/SectionHead";
import Offscreen from "../ui/Offscreen";
import { wrapCls } from "@/lib/ui";
import { settings } from "@/content/site";

/** The road to the murti, told in one wide photo. */
export function MurtiBand() {
  return (
    <section aria-labelledby="murti-band" className="on-night relative isolate flex min-h-[92svh] items-end overflow-hidden bg-night text-ivory">
      <Image src="/img/p/murti-flags.webp" alt="The murti under strings of red, orange and gold flags" fill sizes="(orientation: portrait) 190vw, 100vw" className="-z-10 object-cover object-[60%_50%]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[75%] scrim-up [--scrim-a:0.96]" />
      <div className={`${wrapCls} w-full pb-16 pt-40 md:pb-24`}>
        <SectionHead id="murti-band" light title="Eight Years From a Dream to Darshan" lede="It began on a family trip to Haridwar in 2017. The murti was made in India, shipped to Essequibo in sections and raised by local hands." />
        <Link href="/murti" className="btn btn-gold mt-8">Follow the journey</Link>
      </div>
    </section>
  );
}

/** The ashram's biggest yearly gathering. */
export function HanumanBand({ page = false }: { page?: boolean }) {
  return (
    <section aria-labelledby="hanuman" className="bg-ivory py-24 md:py-32">
      <div className={`${wrapCls} grid gap-10 md:grid-cols-12 md:items-center`}>
        <div className="relative mx-auto aspect-square w-full max-w-[340px] md:col-span-5 md:max-w-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/ring.svg" alt="" className="ring-turn absolute inset-0 h-full w-full" />
          <div className="absolute inset-[14.5%] overflow-hidden rounded-full">
            <Image src="/img/p/hanuman.webp" alt="Murti of Hanuman Ji" fill sizes="(min-width: 768px) 30vw, 260px" className="object-cover object-[60%_50%]" />
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <SectionHead id="hanuman" title="Mandirs Chant Together at Hanuman Jayanti" lede="Each spring, mandirs come to Spring Garden to present the Hanuman Chalisa in competition." />
          <ul className="mt-6 space-y-3 text-ink/80">
            <li><span className="font-semibold text-ink">Who can take part:</span> any mandir, with at least 10 members present</li>
            <li><span className="font-semibold text-ink">On stage:</span> 8 to 10 minutes to present the Chalisa</li>
            <li><span className="font-semibold text-ink">Judged on:</span> tune, rhythm, punctuality, chorus, pronunciation and energy</li>
          </ul>
          <p className="mt-5 text-ink/80">The last one was on Sunday, April 5, 2026. Follow the ashram on Instagram for the next date.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={settings.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ink">Ask about taking part</a>
            {page ? <a href={settings.social.instagram} target="_blank" rel="noreferrer" className="btn bg-sand hover:bg-gold-soft">Follow on Instagram</a> : <Link href="/events" className="btn bg-sand hover:bg-gold-soft">All events</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** A promise kept: why the ashram carries this name. */
export function LegacyBand() {
  return (
    <section aria-labelledby="legacy" className="bg-sand py-24 md:py-32">
      <div className={`${wrapCls} grid gap-10 md:grid-cols-12 md:items-center`}>
        <div className="md:col-span-6">
          <SectionHead id="legacy" title="A Father's Wish, a Son's Seva" lede="Pandit Dhanrajh Senior performed pujas and sanskars for thousands of devotees in Essequibo. He asked for this ashram to carry the name Badrinaath, and his son Pandit Munesh built it." />
          <Link href="/our-story" className="btn btn-ink mt-8">Read our story</Link>
        </div>
        <div className="arch relative mx-auto aspect-[3/4] w-[min(78vw,380px)] overflow-hidden bg-night md:col-span-4 md:col-start-9 md:w-full">
          <Image src="/img/p/dhanrajh-senior.webp" alt="Pandit Dhanrajh Senior" fill sizes="(min-width: 768px) 30vw, 78vw" className="object-cover object-[62%_0%]" />
        </div>
      </div>
    </section>
  );
}

const row = ["group-gate", "class-havan", "class-harmonium", "students-stage", "class-blackboard", "class-puja-pair", "murti-fields", "class-satsang", "students-singing", "group-flags"].map((n) => `/img/p/${n}.webp`);

/** Life at the ashram, drifting past. Pauses under the pointer and when off screen. */
export function PhotoDrift() {
  return (
    <section aria-labelledby="life" className="overflow-hidden bg-ivory pb-24 pt-24 md:pb-32 md:pt-32">
      <div className={`${wrapCls} flex flex-wrap items-end justify-between gap-6`}>
        <SectionHead id="life" title="Life at the Ashram" />
        <Link href="/gallery" className="btn btn-ink">Open the gallery</Link>
      </div>
      <Offscreen className="mt-12">
        <div className="group flex overflow-hidden" aria-hidden>
          <div className="marquee-track flex w-max shrink-0 gap-4 pr-4 [animation:marquee_70s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:[animation:none]">
            {[...row, ...row].map((src, i) => (
              <div key={i} className={`relative h-[260px] shrink-0 overflow-hidden rounded-[1.4rem] md:h-[380px] ${i % 3 === 1 ? "w-[230px] md:w-[320px]" : "w-[340px] md:w-[540px]"}`}>
                <Image src={src} alt="" fill sizes="540px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </Offscreen>
    </section>
  );
}

/** The last word on the home page: come and study, or come and see. */
export function ApplyBand() {
  return (
    <section aria-labelledby="apply-band" className="bg-ivory pb-24 md:pb-32">
      <div className={wrapCls}>
        <div className="relative overflow-hidden rounded-[2rem] bg-terra-deep p-8 text-ivory md:p-14">
          <h2 id="apply-band" className="font-display t-1 max-w-[15ch]">Applications Are Open All Year</h2>
          <p className="t-lede mt-4 max-w-[34rem] text-ivory/85">Students join on an ongoing basis. The form takes a few minutes, and if you can&apos;t complete it, send a WhatsApp message instead.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={settings.applicationForm} target="_blank" rel="noreferrer" className="btn btn-gold">Fill out the application</a>
            <a href={settings.whatsapp} target="_blank" rel="noreferrer" className="btn bg-ivory text-ink hover:bg-sand">WhatsApp Gauri Dhanrajh</a>
          </div>
        </div>
      </div>
    </section>
  );
}
