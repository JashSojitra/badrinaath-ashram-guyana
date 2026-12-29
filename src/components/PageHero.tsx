"use client";

import { useRef } from "react";
import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** Opening of every inner page: words on pale sky, the photo beside them in a round-arched window like the ashram's own. */
export default function PageHero({
  title,
  lede,
  image,
  imageAlt = "",
  position = "50% 50%",
  children,
}: {
  title: string;
  lede: string;
  image: string;
  imageAlt?: string;
  /** which part of the photo to keep in view, as a CSS object-position */
  position?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(ref);
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo(q(".ph-img"), { scale: 1.16 }, { scale: 1, duration: 2 }, 0)
        .fromTo(q(".ph-in"), { y: 20 }, { y: 0, duration: 1, stagger: 0.07 }, 0.1);
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="on-sky relative overflow-hidden bg-[linear-gradient(180deg,#bcdcfb_0%,#e4f2fd_70%,#fff_100%)] pt-[72px]">
      <div className="mx-auto grid max-w-[88rem] gap-10 px-5 pb-20 pt-10 md:grid-cols-12 md:items-center md:px-8 md:pb-28 md:pt-14">
        <div className="md:col-span-6 lg:col-span-5">
          <nav aria-label="Breadcrumb" className="ph-in mb-5 text-sm text-ink/70">
            <Link href="/" className="hover:text-terra-deep">Home</Link>
            <span className="mx-2" aria-hidden>/</span>
            <span aria-current="page" className="font-semibold text-ink">{title}</span>
          </nav>
          <h1 className="ph-in font-display t-hero max-w-[11ch] text-terra-deep">{title}</h1>
          <p className="ph-in t-lede mt-6 max-w-[34rem] text-ink/85">{lede}</p>
          {children && <div className="ph-in mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        <div className="relative aspect-[5/4] overflow-hidden rounded-b-[1.6rem] rounded-t-[50%_38%] bg-ganga md:col-span-6 lg:col-span-7">
          <div className="ph-img absolute inset-0">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 768px) 56vw, 92vw" className="object-cover" style={{ objectPosition: position }} />
          </div>
        </div>
      </div>
      <div className="flames absolute inset-x-0 bottom-0" aria-hidden />
    </section>
  );
}
