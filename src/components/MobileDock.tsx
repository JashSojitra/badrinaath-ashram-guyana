"use client";

import Link from "next/link";
import { settings } from "@/content/site";
import { BrandIcon } from "./ui/SocialIcons";

const icon = "h-5 w-5";
const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const items = [
  { label: "WhatsApp", href: settings.whatsapp, svg: <BrandIcon name="whatsapp" className={icon} /> },
  {
    label: "Directions",
    href: settings.mapsUrl,
    svg: (
      <svg viewBox="0 0 24 24" className={icon} {...line} aria-hidden>
        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
        <circle cx="12" cy="10" r="2.3" />
      </svg>
    ),
  },
  {
    label: "Murti",
    href: "/murti",
    svg: (
      // a trishul
      <svg viewBox="0 0 24 24" className={icon} {...line} aria-hidden>
        <path d="M12 2.5V21.5M12 2.5l-1.6 3.2M12 2.5l1.6 3.2M6 4.5v3.2a6 6 0 0 0 12 0V4.5M9.5 16.5h5" />
      </svg>
    ),
  },
  {
    label: "Apply",
    href: "/admissions",
    gold: true,
    svg: (
      <svg viewBox="0 0 24 24" className={icon} {...line} aria-hidden>
        <path d="M3 9l9-4.5L21 9l-9 4.5zM7 11.2V16c0 1.4 2.3 2.6 5 2.6s5-1.2 5-2.6v-4.8" />
      </svg>
    ),
  },
];

export default function MobileDock() {
  return (
    <nav data-chrome aria-label="Quick actions" className="fixed inset-x-3 bottom-3 z-40 md:hidden">
      <ul className="grid grid-cols-4 gap-1 rounded-[1.4rem] bg-night/92 p-1.5 shadow-[0_12px_40px_rgb(12_36_51/0.35)] backdrop-blur-md">
        {items.map((it) => {
          const cls = `flex flex-col items-center gap-0.5 rounded-[1rem] py-2 text-sm font-semibold transition-colors active:scale-95 ${it.gold ? "bg-gold text-ink" : "text-ivory/90 hover:bg-white/10"}`;
          return (
            <li key={it.label}>
              {it.href.startsWith("/") ? (
                <Link href={it.href} className={cls}>
                  {it.svg}
                  {it.label}
                </Link>
              ) : (
                <a href={it.href} target="_blank" rel="noreferrer" className={cls}>
                  {it.svg}
                  {it.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
