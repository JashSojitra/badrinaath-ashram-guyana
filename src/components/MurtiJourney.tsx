"use client";

import { useRef, useState } from "react";
import Image from "@/components/ui/SiteImage";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import SectionHead from "./ui/SectionHead";
import { wrapCls } from "@/lib/ui";
import { journey } from "@/content/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** The photos for the active year pop up in a stack; a year without photos gets a colour card instead. */
function Stage({ active }: { active: number }) {
  const step = journey[active];
  return (
    <div className="relative aspect-[4/5] w-full max-w-[460px]">
      <AnimatePresence mode="popLayout" initial={false}>
        {step.photos.length ? (
          step.photos.map((ph, k) => (
            <motion.figure
              key={`${step.year}-${ph.src}`}
              className={`absolute overflow-hidden rounded-[1.6rem] bg-sand shadow-[0_30px_60px_-25px_rgba(12,36,51,.55)] ring-4 ring-ivory ${step.photos.length > 1 ? (k === 0 ? "left-0 top-0 h-[78%] w-[72%]" : "bottom-0 right-0 h-[62%] w-[58%]") : "inset-0"}`}
              initial={{ opacity: 0, scale: 0.8, rotate: k === 0 ? -6 : 6, y: 40 }}
              animate={{ opacity: 1, scale: 1, rotate: k === 0 ? -2 : 3, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -30, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 220, damping: 20, delay: k * 0.12 }}
            >
              <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 30vw, 80vw" className="object-cover" />
            </motion.figure>
          ))
        ) : (
          <motion.div
            key={`${step.year}-card`}
            className="absolute inset-0 flex items-end rounded-[1.6rem] bg-ganga-deep p-9 text-ivory"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
          >
            <p className="font-display t-1">{step.card}</p>
          </motion.div>
        )}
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
                <h3 className={`font-display text-4xl font-black leading-none tracking-[-0.04em] transition-colors duration-500 ${i === active ? "text-terra-deep" : "text-ink/45"}`}>{s.year}</h3>
                <p className="t-lede mt-3 max-w-md text-ink/85">{s.text}</p>
                {s.photos.length > 0 && (
                  <div className="mt-5 flex gap-3 md:hidden">
                    {s.photos.map((ph) => (
                      <div key={ph.src} className={`relative overflow-hidden rounded-2xl ${s.photos.length > 1 ? "aspect-[4/5] w-1/2" : "aspect-[4/5] w-3/4"}`}>
                        <Image src={ph.src} alt={ph.alt} fill sizes="60vw" className="object-cover" />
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
