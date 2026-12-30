"use client";

import { useEffect, useRef, useState } from "react";
import { features } from "@/content/site";

/** A thin gold reading bar at the top, and a back-to-top button whose ring fills as you scroll. */
export default function ScrollChrome() {
  const [show, setShow] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);

  // appears once the page is well under way, and never over the home hero (it has its own buttons in that corner)
  useEffect(() => {
    let raf = 0;
    const paint = () => {
      raf = 0;
      const v = Math.min(1, window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
      if (bar.current) bar.current.style.transform = `scaleX(${v})`;
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - v);
      setShow(v > 0.12 && window.scrollY > window.innerHeight * 1.5);
    };
    const on = () => (raf ||= requestAnimationFrame(paint));
    paint();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const toTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div ref={bar} data-chrome aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-terra-deep to-gold" style={{ transform: "scaleX(0)" }} />
          <button
            type="button"
            onClick={toTop}
            inert={!show}
            data-chrome
            className={`fixed bottom-[9.5rem] right-4 z-40 hidden h-12 w-12 md:grid place-items-center rounded-full bg-ivory text-ink shadow-[0_10px_30px_rgba(74,5,20,.25)] ${features.helpdesk ? "md:bottom-[6.5rem]" : "md:bottom-8"} md:right-8 transition-[opacity,transform] duration-300 active:scale-90 ${show ? "opacity-100" : "translate-y-5 scale-75 opacity-0"}`}
            aria-label="Back to top"
          >
            <svg viewBox="0 0 48 48" className="absolute inset-0 h-12 w-12 -rotate-90" aria-hidden>
              <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="2.5" />
              <circle ref={ring} cx="24" cy="24" r="21" fill="none" stroke="#e2762a" strokeWidth="2.5" strokeLinecap="round" pathLength={1} strokeDasharray={1} style={{ strokeDashoffset: 1 }} />
            </svg>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </button>
    </>
  );
}
