"use client";

import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** The logo always goes home, to the very top (and from the home page, glides back up). */
export default function Logo({ light = false }: { light?: boolean }) {
  const pathname = usePathname();
  const toTop = (e: React.MouseEvent) => {
    if (pathname !== "/") return; // other pages: the new page opens at the top by itself
    e.preventDefault();
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <Link href="/" onClick={toTop} className="group flex items-center gap-3" aria-label="Badrinaath Ashram, home">
      <Image
        src={light ? "/img/seal-white.png" : "/img/seal-colour.png"}
        alt=""
        width={56}
        height={56}
        priority
        className="h-12 w-auto transition-transform duration-700 ease-[var(--ease-river)] group-hover:rotate-[20deg]"
      />
      <span className={`font-display leading-none ${light ? "text-ivory" : "text-ink"}`}>
        <span className="block whitespace-nowrap text-lg font-medium sm:text-xl">Badrinaath</span>
        <span className="block text-sm opacity-75">Ashram</span>
      </span>
    </Link>
  );
}
