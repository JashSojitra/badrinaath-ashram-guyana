import Link from "next/link";
import Image from "@/components/ui/SiteImage";
import { features, nav, settings } from "@/content/site";
import NewsletterForm from "./NewsletterForm";
import { BrandIcon } from "./ui/SocialIcons";

const h = "font-display text-lg text-gold-soft";

export default function Footer() {
  return (
    <footer data-chrome className="on-night relative overflow-hidden bg-night pb-28 pt-28 text-ivory md:pb-12">
      {/* the three rivers settle into the footer */}
      <svg className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden>
        <path d="M0,30 C300,70 520,0 760,40 S1200,80 1440,24" fill="none" stroke="#3e94b8" strokeWidth="2" opacity=".7" />
        <path d="M0,46 C260,10 560,80 820,44 S1180,10 1440,48" fill="none" stroke="#8ca43e" strokeWidth="2" opacity=".7" />
        <path d="M0,60 C340,40 600,30 880,58 S1260,70 1440,36" fill="none" stroke="#e6bc2e" strokeWidth="2" opacity=".8" />
      </svg>

      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 md:grid-cols-12 md:gap-x-8 md:px-8">
        {features.newsletter && (
          <div className="grid gap-8 rounded-[2rem] bg-white/[0.05] p-6 ring-1 ring-ivory/10 md:col-span-12 md:grid-cols-2 md:items-center md:p-10">
            <div>
              <h2 className="font-display t-2">Stay in the Loop</h2>
              <p className="mt-2 max-w-md text-ivory/70">News from the ashram and dates for upcoming celebrations.</p>
            </div>
            <NewsletterForm />
          </div>
        )}
        <div className="md:col-span-12 xl:col-span-4">
          <div className="flex items-center gap-5">
            <Image src="/img/seal-white.png" alt="" width={112} height={112} className="h-24 w-24 md:h-28 md:w-28" />
            <p className="font-display text-2xl font-bold leading-tight md:text-3xl">
              Badrinaath Ashram
              <span className="mt-1 block max-w-[16ch] font-sans text-base font-medium leading-snug tracking-normal text-ivory/70">{settings.tagline}</span>
            </p>
          </div>
        </div>
        <div className="md:col-span-4 xl:col-span-3">
          <h2 className={h}>Darshan of Bhagwan Shiva</h2>
          <p className="mt-1 text-ivory/80">{settings.darshan}</p>
          <a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="link-underline mt-2 inline-block">
            {settings.address}
          </a>
        </div>
        <div className="md:col-span-4 xl:col-span-3">
          <h2 className={h}>Contact</h2>
          <a href={settings.localPhoneHref} className="link-underline">{settings.localPhone}</a>
          <br />
          <a href={settings.phoneHref} className="link-underline">{settings.phone}</a>
          <br />
          <a href={`mailto:${settings.email}`} className="link-underline break-all">{settings.email}</a>
          <div className="mt-4 flex gap-2.5">
            {([["whatsapp", settings.whatsapp, "WhatsApp"], ["instagram", settings.social.instagram, "Instagram"]] as const).map(([name, href, label]) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`${settings.name} on ${label}`} title={label} className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.07] ring-1 ring-ivory/15 transition-all hover:-translate-y-0.5 hover:bg-gold hover:text-ink">
                <BrandIcon name={name} />
              </a>
            ))}
          </div>
        </div>
        <div className="md:col-span-4 xl:col-span-2">
          <h2 className={h}>Our family in Canada</h2>
          <a href={settings.brampton.url} target="_blank" rel="noreferrer" className="link-underline mt-1 inline-block">
            {settings.brampton.name}
          </a>
        </div>
        <nav aria-label="Footer" className="md:col-span-12">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-ivory/75">
            {[...nav, { label: "Get Involved", href: "/get-involved" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-gold">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* kept clear of the floating back-to-top and helpdesk buttons on the right */}
        <div className="-mt-4 flex flex-col items-center gap-2 border-t border-ivory/15 px-16 pt-6 text-center text-sm text-ivory/55 md:col-span-12 md:-mt-6 md:flex-row md:justify-between md:pl-0 md:pr-20 md:text-left">
          <p>
            © {2026} {settings.fullName}
            <span aria-hidden> · </span>
            <Link href="/privacy" className="underline-offset-4 transition-colors hover:text-ivory hover:underline">Privacy</Link>
            <span aria-hidden> · </span>
            <Link href="/admin" prefetch={false} className="underline-offset-4 transition-colors hover:text-ivory hover:underline">Staff sign in</Link>
          </p>
          <a href={settings.developer.linkedin} target="_blank" rel="noreferrer" className="group inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 transition-colors hover:text-ivory">
            Thoughtfully designed and developed by <span className="font-semibold text-ivory">{settings.developer.name}</span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/[0.07] ring-1 ring-ivory/15 transition-colors group-hover:bg-gold group-hover:text-ink">
              <BrandIcon name="linkedin" className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
