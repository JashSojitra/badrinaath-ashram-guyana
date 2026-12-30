"use client";

import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** The logo always goes home, to the very top (and from the home page, glides back up). */
export default function Logo() {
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
        src="/img/seal-colour.png"
        alt=""
        width={56}
        height={56}
        priority
        className="h-14 w-auto transition-transform duration-700 ease-[var(--ease-river)] group-hover:rotate-[20deg]"
      />
      <span className="font-logo leading-none">
        <span className="block whitespace-nowrap text-[1.15rem] text-terra-deep sm:text-[1.35rem]">Badrinaath</span>{" "}
        <span className="mt-1 block text-[0.8rem] text-[#b9540f] sm:text-[0.9rem]">Ashram</span>
      </span>
    </Link>
  );
}
