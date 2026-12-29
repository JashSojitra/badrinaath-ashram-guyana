"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "@/components/ui/SiteImage";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHead from "../ui/SectionHead";
import { wrapCls } from "@/lib/ui";
import { stats } from "@/content/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** What the ashram is, in one screen: a school with no fees, and what has come of it. */
export default function School() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>(".st-num").forEach((n) => {
        const o = { v: 0 };
        gsap.to(o, { v: Number(n.dataset.to), duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: n, start: "top 88%" }, onUpdate: () => (n.textContent = String(Math.round(o.v))) });
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} aria-labelledby="school" className="bg-ivory py-24 md:py-32">
      <div className={`${wrapCls} grid gap-12 md:grid-cols-12 md:items-center md:gap-10`}>
        <div className="md:col-span-6">
          <SectionHead
            id="school"
            title="Learn to Be a Pandit, for Free"
            lede="Guyana didn't have enough trained pandits to serve its Hindu families. So Pandit Munesh Dhanrajh opened a school where every class is free, and students can live, eat and learn at no cost."
          >
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/learn" className="btn btn-ink">See what students learn</Link>
              <Link href="/admissions" className="btn bg-sand hover:bg-gold-soft">How to apply</Link>
            </div>
          </SectionHead>
        </div>
        <figure className="md:col-span-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem]">
            <Image src="/img/p/certificates.webp" alt="Pandits holding their certificates" fill sizes="(min-width: 768px) 48vw, 92vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 text-sm text-ink/65">Newly certified pandits with their certificates</figcaption>
        </figure>
        <dl className="grid grid-cols-3 gap-4 border-t border-ink/15 pt-8 md:col-span-12 md:gap-10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-sm leading-snug text-ink/75 md:text-lg">{s.label}</dt>
              <dd className="font-display whitespace-nowrap text-[clamp(2.4rem,7vw,5.6rem)] font-black leading-none tracking-[-0.04em] text-terra-deep [font-variant-numeric:tabular-nums]">
                <span className="st-num" data-to={s.value}>{s.value}</span>
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
