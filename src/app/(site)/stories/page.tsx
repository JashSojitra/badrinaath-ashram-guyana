import type { Metadata } from "next";
import Link from "next/link";
import Image from "@/components/ui/SiteImage";
import PageHero from "@/components/PageHero";
import { getStories } from "@/lib/stories";
import { festivals, settings } from "@/content/site";
import { wrapCls } from "@/lib/ui";

export const metadata: Metadata = {
  alternates: { canonical: "/stories" },
  title: "Stories",
  description: "Life and celebrations at Badrinaath Ashram, Guyana, in words and photos.",
};

const fmtDate = (d: string | null) =>
  d ? new Date(`${d}T12:00:00Z`).toLocaleDateString("en-CA", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" }) : "";

export default async function StoriesPage() {
  const stories = await getStories();
  const [lead, ...rest] = stories;
  return (
    <>
      <PageHero title="Stories" lede="Life at the ashram, in words and photos." image="/img/p/class-satsang.webp" />
      <section className="bg-ivory py-20 md:py-28">
        <div className={wrapCls}>
          {!lead ? (
            <div className="mx-auto max-w-xl rounded-[2rem] bg-sand p-10 text-center">
              <p className="font-display t-2">Stories are on their way</p>
              <p className="mt-3 text-ink/75">In the meantime, see what the ashram is up to on Instagram.</p>
              <a href={settings.social.instagram} target="_blank" rel="noreferrer" className="btn btn-ink mt-6">Follow on Instagram</a>
            </div>
          ) : (
            <>
              <Link href={`/stories/${lead.slug}`} className="group grid overflow-hidden rounded-[2rem] bg-night text-ivory md:grid-cols-[1.3fr_1fr]">
                <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[440px]">
                  {lead.cover && <Image src={lead.cover.url} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-river)] group-hover:scale-105" priority />}
                </div>
                <div className="flex flex-col justify-end p-7 md:p-10">
                  <p className="text-sm font-semibold text-gold-soft">
                    {[festivals.find((f) => f.key === lead.festival)?.name, fmtDate(lead.eventDate)].filter(Boolean).join(", ")}
                  </p>
                  <h2 className="font-display t-2 mt-2">{lead.title}</h2>
                  {lead.excerpt && <p className="mt-3 text-ivory/80">{lead.excerpt}</p>}
                  <span className="mt-6 w-fit rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink">Read the story</span>
                </div>
              </Link>
              {rest.length > 0 && (
                <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((s) => (
                    <li key={s.id}>
                      <Link href={`/stories/${s.slug}`} className="group block overflow-hidden rounded-[1.6rem] bg-sand">
                        <div className="relative aspect-[4/3] bg-night">
                          {s.cover && <Image src={s.cover.url} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-river)] group-hover:scale-105" />}
                        </div>
                        <div className="p-6">
                          <p className="text-sm font-semibold text-terra-deep">
                            {[festivals.find((f) => f.key === s.festival)?.name, fmtDate(s.eventDate)].filter(Boolean).join(", ")}
                          </p>
                          <h3 className="font-display mt-1 text-2xl leading-tight">{s.title}</h3>
                          {s.excerpt && <p className="mt-2 line-clamp-3 text-ink/75">{s.excerpt}</p>}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
