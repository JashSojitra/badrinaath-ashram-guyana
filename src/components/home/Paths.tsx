import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import SectionHead from "../ui/SectionHead";
import { wrapCls } from "@/lib/ui";
import { paths } from "@/content/site";

/** Three things taught here. On phones they swipe; on larger screens they stand side by side like open doors. */
export default function Paths() {
  return (
    <section aria-labelledby="paths" className="overflow-hidden bg-sand py-24 md:py-32">
      <div className={wrapCls}>
        <SectionHead id="paths" title="Ritual, Scripture and Song" lede="Music makes people fall in love with dharma, so every student pandit learns to sing and play as well as to perform puja." />
        <ul className="-mr-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pr-5 [scrollbar-width:none] md:mr-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pr-0 [&::-webkit-scrollbar]:hidden">
          {paths.map((p) => (
            <li key={p.name} className="w-[76vw] shrink-0 snap-start md:w-auto">
              <Link href={p.href} className="group block">
                <span className="arch relative block aspect-[4/5] overflow-hidden bg-night">
                  <Image src={p.image} alt="" fill sizes="(min-width: 768px) 30vw, 76vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-river)] group-hover:scale-105" />
                </span>
                <span className="font-display t-2 mt-5 block group-hover:underline group-hover:decoration-gold group-hover:decoration-4 group-hover:underline-offset-8">{p.name}</span>
                <span className="mt-2 block max-w-[34ch] text-ink/75">{p.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
