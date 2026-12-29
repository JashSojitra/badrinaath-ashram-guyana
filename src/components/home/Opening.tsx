"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Magnetic from "../Magnetic";
import CssPetals from "../three/CssPetals";
import { isLite } from "@/lib/lite";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  Darshan, all day and all night. The real murti, cut out of its own photograph, stands over the water.
  Scrolling turns day into night: the sky goes dark, the stars come out, the lights come on, and the
  view moves in to the murti's face after dark. Only opacity and transforms move, so phones keep up.
*/

// a fixed star field, so the server and the browser draw the same sky
const STARS = Array.from({ length: 90 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1 + 1) % 1;
  return { x: +(r(1) * 100).toFixed(2), y: +(r(2) * 72).toFixed(2), s: +(0.8 + r(3) * 1.5).toFixed(2), o: +(0.35 + r(4) * 0.6).toFixed(2) };
});

const MURTI = "absolute aspect-[1120/2170] h-[128svh] right-[3vw] top-[7svh] portrait:right-auto portrait:left-1/2 portrait:top-[25svh] portrait:h-[96svh] portrait:-translate-x-1/2 landscape:max-md:h-[190svh]";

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
        .fromTo(q(".sky-in"), { scale: 1.12 }, { scale: 1, duration: 2.6 }, 0)
        .fromTo(q(".murti-in"), { y: isLite() ? 60 : 140 }, { y: 0, duration: 2.2 }, 0)
        .fromTo(q(".giant > span"), { yPercent: 110 }, { yPercent: 0, duration: 1.5, stagger: 0.035 }, 0.25)
        .fromTo(q(".river"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.6, ease: "power2.inOut", stagger: 0.15 }, 0.3)
        .fromTo(q(".in"), { y: 26 }, { y: 0, duration: 1.2, stagger: 0.08 }, 0.6);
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
        .to(q(".copy-out"), { autoAlpha: 0, y: -40, duration: 0.2 }, 0)
        .to(q(".night-sky"), { opacity: 1, duration: 0.34 }, 0.04)
        .to(q(".murti-night"), { opacity: 1, duration: 0.3 }, 0.08)
        .to(q(".petals"), { opacity: 0, duration: 0.2 }, 0.05)
        .to(q(".giant-wrap"), { yPercent: -30, opacity: 0, duration: 0.3 }, 0.1)
        .to(q(".murti-zoom"), { scale: 1.45, duration: 0.6, ease: "power1.in" }, 0.05)
        .fromTo(q(".night-photo"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.22 }, 0.44)
        .fromTo(q(".night-photo img"), { scale: 1.22 }, { scale: 1, duration: 0.56, ease: "power1.out" }, 0.44)
        .fromTo(q(".night-copy"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.18 }, 0.6);
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section ref={root} data-opening aria-label="Welcome" className={`on-night relative bg-night text-ivory ${reduced ? "h-[100svh]" : "h-[260svh]"}`}>
      <div className="grain sticky top-0 h-[100svh] overflow-hidden">
        <div className="sky-in absolute inset-0">
          <Image src="/img/approach/river.webp" alt="" fill priority sizes="(orientation: portrait) 200vw, 178vh" className="object-cover object-[72%_100%]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,24,36,.62)_0%,rgba(12,36,51,.18)_45%,rgba(12,36,51,0)_70%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,24,36,.55)_0%,transparent_60%)] portrait:hidden" />
        </div>

        <div className="night-sky absolute inset-0 bg-[linear-gradient(180deg,#050d18_0%,#081a2c_62%,#0c2433_100%)] opacity-0" aria-hidden>
          <svg className="absolute inset-0 h-full w-full">
            {STARS.map((s, i) => (
              <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.s} fill="#fff6d6" opacity={s.o} />
            ))}
          </svg>
        </div>

        {/* the three rivers, gathering at the murti's feet */}
        <svg className="copy-out pointer-events-none absolute inset-x-0 bottom-0 h-[46%] w-full" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden>
          {[
            ["#3e94b8", "M-20,150 C260,210 520,80 760,190 S1060,330 1130,430"],
            ["#8ca43e", "M-20,215 C300,150 520,250 780,250 S1070,350 1130,430"],
            ["#e6bc2e", "M1460,120 C1340,190 1250,230 1200,300 S1140,390 1130,430"],
          ].map(([c, d]) => (
            <path key={c} className="river" d={d} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" />
          ))}
        </svg>

        {/* the name, behind the murti's raised hand */}
        <div className="giant-wrap absolute left-5 top-[17svh] md:left-8 landscape:top-[25svh] 2xl:left-[max(2rem,calc((100vw-92rem)/2+2rem))]">
          <h1 className="font-display font-[900] leading-[0.84] tracking-[-0.045em]" aria-label="Badrinaath Ashram">
            {["Badrinaath", "Ashram"].map((w) => (
              <span key={w} aria-hidden className="giant block overflow-hidden whitespace-nowrap pb-[0.06em] text-[min(17vw,17svh)] landscape:text-[min(11.6vw,24svh)]">
                {w.split("").map((c, i) => (
                  <span key={i} className="inline-block">{c}</span>
                ))}
              </span>
            ))}
          </h1>
        </div>

        <div className={`murti-stage ${MURTI}`}>
          <div className="murti-in absolute inset-0">
            <div className="murti-zoom absolute inset-0 origin-[38%_12%]">
              <Image src="/img/approach/murti.webp" alt="The 50 ft murti of Bhagwan Shiva at Badrinaath Ashram" fill priority sizes="(orientation: portrait) 100vw, 45vw" className="object-contain object-top" />
              <Image src="/img/approach/murti-night.webp" alt="" fill sizes="(orientation: portrait) 100vw, 45vw" className="murti-night object-contain object-top opacity-0" />
            </div>
          </div>
        </div>

        {!reduced && (
          <div className="petals absolute inset-0">
            <CssPetals />
          </div>
        )}

        {/* after dark */}
        <div className="night-photo invisible absolute inset-0 overflow-hidden bg-black opacity-0">
          {/* set off to one side (or higher, on phones) so the words never cover the face */}
          <div className="absolute inset-0 landscape:left-[14vw] landscape:w-screen portrait:-top-[30svh] portrait:h-[130svh]">
            <Image src="/img/approach/night.webp" alt="The murti lit up in blue light at night" fill sizes="(orientation: portrait) 220vw, 100vw" className="object-cover object-[52%_40%]" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[58%] scrim-up [--scrim-a:0.98]" />
        </div>
        <div className="night-copy invisible absolute inset-x-0 bottom-0 z-10 opacity-0">
          <div className="mx-auto max-w-[92rem] px-5 pb-[7rem] md:px-8 md:pb-14">
            <h2 className="font-display t-1 max-w-[9ch] portrait:max-w-[13ch]">Open All Day and All Night</h2>
            <p className="t-lede mt-4 max-w-[30rem] text-ivory/85">Darshan of Bhagwan Shiva is open every day. Come by daylight, or after dark when the lights are on.</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link href="/visit" className="btn btn-gold">Plan your visit</Link>
              <Link href="/murti" className="btn btn-ghost-light">How the murti was built</Link>
            </div>
          </div>
        </div>

        <div className="copy-out pointer-events-none absolute inset-x-0 bottom-0 h-[66%] scrim-up [--scrim-a:1] landscape:h-[40%]" />
        <div className="copy-out absolute inset-x-0 bottom-0 z-10">
          <div className="mx-auto flex max-w-[92rem] flex-col gap-5 px-5 pb-[6.6rem] md:flex-row md:items-end md:justify-between md:px-8 md:pb-9">
            <p className="in max-w-[29rem] text-base leading-snug md:text-lg [text-shadow:0_2px_18px_rgba(7,24,36,.85)]">
              <span className="font-semibold">A free school for Guyana&apos;s future pandits, and home of the 50 ft Shiva murti.</span>{" "}
              <span className="text-ivory/85">Spring Garden, Essequibo Coast.</span>
            </p>
            <div className="in flex flex-wrap items-center gap-2.5">
              <Magnetic>
                <Link href="/admissions" className="btn btn-gold">Apply to study</Link>
              </Magnetic>
              <Magnetic>
                <Link href="/visit" className="btn bg-ivory text-ink hover:bg-white">Plan your visit</Link>
              </Magnetic>
              <span className="ml-2 hidden items-center gap-3 text-sm font-semibold text-ivory/90 lg:flex" aria-hidden>
                <span className="grid h-9 w-6 shrink-0 justify-center rounded-full pt-1.5 ring-1 ring-ivory/60">
                  <span className="block h-2 w-1 animate-[wheel_1.6s_ease-in-out_infinite] rounded-full bg-gold" />
                </span>
                Scroll for nightfall
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
