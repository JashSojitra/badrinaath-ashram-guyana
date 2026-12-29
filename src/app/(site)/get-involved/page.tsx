import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RiverThread from "@/components/RiverThread";
import SectionHead from "@/components/ui/SectionHead";
import { wrapCls } from "@/lib/ui";
import { settings } from "@/content/site";

export const metadata: Metadata = { title: "Get Involved", alternates: { canonical: "/get-involved" }, description: "Support Badrinaath Ashram, a free school for pandits in Guyana: give, help out, or bring your mandir to Hanuman Jayanti." };

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero title="Support the Ashram" lede="Students pay nothing for classes, meals or a place to stay. Your support keeps it that way." image="/img/p/group-flags.webp" position="50% 40%">
        <a href="#donate" className="btn btn-gold">Give</a>
        <a href="#help" className="btn btn-ghost-light">Other ways to help</a>
      </PageHero>
      <RiverThread>
        <section aria-labelledby="donate" className="bg-ivory py-24 md:py-32">
          <div className={`${wrapCls} grid gap-10 md:grid-cols-12`}>
            <div className="md:col-span-6">
              <SectionHead id="donate" title="Give to the School" lede="To make a donation, message the ashram and they'll tell you the best way to give from where you are." />
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={settings.whatsapp} target="_blank" rel="noreferrer" className="btn btn-gold">Message on WhatsApp</a>
                <a href={`mailto:${settings.email}?subject=Donation`} className="btn btn-ink">Email the ashram</a>
              </div>
            </div>
            <div className="on-night rounded-[2rem] bg-night p-8 text-ivory md:col-span-5 md:col-start-8 md:p-10">
              <h3 className="font-display t-2">What the ashram covers</h3>
              <ul className="mt-5 space-y-3 text-ivory/80">
                <li>Teachers of ritual, Sanskrit and music, brought from India</li>
                <li>Rooms and vegetarian meals for students who live in</li>
                <li>Transportation for students in Essequibo</li>
                <li>Stipends for working students</li>
              </ul>
            </div>
          </div>
        </section>
        <section aria-labelledby="help" className="bg-sand py-24 md:py-32">
          <div className={wrapCls}>
            <SectionHead id="help" title="Other Ways to Help" />
            <ul className="mt-12 grid gap-10 md:grid-cols-3">
              <li className="border-t-4 border-ganga pt-5">
                <h3 className="font-display t-2">Tell a student</h3>
                <p className="mt-2 text-ink/75">Know someone who would make a good pandit, or who loves to sing? Send them the application.</p>
                <Link href="/admissions" className="link-underline mt-4 inline-block font-semibold text-terra-deep">See admissions</Link>
              </li>
              <li className="border-t-4 border-gold pt-5">
                <h3 className="font-display t-2">Bring your mandir</h3>
                <p className="mt-2 text-ink/75">Enter a group in the Hanuman Jayanti Chalisa competition.</p>
                <Link href="/events" className="link-underline mt-4 inline-block font-semibold text-terra-deep">See events</Link>
              </li>
              <li className="border-t-4 border-leaf pt-5">
                <h3 className="font-display t-2">Lend a hand</h3>
                <p className="mt-2 text-ink/75">Offer your time or a skill. Message the ashram and say how you&apos;d like to help.</p>
                <a href={settings.whatsapp} target="_blank" rel="noreferrer" className="link-underline mt-4 inline-block font-semibold text-terra-deep">Message us</a>
              </li>
            </ul>
          </div>
        </section>
      </RiverThread>
    </>
  );
}
