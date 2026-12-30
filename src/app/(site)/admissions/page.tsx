import { breadcrumb, faqPage, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Image from "@/components/ui/SiteImage";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import Accordion from "@/components/ui/Accordion";
import { wrapCls } from "@/lib/ui";
import { admissionSteps, provided, settings } from "@/content/site";

export const metadata = pageMeta({
  title: "Admissions: Study to Become a Pandit for Free",
  path: "/admissions",
  description: "Apply to study at Badrinaath Ashram, Guyana. Classes, accommodation and vegetarian meals are free, and applications are open all year.",
  card: "admissions",
});

const link = "link-underline font-semibold text-ink";
const faqs = [
  { q: "When can I apply?", a: "Any time. The ashram accepts students on an ongoing basis." },
  { q: "Do I have to live at the ashram?", a: "No. The form asks whether you want to live in, need transportation, or need neither." },
  { q: "What are the house rules?", a: "Students who live in follow the ashram's rules, treat everyone with respect and help with chores." },
  { q: "Do I need to know Hindi or Sanskrit first?", a: "The form asks about anything you already know, so the teachers can see where you are starting. Reading both languages is part of the program." },
  { q: "I can't fill out the form online. What should I do?", a: <>Email <a className={link} href={`mailto:${settings.email}`}>{settings.email}</a> or send Gauri Dhanrajh a message on <a className={link} href={settings.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>.</> },
];

// the last answer has links in it, so its plain wording is written out for search
const plain = faqs.map((f) => ({ q: f.q, a: typeof f.a === "string" ? f.a : `Email ${settings.email} or send a message on WhatsApp at ${settings.phone}.` }));

export default function AdmissionsPage() {
  return (
    <>
      <JsonLd graph={[breadcrumb("Admissions", "/admissions"), faqPage(plain, "/admissions")]} />
      <PageHero title="Study Here for Free" lede="Classes, a place to stay and vegetarian meals, all at no cost. Applications are open all year." image="/img/p/class-evening.webp">
        <a href={settings.applicationForm} target="_blank" rel="noreferrer" className="btn btn-gold">Fill out the application</a>
        <a href={settings.admissions.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost-light">WhatsApp admissions</a>
      </PageHero>
      <section aria-labelledby="steps" className="bg-ivory py-24 md:py-32">
        <div className={wrapCls}>
          <SectionHead id="steps" title="How to Apply" />
          <ol className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-4">
            {admissionSteps.map((s, i) => (
              <li key={s.name} className="border-t-4 border-gold pt-5">
                <span className="font-display text-5xl font-black leading-none text-terra-deep">{i + 1}</span>
                <h3 className="font-display t-3 mt-4">{s.name}</h3>
                <p className="mt-2 text-ink/75 [overflow-wrap:anywhere]">{s.line}</p>
              </li>
            ))}
          </ol>
          <a href={settings.applicationForm} target="_blank" rel="noreferrer" className="btn btn-gold mt-12">Start your application</a>
        </div>
      </section>
      <section aria-labelledby="provided" className="on-night bg-night text-ivory">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[60svh]">
            <Image src="/img/p/group-celebration.webp" alt="Students and teachers together after a celebration" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="px-5 py-20 md:p-16 lg:p-20">
            <SectionHead id="provided" light title="What the Ashram Provides" />
            <dl className="mt-10 space-y-6">
              {provided.map((p) => (
                <div key={p.name}>
                  <dt className="font-display t-3 text-gold">{p.name}</dt>
                  <dd className="mt-1 max-w-md text-ivory/80">{p.line}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section aria-labelledby="questions" className="bg-sand py-24 md:py-32">
        <div className={`${wrapCls} grid gap-12 md:grid-cols-12`}>
          <div className="md:col-span-5">
            <SectionHead id="questions" title="Before You Apply" />
            <div className="mt-8 rounded-[1.6rem] bg-ivory p-6">
              <h3 className="font-display t-3">{settings.admissions.name}</h3>
              <p className="mt-1 text-ink/75">Admissions coordinator</p>
              <a href={settings.admissions.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ink mt-5">WhatsApp {settings.admissions.phone}</a>
            </div>
          </div>
          <div className="md:col-span-7"><Accordion items={faqs} /></div>
        </div>
      </section>
    </>
  );
}
