import Link from "next/link";
import Image from "@/components/ui/SiteImage";
import { features, nav, settings } from "@/content/site";
import NewsletterForm from "./NewsletterForm";
import { BrandIcon } from "./ui/SocialIcons";

const h = "font-display text-lg leading-tight text-gold-soft";

export default function Footer() {
  return (
    <footer data-chrome className="on-night relative overflow-hidden bg-night pb-28 pt-24 text-ivory md:pb-7 md:pt-28">
      <div className="flames flames-saffron absolute inset-x-0 top-6 opacity-90" aria-hidden />

      <div className="mx-auto grid max-w-[88rem] grid-cols-2 gap-x-5 gap-y-7 px-5 md:grid-cols-12 md:gap-x-8 md:px-8">
        {features.newsletter && (
          <div className="col-span-2 grid gap-8 rounded-[2rem] bg-white/[0.05] p-6 ring-1 ring-ivory/10 md:col-span-12 md:grid-cols-2 md:items-center md:p-10">
            <div>
              <h2 className="font-display t-2">Stay in the Loop</h2>
              <p className="mt-2 max-w-md text-ivory/70">News from the ashram and dates for upcoming celebrations.</p>
            </div>
            <NewsletterForm />
          </div>
        )}
        <div className="col-span-2 flex items-center gap-4 md:col-span-12 lg:col-span-5">
          <Image src="/img/seal-white.png" alt="" width={80} height={80} className="h-16 w-16 md:h-20 md:w-20" />
          <p className="font-logo text-xl leading-tight md:text-2xl">
            {settings.fullName}
            <span className="mt-1 block font-sans text-sm font-medium leading-snug tracking-normal text-ivory/70">{settings.tagline}</span>
          </p>
        </div>
        <div className="md:col-span-4 lg:col-span-3">
          <h2 className={h}>Darshan</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ivory/80">{settings.darshan}</p>
          <a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="link-underline mt-1 inline-block text-sm leading-relaxed">
            {settings.address}
          </a>
        </div>
        <div className="md:col-span-5 lg:col-span-3">
          <h2 className={h}>Contact</h2>
          <ul className="mt-1.5 text-sm leading-relaxed">
            <li><a href={settings.localPhoneHref} className="link-underline inline-block py-0.5">{settings.localPhone}</a></li>
            <li><a href={settings.phoneHref} className="link-underline inline-block py-0.5">{settings.phone}</a></li>
            <li><a href={`mailto:${settings.email}`} className="link-underline inline-block py-0.5 break-words">{settings.email.split("@")[0]}<wbr />@{settings.email.split("@")[1]}</a></li>
          </ul>
        </div>
        <div className="col-span-2 flex gap-2.5 md:col-span-3 md:justify-end lg:col-span-1">
          {([["whatsapp", settings.whatsapp, "WhatsApp"], ["instagram", settings.social.instagram, "Instagram"]] as const).map(([name, href, label]) => (
            <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={`${settings.name} on ${label}`} title={label} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/[0.07] ring-1 ring-ivory/15 transition-all hover:-translate-y-0.5 hover:bg-gold hover:text-ink">
              <BrandIcon name={name} />
            </a>
          ))}
        </div>

        <nav aria-label="Footer" className="col-span-2 border-t border-ivory/15 pt-5 md:col-span-12">
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ivory/75">
            {[...nav, { label: "Get Involved", href: "/get-involved" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-gold">{n.label}</Link>
              </li>
            ))}
            <li className="lg:ml-auto">
              <a href={settings.brampton.url} target="_blank" rel="noreferrer" className="transition-colors hover:text-gold">
                Our family in Canada: <span className="font-semibold text-ivory">{settings.brampton.name}</span>
              </a>
            </li>
          </ul>
        </nav>

        {/* kept clear of the floating back-to-top button on the right */}
        <div className="col-span-2 flex flex-col-reverse gap-4 md:col-span-12 md:flex-row md:items-center md:justify-between md:pr-20">
          <p className="text-sm text-ivory/60">
            © {2026} {settings.fullName}
            <span aria-hidden> · </span>
            <Link href="/privacy" className="underline-offset-4 transition-colors hover:text-ivory hover:underline">Privacy</Link>
            <span aria-hidden> · </span>
            <Link href="/admin" prefetch={false} className="underline-offset-4 transition-colors hover:text-ivory hover:underline">Staff sign in</Link>
          </p>
          <a href={settings.developer.linkedin} target="_blank" rel="noreferrer" className="group flex items-center gap-3 self-start rounded-full bg-white/[0.06] py-1.5 pl-1.5 pr-5 ring-1 ring-ivory/15 transition-colors hover:bg-white/[0.12] md:self-auto">
            {/* folded hands, namaste (hands-praying from Phosphor Icons, MIT licence) */}
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold text-ink">
              <svg viewBox="0 0 256 256" className="h-7 w-7 transition-transform duration-300 group-hover:-rotate-6" fill="currentColor" aria-hidden>
                <path d="M235.32,180l-36.24-36.25L162.62,23.46A21.76,21.76,0,0,0,128,12.93,21.76,21.76,0,0,0,93.38,23.46L56.92,143.76,20.68,180a16,16,0,0,0,0,22.62l32.69,32.69a16,16,0,0,0,22.63,0L124.28,187a40.68,40.68,0,0,0,3.72-4.29,40.68,40.68,0,0,0,3.72,4.29L180,235.32a16,16,0,0,0,22.63,0l32.69-32.69A16,16,0,0,0,235.32,180ZM64.68,224,32,191.32l12.69-12.69,32.69,32.69ZM120,158.75a23.85,23.85,0,0,1-7,17L88.68,200,56,167.32l13.65-13.66a8,8,0,0,0,2-3.34l37-122.22A5.78,5.78,0,0,1,120,29.78Zm23,17a23.85,23.85,0,0,1-7-17v-129a5.78,5.78,0,0,1,11.31-1.68l37,122.22a8,8,0,0,0,2,3.34l14.49,14.49-33.4,32ZM191.32,224l-12.56-12.57,33.39-32L224,191.32Z" />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block text-sm text-ivory/75">Designed and developed by</span>
              <span className="flex items-center gap-2 text-lg font-bold text-ivory">
                {settings.developer.name}
                <BrandIcon name="linkedin" className="h-4 w-4 text-gold-soft transition-transform group-hover:-translate-y-0.5" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
