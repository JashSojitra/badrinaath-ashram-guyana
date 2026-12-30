"use client";

import { useRef, useState } from "react";
import Image from "@/components/ui/SiteImage";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import SectionHead from "./ui/SectionHead";
import { wrapCls } from "@/lib/ui";
import { journey, type Photo } from "@/content/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Where the k-th photo of a step sits: alone it fills the frame, a pair overlaps, three or four make a loose collage. */
function place(photos: Photo[], k: number) {
  if (photos.length === 1) return "inset-0";
  if (photos.length > 2) return ["left-0 top-0 h-[52%] w-[50%]", "right-0 top-[3%] h-[52%] w-[50%]", "bottom-[1%] left-[2%] h-[50%] w-[49%]", "bottom-[-2%] right-[1%] h-[50%] w-[49%]"][k];
  if (photos[k].wide) return k === 0 ? "left-0 top-0 aspect-[4/3] w-[94%]" : "bottom-0 right-0 aspect-[16/10] w-[88%]";
  return k === 0 ? "left-0 top-0 h-[78%] w-[72%]" : "bottom-0 right-0 h-[62%] w-[58%]";
}

/** The photos for the active year pop up together. */
function Stage({ active }: { active: number }) {
  const step = journey[active];
  return (
    <div className="relative aspect-[4/5] w-full max-w-[460px]">
      <AnimatePresence mode="popLayout" initial={false}>
        {step.photos.map((ph, k) => (
            <motion.figure
              key={`${step.year}-${ph.src}`}
              className={`absolute overflow-hidden rounded-[1.6rem] bg-sand shadow-[0_30px_60px_-25px_rgba(74,5,20,.55)] ring-4 ring-ivory ${place(step.photos, k)}`}
              initial={{ opacity: 0, scale: 0.8, rotate: k % 2 ? 6 : -6, y: 40 }}
              animate={{ opacity: 1, scale: 1, rotate: k % 2 ? 2.5 : -2, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -30, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 220, damping: 20, delay: k * 0.12 }}
            >
              <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 30vw, 80vw" className="object-cover" />
            </motion.figure>
          ))}
      </AnimatePresence>
    </div>
  );
}

export default function MurtiJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 60%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useGSAP(
    () => {
      const steps = gsap.utils.toArray<HTMLElement>(".journey-step");
      steps.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: i === steps.length - 1 ? "max" : "bottom 60%",
          onEnter: () => setActive(i),
          onEnterBack: () => setActive(i),
          onLeaveBack: () => i > 0 && setActive(i - 1),
        });
      });
    },
    { scope: ref },
  );

  return (
    <section aria-labelledby="journey" className="bg-ivory py-24 md:py-32">
      <div ref={ref} className={wrapCls}>
        <SectionHead id="journey" title="From Haridwar to Spring Garden" lede="How one family's dream crossed an ocean and rose fifty feet over the Essequibo Coast." />
        <div className="mt-14 grid gap-12 md:grid-cols-12">
          <div className="hidden md:col-span-5 md:block">
            <div className="sticky top-28">
              <Stage active={active} />
            </div>
          </div>
          <ol ref={list} className="relative md:col-span-6 md:col-start-7">
            <span className="absolute bottom-4 left-[7px] top-4 w-[2px] bg-ink/10" aria-hidden />
            <motion.span className="absolute left-[7px] top-4 w-[2px] origin-top bg-gradient-to-b from-gold to-terra" style={{ scaleY: line, bottom: 16 }} aria-hidden />
            {journey.map((s, i) => (
              <li key={s.year} className="journey-step relative pb-16 pl-10 last:pb-0 md:pb-[26svh]">
                <span className={`absolute left-0 top-2 h-4 w-4 rounded-full border-2 transition-all duration-500 ${i <= active ? "scale-110 border-gold bg-gold" : "border-ink/25 bg-ivory"}`} aria-hidden />
                <h3 className={`font-display text-4xl font-black leading-none tracking-[-0.04em] transition-colors duration-500 ${i === active ? "text-terra-deep" : "text-ink/65"}`}>{s.year}</h3>
                <p className="t-lede mt-3 max-w-md text-ink/85">{s.text}</p>
                {s.photos.length > 0 && (
                  <div className="mt-5 grid grid-cols-2 gap-3 md:hidden">
                    {s.photos.map((ph) => (
                      <div key={ph.src} className={`relative overflow-hidden rounded-2xl ${ph.wide ? "col-span-2 aspect-[16/10]" : s.photos.some((x) => x.wide) ? "col-span-2 aspect-square" : s.photos.length > 1 ? "aspect-[4/5]" : "col-span-2 aspect-[4/5]"}`}>
                        <Image src={ph.src} alt={ph.alt} fill sizes="85vw" className="object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
