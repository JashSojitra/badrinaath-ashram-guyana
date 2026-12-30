import { breadcrumb, faqPage, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Accordion from "@/components/ui/Accordion";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import { NextEventCardLive } from "@/components/Live";
import { wrapCls } from "@/lib/ui";
import { BrandIcon } from "@/components/ui/SocialIcons";
import { settings, visitFaqs } from "@/content/site";

export const metadata = pageMeta({
  title: "Visit: Darshan, Directions and Contact",
  path: "/visit",
  description: "Visit the 50 ft Shiva murti at Badrinaath Ashram, Spring Garden, Essequibo Coast, Guyana. Darshan is open every day, all day and all night.",
  card: "visit",
});

// line icons for the contact list, in the same style as the phone dock
const icons = {
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
  trishul: <path d="M12 2.5V21.5M12 2.5l-1.6 3.2M12 2.5l1.6 3.2M6 4.5v3.2a6 6 0 0 0 12 0V4.5M9.5 16.5h5" />,
  cap: <path d="M3 9l9-4.5L21 9l-9 4.5zM7 11.2V16c0 1.4 2.3 2.6 5 2.6s5-1.2 5-2.6v-4.8M21 9v5.5" />,
  phone: <path d="M6.2 3.8h2.7l1.6 4.1-2 1.5a12 12 0 0 0 6.1 6.1l1.5-2 4.1 1.6v2.7a2 2 0 0 1-2.2 2A16.3 16.3 0 0 1 4.2 6a2 2 0 0 1 2-2.2z" />,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="2.2" /><path d="M3.8 7.3l8.2 6 8.2-6" /></>,
};

const contacts: { title: string; icon: keyof typeof icons | "whatsapp"; text: string; href?: string; note?: string }[] = [
  { title: "Where", icon: "pin", text: settings.address, href: settings.mapsUrl },
  { title: "Darshan", icon: "trishul", text: settings.darshan },
  { title: "Call or WhatsApp", icon: "whatsapp", text: settings.phone, href: settings.whatsapp },
  { title: "Admissions", icon: "cap", text: settings.admissions.phone, href: settings.admissions.whatsapp, note: `${settings.admissions.name}, on WhatsApp` },
  { title: "Call in Guyana", icon: "phone", text: settings.localPhone, href: settings.localPhoneHref },
  { title: "Email", icon: "mail", text: settings.email, href: `mailto:${settings.email}` },
];

export default function VisitPage() {
  return (
    <>
      <JsonLd graph={[breadcrumb("Visit", "/visit"), faqPage(visitFaqs, "/visit")]} />
      <PageHero title="Plan Your Visit" lede="Darshan of Bhagwan Shiva is open every day, all day and all night. Everyone is welcome." image="/img/p/murti-fields.webp" imageAlt="The murti beside the green fields of Spring Garden">
        <a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-gold">Get directions</a>
        <a href={settings.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost-light">Message us</a>
      </PageHero>
      <section aria-labelledby="visit" className="bg-ivory py-24 md:py-32">
        <div className={`${wrapCls} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <SectionHead id="visit" title="Come Any Time" lede="There are no opening hours to plan around. If you'd like to meet someone or see a class, message ahead." />
            <NextEventCardLive />
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7 lg:pt-3">
            {contacts.map((c) => (
              // the link stretches over the whole block, so the icon and heading are tappable too
              <div key={c.title} className="group relative pl-16">
                <dt className="font-display t-3 text-terra-deep">
                  <span className={`absolute left-0 top-0.5 grid h-12 w-12 place-items-center rounded-full bg-terra/10 text-terra-deep transition-colors ${c.href ? "group-hover:bg-terra group-hover:text-ivory" : ""}`} aria-hidden>
                    {c.icon === "whatsapp" ? (
                      <BrandIcon name="whatsapp" className="h-6 w-6" />
                    ) : (
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">{icons[c.icon]}</svg>
                    )}
                  </span>
                  {c.title}
                </dt>
                <dd className="mt-1">
                  {c.href ? (
                    <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="link-underline break-words after:absolute after:inset-0">{c.text}</a>
                  ) : c.text}
                  {c.note && <span className="mt-0.5 block">{c.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={`${wrapCls} mt-16`}>
          <div className="overflow-hidden rounded-[2rem] ring-1 ring-ink/10">
            <iframe title="Map of Spring Garden, Essequibo Coast" src={settings.mapEmbed} loading="lazy" className="h-[380px] w-full md:h-[480px]" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <p className="mt-3 text-sm text-ink/65">The pin marks Spring Garden village. Look for the murti, or call when you&apos;re close.</p>
        </div>
      </section>
      <section aria-labelledby="questions" className="bg-sand py-24 md:py-32">
        <div className={`${wrapCls} grid gap-12 md:grid-cols-12`}>
          <div className="md:col-span-5"><SectionHead id="questions" title="Before You Come" /></div>
          <div className="md:col-span-7"><Accordion items={visitFaqs} /></div>
        </div>
      </section>
    </>
  );
}
