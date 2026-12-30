"use client";

import { useEffect, useState } from "react";
import Image from "@/components/ui/SiteImage";
import { useExit } from "@/lib/use-exit";

// the daytime layers of the opening scene, as the page itself loads them
const LAYERS = "[data-opening] img:not([fetchpriority=low])";

/** A short veil while the opening scene's layers load. Never holds longer than about 2.5 seconds. */
export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const veil = useExit(!done, 900);

  useEffect(() => {
    const finish = () => {
      setDone(true);
      document.documentElement.classList.remove("is-loading");
      (window as unknown as { __trivReady?: boolean }).__trivReady = true;
      window.dispatchEvent(new Event("ashram:ready"));
    };
    // phones, and every page but home, skip the veil: the page shows straight away
    // (CSS hides it before the first paint, see .preloader in globals.css)
    const html = document.documentElement;
    if (html.classList.contains("lite") || html.classList.contains("no-veil") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();

    let shown = 0;
    const start = performance.now();
    let raf = 0;
    const target = () => {
      const all = [...document.querySelectorAll<HTMLImageElement>(LAYERS)];
      return all.length ? (all.filter((i) => i.complete).length / all.length) * 100 : 0;
    };
    const tick = () => {
      shown += (target() - shown) * 0.12;
      setPct(Math.round(shown));
      const elapsed = performance.now() - start;
      if ((shown > 99 && elapsed > 900) || elapsed > 2500) {
        setPct(100);
        setTimeout(finish, 180);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    veil.shown && (
        <div
          data-closing={veil.closing || undefined}
          className="preloader a-veil fixed inset-0 z-[200] grid place-items-center bg-sand text-ink"
          aria-hidden
        >
          <div className="flex flex-col items-center">
            <div className="a-seal">
              <Image src="/img/seal-colour.png" alt="" width={100} height={100} priority className="h-[120px] w-[120px]" />
            </div>
            <p className="font-logo mt-6 text-2xl text-terra-deep">Badrinaath Ashram</p>
            <div className="mt-6 h-px w-56 overflow-hidden bg-terra-deep/15">
              <div className="h-full bg-gold transition-[width] duration-150" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-3 flex w-56 justify-between text-xs text-ink/60">
              <span>Lighting the diyas</span>
              <span className="tabular-nums text-ink">{pct}%</span>
            </p>
          </div>
        </div>
    )
  );
}
