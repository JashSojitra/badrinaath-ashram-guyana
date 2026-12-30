"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Magnetic from "../Magnetic";
import { isLite, isSlow } from "@/lib/lite";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  The logo as a place you can stand in. From far to near: sky and river, a warm glow, the great ring of
  trishuls, the murti, mist, the mandir among the trees, and the canopy the words sit on. The murti is always the
  biggest and clearest thing; mist and glow hold everything else back. Sizes live in .opening-stage
  (globals.css). One swipe or wheel flick flies
  past the murti, through the trishul arch on the mandir's shikhara, and out to the murti after dark.
  Scrolling back up to the top plays it in reverse. Only transforms, opacity and one clip move.
*/

// the arch around the trishul, as fractions of the mandir cut-out
const ARCH = { cx: 0.426, cy: 0.436, w: 0.104, h: 0.31 };

export default function Opening() {
  const root = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  // the night photos and clouds wait until the daytime scene is on screen, and slow connections never fetch them
  const [late, setLate] = useState(false);

  useEffect(() => {
    const still = isSlow() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(still);
    let wait = 0;
    const later = () => (wait = window.setTimeout(() => setLate(true), 400));
    if (!still) {
      if (document.readyState === "complete") later();
      else window.addEventListener("load", later, { once: true });
    }
    const onReady = () => setReady(true);
    if ((window as unknown as { __trivReady?: boolean }).__trivReady) setReady(true);
    window.addEventListener("ashram:ready", onReady);
    return () => {
      window.clearTimeout(wait);
      window.removeEventListener("load", later);
      window.removeEventListener("ashram:ready", onReady);
    };
  }, []);

  // entrance, after the loading veil lifts: the camera settles into the scene
  useGSAP(
    () => {
      if (!ready || reduced) return;
      const q = gsap.utils.selector(root);
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q(".sky-in"), { scale: 1.18 }, { scale: 1.04, duration: 2.8 }, 0)
        .fromTo(q(".ring-in"), { scale: 0.6, rotate: -50 }, { scale: 1, rotate: 0, duration: 2.6 }, 0.1)
        .fromTo(q(".murti-in"), { yPercent: 14 }, { yPercent: 0, duration: 2.2 }, 0.1)
        .fromTo(q(".mandir-in"), { yPercent: 26 }, { yPercent: 0, duration: 2 }, 0.3)
        .fromTo(q(".trees-in"), { yPercent: 45 }, { yPercent: 0, duration: 2.2 }, 0.35)
        .fromTo(q(".mist-in"), { opacity: 0 }, { opacity: 1, duration: 2.4, ease: "power1.out" }, 0.5)
        .fromTo(q(".in"), { y: 30 }, { y: 0, duration: 1.2, stagger: 0.08 }, 0.4);
    },
    { scope: root, dependencies: [ready, reduced] },
  );

  // the scene leans with the pointer, near layers more than far ones (computers with a mouse only)
  useGSAP(
    () => {
      if (reduced || isLite() || !window.matchMedia("(pointer: fine)").matches) return;
      const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", root.current).map((el) => ({
        d: Number(el.dataset.depth),
        x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3.out" }),
      }));
      const move = (e: PointerEvent) => {
        if (window.scrollY > 4) return;
        const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => { l.x(-nx * l.d); l.y(-ny * l.d * 0.5); });
      };
      window.addEventListener("pointermove", move, { passive: true });
      return () => window.removeEventListener("pointermove", move);
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  // the flight
  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      const portal = q<HTMLElement>(".portal")[0];
      const mandir = q<HTMLElement>(".mandir-fly")[0];
      const band = q<HTMLElement>(".trees-fly")[0];
      const S1 = 5;
      const tall = () => window.innerWidth / window.innerHeight <= 0.8;
      gsap.set(mandir, { transformOrigin: `${ARCH.cx * 100}% ${ARCH.cy * 100}%` });
      const p = { k: 0 };
      // k from 0 to 1: the mandir comes toward us with its arch moving to the middle of the screen.
      // k from 1 to 2: the arch opens until it fills the screen.
      const paint = () => {
        const r = box.current!.getBoundingClientRect();
        const vw = window.innerWidth, vh = portal.offsetHeight;
        const top0 = portal.getBoundingClientRect().top;
        const cx0 = r.left + ARCH.cx * r.width, cy0 = r.top - top0 + ARCH.cy * r.height;
        const w0 = ARCH.w * r.width, h0 = ARCH.h * r.height;
        const a = Math.min(p.k, 1), t = Math.max(p.k - 1, 0);
        const glide = a * a * (3 - 2 * a), open = t * t * (3 - 2 * t);
        const sc = 1 + (S1 - 1) * a * a;
        const cx = cx0 + (vw / 2 - cx0) * glide, cy = cy0 + (vh * 0.56 - cy0) * glide;
        const w = w0 * sc + (vw * 1.06 - w0 * sc) * open, h = h0 * sc + (vh * 1.9 - h0 * sc) * open;
        const y = cy + (vh * 0.86 - cy) * open;
        gsap.set(mandir, { x: cx - cx0, y: cy - cy0, scale: sc + open * 3 });
        // the trees stay around the mandir's feet the whole way
        const feet = cy + (1 - ARCH.cy) * r.height * (sc + open * 3);
        const feet0 = r.top - top0 + r.height;
        gsap.set(band, { y: (feet - feet0) * 0.84, scale: 1 + (sc - 1) * 0.28 });
        const L = cx - w / 2, T = y - h / 2, rx = (w / 2) * (1 - open), ry = Math.min(h * 0.42, w * 0.62) * (1 - open);
        const px = (n: number) => `${n.toFixed(1)}px`;
        portal.style.clipPath = `inset(${px(T)} ${px(vw - L - w)} ${px(vh - T - h)} ${px(L)} round ${px(rx)} ${px(rx)} 0 0 / ${px(ry)} ${px(ry)} 0 0)`;
      };
      paint();

      const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
      tl.to(q(".copy-out"), { autoAlpha: 0, y: -50, duration: 0.16 }, 0)
        .to(q(".sky-fly"), { scale: 1.35, duration: 0.7 }, 0)
        .to(q(".ring-fly"), { scale: 2.6, rotate: 70, duration: 0.55, ease: "power1.in" }, 0)
        .to(q(".ring-fly"), { opacity: 0, duration: 0.18 }, 0.36)
        .to(q(".mist"), { scale: 1.8, opacity: 0, duration: 0.3, ease: "power1.in" }, 0.04)
        .to(q(".murti-fly"), { scale: 1.75, xPercent: 34, duration: 0.6, ease: "power1.in" }, 0)
        .fromTo(q(".cloud-l"), { x: "-70vw", scale: 0.9, opacity: 0 }, { x: "-20vw", scale: 2.6, opacity: 0.95, duration: 0.2, ease: "power1.in" }, 0.06)
        .to(q(".cloud-l"), { x: "-150vw", scale: 5, opacity: 0, duration: 0.22, ease: "power1.in" }, 0.26)
        .fromTo(q(".cloud-r"), { x: "70vw", scale: 0.9, opacity: 0 }, { x: "24vw", scale: 2.6, opacity: 0.95, duration: 0.2, ease: "power1.in" }, 0.1)
        .to(q(".cloud-r"), { x: "150vw", scale: 5, opacity: 0, duration: 0.22, ease: "power1.in" }, 0.3)
        .to(q(".after-dark"), { opacity: 1, duration: 0.34 }, 0.2)
        .fromTo(portal, { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.12)
        .to(p, { k: 1, duration: 0.52, ease: "none", onUpdate: paint }, 0)
        .to(p, { k: 2, duration: 0.24, ease: "power1.in", onUpdate: paint }, 0.52)
        // the murti's face waits in the middle of the arch, then settles beside the words
        .fromTo(q(".portal-img"), { scale: 0.5, x: () => (tall() ? 0 : window.innerWidth * -0.15), y: () => window.innerHeight * (tall() ? 0.21 : 0.12) }, { scale: 0.8, duration: 0.42 }, 0.1)
        .to(q(".portal-img"), { scale: 1, x: 0, y: 0, duration: 0.3, ease: "power2.out" }, 0.52)
        .fromTo(q(".night-copy"), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.82);

      const end = () => root.current!.offsetHeight - window.innerHeight;
      let gliding = false;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onRefresh: paint,
        // scrollbar, keyboard or anything else that moves the page: follow it exactly
        onUpdate: (self) => {
          if (!gliding) tl.progress(self.progress);
        },
      });

      // One gesture plays the whole flight. The first swipe or wheel flick is caught before the page moves,
      // then one tween drives the flight and the scroll together.
      const html = document.documentElement;
      const lenis = () => (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
      const block = (e: Event) => {
        if (gliding && e.cancelable) e.preventDefault();
      };
      let tween: gsap.core.Tween | undefined;
      const glide = (to: 0 | 1) => {
        if (gliding) return;
        gliding = true;
        lenis()?.stop();
        // the pointer lean lets go so the flight starts square on
        gsap.to(q("[data-depth]"), { x: 0, y: 0, duration: 0.4, overwrite: "auto" });
        html.style.overflow = "hidden";
        const from = tl.progress();
        const o = { t: from };
        const e = end();
        tween = gsap.to(o, {
          t: to,
          duration: (to ? 2.9 : 1.9) * Math.max(0.35, Math.abs(to - from)),
          ease: to ? "sine.inOut" : "power2.inOut",
          onUpdate: () => {
            tl.progress(o.t);
            window.scrollTo(0, o.t * e);
          },
          onComplete: () => {
            html.style.overflow = "";
            lenis()?.start();
            // a short grace so the last swipe's tail doesn't start the reverse
            setTimeout(() => (gliding = false), 250);
          },
        });
      };

      let touchY = 0;
      const atTop = () => window.scrollY < 4;
      const inside = () => window.scrollY > 4 && window.scrollY < end() - 4;
      const onWheel = (e: WheelEvent) => {
        if (gliding) return block(e);
        if (atTop() && e.deltaY > 0) {
          e.preventDefault();
          glide(1);
        }
      };
      const onTouchStart = (e: TouchEvent) => (touchY = e.touches[0].clientY);
      const onTouchMove = (e: TouchEvent) => {
        if (gliding) return block(e);
        if (atTop() && touchY - e.touches[0].clientY > 6) {
          e.preventDefault();
          glide(1);
        }
      };
      const onKey = (e: KeyboardEvent) => {
        if (!atTop() || gliding || (e.target as HTMLElement).closest("a,button,input,textarea,[role=dialog]")) return;
        if (["ArrowDown", "PageDown", " "].includes(e.key)) {
          e.preventDefault();
          glide(1);
        }
      };
      let lastY = window.scrollY;
      const onScroll = () => {
        const y = window.scrollY;
        if (!gliding && inside() && y < lastY) glide(0);
        lastY = y;
      };
      const fly = () => glide(1);
      const el = root.current!;
      window.addEventListener("ashram:fly", fly);
      // listen on the opening itself, so the phone menu and the helpdesk keep their own scrolling
      el.addEventListener("wheel", onWheel, { passive: false });
      el.addEventListener("touchstart", onTouchStart, { passive: true });
      el.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("keydown", onKey);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        tween?.kill();
        st.kill();
        window.removeEventListener("ashram:fly", fly);
        el.removeEventListener("wheel", onWheel);
        el.removeEventListener("touchstart", onTouchStart);
        el.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("scroll", onScroll);
        html.style.overflow = "";
        lenis()?.start();
      };
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  const cue = () => window.dispatchEvent(new Event("ashram:fly"));

  return (
    <section ref={root} data-opening aria-label="Welcome" className={`on-night relative bg-night text-ivory ${reduced ? "h-[100svh]" : "h-[200svh]"}`}>
      <div className="opening-stage sticky top-0 h-[100svh] overflow-hidden">
        {/* sky and river, edge to edge, with the warm glow of the logo's saffron low in the sky */}
        <div className="sky-fly absolute inset-0 origin-[50%_60%]">
          <div data-depth="14" className="opening-sky">
            <div className="sky-in absolute inset-0 origin-[50%_70%]">
              <Image src="/img/approach/sky.webp" alt="" fill priority sizes="(max-aspect-ratio: 4/5) 100vw, 100vw" className="object-cover object-[30%_0%]" />
            </div>
          </div>
          <div className="opening-glow" aria-hidden />
        </div>
        <div className="after-dark absolute inset-0 bg-[linear-gradient(180deg,rgba(14,6,20,.94)_0%,rgba(74,5,20,.82)_100%)] opacity-0" aria-hidden />

        {/* the logo's ring, a great halo behind the murti */}
        <div data-depth="24" className="absolute inset-0" aria-hidden>
          <div className="ring-fly opening-ring">
            <div className="absolute inset-[13%] rounded-full bg-[radial-gradient(circle_at_50%_40%,#fff_0%,rgba(255,255,255,.8)_38%,rgba(255,246,230,.7)_70%,rgba(255,226,184,.75)_100%)]" />
            <div className="ring-in absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/ring.svg" alt="" className="ring-turn absolute inset-0 h-full w-full" />
            </div>
          </div>
        </div>

        <div data-depth="40" className="absolute inset-0">
          <div className="murti-fly opening-murti origin-[45%_18%]">
            <div className="murti-in absolute inset-0">
              <Image src="/img/approach/murti.webp" alt="The 50 ft murti of Bhagwan Shiva at Badrinaath Ashram" fill priority sizes="(max-aspect-ratio: 4/5) 75vw, 36vw" className="object-contain object-top" />
              <div className="after-dark absolute inset-0 opacity-0">
                {late && <Image fetchPriority="low" src="/img/approach/murti-night.webp" alt="" fill sizes="(max-aspect-ratio: 4/5) 60vw, 34vw" className="object-contain object-top" />}
              </div>
            </div>
          </div>
        </div>

        {/* mist between the murti and the mandir */}
        <div className="mist mist-far" aria-hidden><div className="mist-in"><i /><i /></div></div>

        <div data-depth="64" className="absolute inset-0">
          <div ref={box} className="opening-mandir">
            <div className="mandir-fly absolute inset-0">
              <div className="mandir-in absolute inset-0">
                <Image src="/img/approach/mandir.webp" alt="Triveni Mandir in Guyana, with its flags" fill priority sizes="(max-aspect-ratio: 4/5) 100vw, 75vw" className="object-contain" />
                <div className="after-dark absolute inset-0 opacity-0">
                  {late && <Image fetchPriority="low" src="/img/approach/mandir-night.webp" alt="" fill sizes="(max-aspect-ratio: 4/5) 100vw, 70vw" className="object-contain" />}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* the canopy, nearest the camera */}
        <div data-depth="96" className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="trees-fly opening-trees">
            <div className="trees-in absolute inset-0">
              <Image src="/img/approach/canopy.webp" alt="" fill priority sizes="(max-aspect-ratio: 4/5) 130vw, 116vw" className="object-cover object-top" />
              <span className="absolute inset-x-0 top-[99%] h-[70svh] bg-[#0d0a07]" />
            </div>
          </div>
        </div>
        <div className="copy-out opening-shade" aria-hidden />

        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {(["l", "r"] as const).map((s, i) => (
            <div key={s} className={`cloud-${s} absolute left-1/2 top-[38%] -ml-[45vmin] aspect-[900/420] w-[90vmin] opacity-0`}>
              {late && <Image fetchPriority="low" src={`/img/approach/cloud-${i + 1}.webp`} alt="" fill sizes="90vmin" className="object-contain" />}
            </div>
          ))}
        </div>

        {/* words over the scene */}
        <h1 className="copy-out font-logo absolute inset-x-0 top-[calc(72px+2.5svh)] px-5 text-center leading-[1.02] text-terra-deep wide:top-[calc(72px+7svh)] wide:text-left md:px-8 2xl:pl-[max(2rem,calc((100vw-92rem)/2+2rem))]">
          <span className="in block text-[min(12.8vw,6.6svh)] wide:text-[min(5.6vw,12svh)]">Badrinaath</span>{" "}
          <span className="in block text-[min(8.6vw,4.4svh)] text-[#a8480a] wide:text-[min(3.9vw,8.4svh)]">Ashram</span>
        </h1>
        <div className="copy-out absolute inset-x-0 bottom-0 z-10">
          <div className="mx-auto flex max-w-[92rem] flex-col gap-4 px-5 pb-[6.4rem] max-md:stack:items-center max-md:stack:text-center md:flex-row md:items-end md:justify-between md:px-8 md:pb-8 [@media(max-height:480px)]:pb-5">
            <p className="in max-w-[27rem] leading-snug md:text-lg">
              <span className="font-semibold">A free school for Guyana&apos;s future pandits, and home of the 50 ft Shiva murti.</span>
              <span className="mt-1 block text-sm text-ivory/80 short:hidden [@media(max-height:480px)]:hidden">Pictured with Triveni Mandir, Guyana</span>
            </p>
            <div className="in flex shrink-0 flex-wrap items-center gap-2.5 max-md:stack:justify-center">
              <Magnetic>
                <Link href="/admissions" className="btn btn-gold">Apply to study</Link>
              </Magnetic>
              <Magnetic>
                <Link href="/visit" className="btn bg-ivory text-terra-deep hover:bg-sand">Plan your visit</Link>
              </Magnetic>
              {!reduced && (
                <button type="button" onClick={cue} className="ml-1 hidden items-center gap-3 rounded-full py-2 pl-2 pr-4 text-sm font-semibold text-ivory/90 hover:text-gold-soft lg:flex">
                  <span className="grid h-9 w-6 shrink-0 justify-center rounded-full pt-1.5 ring-1 ring-ivory/60" aria-hidden>
                    <span className="block h-2 w-1 animate-[wheel_1.6s_ease-in-out_infinite] rounded-full bg-gold" />
                  </span>
                  Scroll to enter
                </button>
              )}
            </div>
          </div>
        </div>

        {/* through the arch: the murti after dark */}
        <div className="portal absolute inset-0 overflow-hidden bg-black opacity-0" style={{ clipPath: "inset(50%)" }}>
          <div className="portal-img absolute inset-0 origin-[65%_42%] stack:origin-[50%_34%]">
            {/* set off to one side (or higher, on phones) so the words never cover the face */}
            <div className="absolute inset-0 wide:left-[14vw] wide:w-screen stack:-top-[30svh] stack:h-[130svh]">
              {late && <Image fetchPriority="low" src="/img/approach/night.webp" alt="The murti lit up in blue light at night" fill sizes="(orientation: portrait) 200vw, 100vw" className="object-cover object-[52%_40%]" />}
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[58%] scrim-up [--scrim-a:0.98]" />
        </div>
        <div className="night-copy invisible absolute inset-x-0 bottom-0 z-10 opacity-0">
          <div className="mx-auto max-w-[92rem] px-5 pb-[7rem] md:px-8 md:pb-14">
            <h2 className="font-display t-1 max-w-[9ch] stack:max-w-[13ch]">Open All Day and All Night</h2>
            <p className="t-lede mt-4 max-w-[30rem] text-ivory/85 short:hidden">Darshan of Bhagwan Shiva is open every day. Come by daylight, or after dark when the lights are on.</p>
            <div className="mt-6 flex flex-wrap gap-2.5 short:mt-4">
              <Link href="/visit" className="btn btn-gold">Plan your visit</Link>
              <Link href="/murti" className="btn btn-ghost-light short:hidden">How the murti was built</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
