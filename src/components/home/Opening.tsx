"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { isLite } from "@/lib/lite";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  The ashram's logo, brought to life. The logo's own ring of trishuls turns in a blue sky; inside it stands
  the real murti, with the mandir in front, both cut out of their photographs. Scrolling turns day into
  night and moves in to the murti after dark. Only opacity and transforms move, so phones keep up.
*/

// a fixed star field, so the server and the browser draw the same sky
const STARS = Array.from({ length: 90 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1 + 1) % 1;
  return { x: +(r(1) * 100).toFixed(2), y: +(r(2) * 72).toFixed(2), s: +(0.8 + r(3) * 1.5).toFixed(2), o: +(0.35 + r(4) * 0.6).toFixed(2) };
});

export default function Opening() {
  const root = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onReady = () => setReady(true);
    if ((window as unknown as { __trivReady?: boolean }).__trivReady) setReady(true);
    window.addEventListener("ashram:ready", onReady);
    return () => window.removeEventListener("ashram:ready", onReady);
  }, []);

  // entrance, after the loading veil lifts
  useGSAP(
    () => {
      if (!ready || reduced) return;
      const q = gsap.utils.selector(root);
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q(".ring-in"), { scale: 0.7, rotate: -40 }, { scale: 1, rotate: 0, duration: 2.4 }, 0)
        .fromTo(q(".murti-in"), { y: isLite() ? 60 : 160 }, { y: 0, duration: 2 }, 0.1)
        .fromTo(q(".mandir-in"), { y: isLite() ? 40 : 120 }, { y: 0, duration: 1.8 }, 0.35)
        .fromTo(q(".in"), { y: 26 }, { y: 0, duration: 1.2, stagger: 0.08 }, 0.2);
    },
    { scope: root, dependencies: [ready, reduced] },
  );

  // day to night
  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: isLite() ? true : 0.6 } })
        .to(q(".copy-out"), { autoAlpha: 0, y: -40, duration: 0.18 }, 0)
        .to(q(".after-dark"), { opacity: 1, duration: 0.3 }, 0.05)
        .to(q(".daylight"), { opacity: 0, duration: 0.3 }, 0.05)
        .to(q(".scene"), { scale: 1.25, duration: 0.6, ease: "power1.in" }, 0.05)
        .fromTo(q(".night-photo"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.22 }, 0.46)
        .fromTo(q(".night-photo img"), { scale: 1.22 }, { scale: 1, duration: 0.54, ease: "power1.out" }, 0.46)
        .fromTo(q(".night-copy"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.18 }, 0.62);
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section ref={root} data-opening aria-label="Welcome" className={`relative bg-sand ${reduced ? "h-[100svh]" : "h-[260svh]"}`}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[linear-gradient(180deg,#73b9f8_0%,#bcdcfb_52%,#fff_100%)]">
        <div className="after-dark absolute inset-0 bg-[linear-gradient(180deg,#0a0610_0%,#25061a_60%,#4a0514_100%)] opacity-0" aria-hidden>
          <svg className="absolute inset-0 h-full w-full">
            {STARS.map((s, i) => (
              <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.s} fill="#ffe9d6" opacity={s.o} />
            ))}
          </svg>
        </div>

        <div className="scene absolute inset-0 origin-[74%_35%] portrait:origin-[50%_45%]">
          {/* the logo's disc and ring */}
          <div className="absolute left-[75vw] top-[55svh] h-[min(112svh,66vw)] w-[min(112svh,66vw)] -translate-x-1/2 -translate-y-1/2 portrait:left-1/2 portrait:top-[50svh] portrait:h-[118vw] portrait:w-[118vw]" aria-hidden>
            <div className="daylight absolute inset-[13%] rounded-full bg-[radial-gradient(circle_at_50%_60%,#fff_0%,#eaf6ff_45%,#d1ebfd_100%)]" />
            <div className="ring-in absolute inset-0">
              <div className="ring-turn absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/ring.svg" alt="" className="daylight absolute inset-0 h-full w-full" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/ring-saffron.svg" alt="" className="after-dark absolute inset-0 h-full w-full opacity-0" />
              </div>
            </div>
          </div>

          <div className="murti-in absolute left-[77vw] top-[13svh] aspect-[1120/2170] h-[108svh] -translate-x-1/2 portrait:left-[52%] portrait:top-[25svh] portrait:h-[74svh]">
            <Image src="/img/approach/murti.webp" alt="The 50 ft murti of Bhagwan Shiva at Badrinaath Ashram" fill priority sizes="(orientation: portrait) 90vw, 45vw" className="object-contain object-top" />
            <Image src="/img/approach/murti-night.webp" alt="" fill sizes="(orientation: portrait) 90vw, 45vw" className="after-dark object-contain object-top opacity-0" />
          </div>

          <div className="mandir-in absolute bottom-[2svh] left-[31vw] aspect-[1640/880] w-[min(56vw,112svh)] portrait:bottom-[21svh] portrait:left-1/2 portrait:w-[124vw] portrait:-translate-x-1/2">
            <Image src="/img/approach/mandir.webp" alt="Triveni Mandir in Guyana, with its flags" fill priority sizes="(orientation: portrait) 124vw, 56vw" className="object-contain" />
            <Image src="/img/approach/mandir-night.webp" alt="" fill sizes="(orientation: portrait) 124vw, 50vw" className="after-dark object-contain opacity-0" />
          </div>
        </div>

        {/* morning mist at their feet */}
        <div className="daylight pointer-events-none absolute inset-x-0 bottom-0 h-[19svh] bg-[linear-gradient(0deg,#fff_22%,rgba(255,255,255,.72)_52%,transparent_100%)] portrait:h-[36svh] portrait:bg-[linear-gradient(0deg,#fff_62%,rgba(255,255,255,.8)_78%,transparent_100%)]" />
        <div className="after-dark pointer-events-none absolute inset-x-0 bottom-0 h-[34svh] bg-[linear-gradient(0deg,#2e040e_15%,transparent_100%)] opacity-0 portrait:h-[46svh] portrait:bg-[linear-gradient(0deg,#2e040e_64%,transparent_100%)]" />

        <div className="copy-out absolute inset-x-0 top-[calc(72px+3svh)] px-5 text-center landscape:top-[calc(72px+9svh)] landscape:text-left md:px-8">
          <div className="mx-auto max-w-[92rem]">
            <h1 className="font-logo in leading-[1.02] text-terra-deep">
              <span className="block text-[min(12.6vw,9svh)] landscape:text-[min(5.5vw,12svh)]">Badrinaath</span>
              <span className="block text-[min(8.6vw,6svh)] text-[#b9540f] landscape:text-[min(3.8vw,8.4svh)]">Ashram</span>
            </h1>
            <div className="hidden landscape:block">
              <p className="in mt-5 max-w-[24rem] text-lg leading-snug text-ink">A free school for Guyana&apos;s future pandits, and home of the 50 ft Shiva murti.</p>
              <div className="in mt-6 flex flex-wrap gap-2.5">
                <Link href="/admissions" className="btn btn-gold">Apply to study</Link>
                <Link href="/visit" className="btn bg-ivory text-terra-deep hover:bg-sand">Plan your visit</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="copy-out absolute inset-x-0 bottom-0 px-5 pb-[6.4rem] text-center landscape:hidden">
          <p className="in mx-auto max-w-[21rem] leading-snug text-ink">A free school for Guyana&apos;s future pandits, and home of the 50 ft Shiva murti.</p>
          <div className="in mt-4 flex justify-center gap-2.5">
            <Link href="/admissions" className="btn btn-gold">Apply to study</Link>
            <Link href="/visit" className="btn bg-terra-deep text-ivory hover:bg-terra">Plan your visit</Link>
          </div>
        </div>
        <p className="copy-out absolute bottom-5 right-8 hidden text-sm text-ink/75 md:landscape:block">Triveni Mandir and Badrinaath Mahadev, Guyana</p>

        {/* after dark */}
        <div className="night-photo invisible absolute inset-0 overflow-hidden bg-black opacity-0">
          {/* set off to one side (or higher, on phones) so the words never cover the face */}
          <div className="absolute inset-0 landscape:left-[14vw] landscape:w-screen portrait:-top-[30svh] portrait:h-[130svh]">
            <Image src="/img/approach/night.webp" alt="The murti lit up in blue light at night" fill sizes="(orientation: portrait) 220vw, 100vw" className="object-cover object-[52%_40%]" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[58%] scrim-up [--scrim-a:0.98]" />
        </div>
        <div className="night-copy on-night invisible absolute inset-x-0 bottom-0 z-10 text-ivory opacity-0">
          <div className="mx-auto max-w-[92rem] px-5 pb-[7rem] md:px-8 md:pb-14">
            <h2 className="font-display t-1 max-w-[9ch] portrait:max-w-[13ch]">Open All Day and All Night</h2>
            <p className="t-lede mt-4 max-w-[30rem] text-ivory/85">Darshan of Bhagwan Shiva is open every day. Come by daylight, or after dark when the lights are on.</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link href="/visit" className="btn btn-gold">Plan your visit</Link>
              <Link href="/murti" className="btn btn-ghost-light">How the murti was built</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
