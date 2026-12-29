import type { Metadata } from "next";
import { wrapCls } from "@/lib/ui";
import { features, settings } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  alternates: { canonical: "/privacy" },
  description: "What information the Badrinaath Ashram website collects and how it is used.",
};

const sections: { h: string; p: React.ReactNode }[] = [
  {
    h: "Visiting the website",
    p: <>You can browse the whole site without signing in or giving us anything. We count page visits with Vercel Web Analytics, which uses no cookies and does not identify you.</>,
  },
  ...(features.helpdesk ? [{
    h: "The helpdesk",
    p: <>Questions typed into the helpdesk are sent to Anthropic to write an answer. We don&apos;t save your questions, and please don&apos;t type personal details into it.</>,
  }] : []),
  {
    h: "Staff sign in",
    p: <>Ashram volunteers sign in to the admin dashboard with Google. We store their name, email address and profile photo so we know who made each change. Visitors never need to sign in.</>,
  },
  {
    h: "Forms and bookings",
    p: <>Student applications and event sign-ups go through Google Forms. The ashram uses those details only to handle your application or sign-up.</>,
  },
  {
    h: "Questions",
    p: <>Contact the ashram at <a className="link-underline font-semibold" href={`mailto:${settings.email}`}>{settings.email}</a> or <a className="link-underline font-semibold" href={settings.phoneHref}>{settings.phone}</a>. We never sell or share your information.</>,
  },
];

export default function PrivacyPage() {
  return (
    <section className={`${wrapCls} py-32 md:py-40`}>
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl text-ink md:text-5xl">Privacy</h1>
        <p className="mt-4 text-ink/70">Last updated December 29, 2026</p>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-2xl text-ink">{s.h}</h2>
              <p className="mt-2 leading-relaxed text-ink/80">{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
