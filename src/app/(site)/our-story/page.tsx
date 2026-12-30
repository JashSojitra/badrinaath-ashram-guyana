import { ASHRAM_ID, breadcrumb, image, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Link from "next/link";
import Image from "@/components/ui/SiteImage";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import { wrapCls } from "@/lib/ui";
import { archive, settings, SITE_URL } from "@/content/site";

export const metadata = pageMeta({
  title: "Our Story: Three Generations of Pandits",
  path: "/our-story",
  description: "From Pandit Dhanrajh Senior of Essequibo to his son Pandit Munesh and grandson Dr. Yudhishthir Dhanrajh: how Badrinaath Ashram became a free school for pandits in Guyana.",
  card: "our-story",
});

const p = "t-lede mt-5 max-w-[38rem] text-ink/80";

const id = (s: string) => `${SITE_URL}/our-story#${s}`;
const graph = [
  breadcrumb("Our Story", "/our-story"),
  { "@type": "Person", "@id": id("senior"), name: "Pandit Dhanrajh Senior", birthDate: "1934", deathDate: "2013", jobTitle: "Katha Vaachak and Jyotish Acharya", image: image("/img/p/dhanrajh-senior.webp"), children: { "@id": id("munesh") } },
  { "@type": "Person", "@id": id("munesh"), name: "Pandit Munesh Dhanrajh", jobTitle: "Founder of Badrinaath Ashram", image: image("/img/p/leaders-pandit-munesh-dhanrajh.webp"), parent: { "@id": id("senior") }, children: { "@id": id("yudhishthir") }, affiliation: [{ "@id": ASHRAM_ID }, { "@type": "HinduTemple", name: settings.brampton.name, url: settings.brampton.url }] },
  { "@type": "Person", "@id": id("yudhishthir"), name: "Dr. Yudhishthir Dhanrajh", jobTitle: "Katha vachak, jyotish acharya and spiritual leader", image: image("/img/p/leaders-dr-yudhishthir-dhanrajh.webp"), parent: { "@id": id("munesh") }, affiliation: { "@type": "HinduTemple", name: settings.brampton.name, url: settings.brampton.url } },
];

export default function OurStoryPage() {
  return (
    <>
      <JsonLd graph={graph} />
      <PageHero title="Our Story" lede="Three generations of panditai: Pandit Dhanrajh Senior, his son Pandit Munesh, who opened this free school, and his grandson Dr. Yudhishthir." image="/img/p/ashram-front.webp" imageAlt="The ashram seen from the road" position="20% 30%" />
      <section aria-labelledby="senior" className="bg-ivory py-24 md:py-32">
        <div className={`${wrapCls} grid gap-12 md:grid-cols-12 md:items-center`}>
          <div className="arch relative mx-auto aspect-[3/4] w-[min(78vw,400px)] overflow-hidden bg-night md:col-span-4 md:w-full">
            <Image src="/img/p/dhanrajh-senior.webp" alt="Pandit Dhanrajh Senior" fill sizes="(min-width: 768px) 32vw, 78vw" className="object-cover object-[62%_0%]" />
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <SectionHead id="senior" title="Pandit Dhanrajh Senior, 1934 to 2013" />
            <p className={p}>He learned the Puranas, Upanishads, Vedas, Jyotish and Sanskrit from his guru, the late Pandit Badrinaath Sharma, and became a respected Katha Vaachak and Jyotish Acharya.</p>
            <p className={p}>Aurora Satya Dharma Mandali in Essequibo was his home. From there he performed pujas and sanskars for thousands of devotees, and travelled to mandirs across Guyana, Trinidad, Barbados, America and Canada.</p>
            <p className={p}>He and his wife, Hardai Sharma, had nine children. Her father was a sarangi player who came from India. Their sons Pandit Mahesh, the late Pandit Ishwarlal and Pandit Munesh carried his purohit karma forward.</p>
          </div>
        </div>
        <div className={`${wrapCls} mt-16`}>
          <ul className="-mr-5 flex snap-x gap-3 overflow-x-auto pr-5 [scrollbar-width:none] md:mr-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:pr-0 [&::-webkit-scrollbar]:hidden">
            {archive.map((a) => (
              <li key={a.src} className="relative aspect-square w-[58vw] shrink-0 snap-start overflow-hidden rounded-[1rem] bg-sand md:w-auto">
                <Image src={a.src} alt={a.alt} fill sizes="(min-width: 768px) 18vw, 58vw" className="object-cover sepia-[.18]" />
              </li>
            ))}
          </ul>
        </div>
        <p className={`${wrapCls} mt-4 text-sm text-ink/65`}>From the family&apos;s photographs of Pandit Dhanrajh Senior and his Dharampatni, Hardai</p>
      </section>

      <section aria-labelledby="munesh" className="bg-sand py-24 md:py-32">
        <div className={`${wrapCls} grid gap-12 md:grid-cols-12 md:items-center`}>
          <div className="md:col-span-7">
            <SectionHead id="munesh" title="Pandit Munesh Dhanrajh" />
            <p className={p}>He grew up learning panditai from his father. At an early age he moved from Essequibo to Bartica to take charge of Bartica Triveni Mandir, named for the meeting of three rivers: the Cuyuni, the Mazaruni and the Essequibo.</p>
            <p className={p}>In 2023 he opened Brampton Triveni Mandir in Canada, where he is the Spiritual Leader.</p>
            <a href={settings.brampton.url} target="_blank" rel="noreferrer" className="btn btn-ink mt-8">Visit Brampton Triveni Mandir</a>
          </div>
          <div className="arch relative mx-auto aspect-[4/5] w-[min(78vw,400px)] overflow-hidden bg-night md:col-span-4 md:col-start-9 md:w-full">
            <Image src="/img/p/leaders-pandit-munesh-dhanrajh.webp" alt="Pandit Munesh Dhanrajh" fill sizes="(min-width: 768px) 32vw, 78vw" className="object-cover object-top" />
          </div>
        </div>
      </section>

      <section aria-labelledby="yudhishthir" className="bg-ivory py-24 md:py-32">
        <div className={`${wrapCls} grid gap-12 md:grid-cols-12 md:items-center`}>
          <div className="arch relative mx-auto aspect-[4/5] w-[min(78vw,400px)] overflow-hidden bg-night md:col-span-4 md:w-full">
            <Image src="/img/p/leaders-dr-yudhishthir-dhanrajh.webp" alt="Dr. Yudhishthir Dhanrajh speaking from the Vyas peeth, with a harmonium" fill sizes="(min-width: 768px) 32vw, 78vw" className="object-cover object-top" />
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <SectionHead id="yudhishthir" title="Dr. Yudhishthir Dhanrajh" />
            <p className={p}>Born and raised in Guyana, he carries the family&apos;s Purohit Parampara into its third generation as a katha vachak, jyotish acharya and spiritual leader. He is a Vyas like his grandfather, the late Pandit Dhanrajh Senior, and his father, Pandit Munesh Dhanrajh, who both trained him in Purohit Karma.</p>
            <p className={p}>After a university degree in Biomedical Science, he studied Sanskrit, Jyotish and Dharma Shastra in Kashi, and the Shrimad Bhagwat Mahapuran in Vrindavan. He now serves at Brampton Triveni Mandir in Canada, where his kathas bring together Hindi, English, Sanskrit, bhajans and kirtan.</p>
            <p className={p}>In February 2025 he was the officiating Vyas of the Maha Shivapuran Yajna for the inauguration of the 50 ft murti of Bhagwan Shiva at the ashram, which took place on Magh Purnima.</p>
            <a href={settings.brampton.url} target="_blank" rel="noreferrer" className="btn btn-ink mt-8">Visit Brampton Triveni Mandir</a>
          </div>
        </div>
      </section>

      <section aria-labelledby="ashram" className="bg-sand py-24 md:py-32">
        <div className={wrapCls}>
          <SectionHead id="ashram" title="How the Ashram Began" />
          <ol className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {[
              ["2009", "A school for music and dance", "Pandit Munesh opens a free school where the ashram stands today. Students come from all over the Essequibo Coast to learn singing, harmonium, dholak and kathak."],
              ["2022", "A school for pandits", "Guyana has too few trained pandits, and families are letting go of their rites. He opens Badrinaath Ashram to train new ones, free of cost, with teachers brought from India."],
              ["Today", "A new generation", "More than 15 young pandits are certified in Purohit Karma and Sangeet, and over 30 more students have learned music."],
            ].map(([y, t, d]) => (
              <li key={y} className="border-t-4 border-gold pt-5">
                <span className="font-display text-5xl font-black leading-none tracking-[-0.04em] text-terra-deep">{y}</span>
                <h3 className="font-display t-3 mt-4">{t}</h3>
                <p className="mt-2 text-ink/75">{d}</p>
              </li>
            ))}
          </ol>
          <div className="relative mt-16 aspect-[16/9] overflow-hidden rounded-[2rem]">
            <Image src="/img/p/group-flags.webp" alt="Students, teachers and families under the ashram's flags" fill sizes="92vw" className="object-cover object-[50%_45%]" />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/murti" className="btn btn-gold">The story of the murti</Link>
            <Link href="/learn" className="btn bg-ivory hover:bg-gold-soft">What students learn</Link>
          </div>
        </div>
      </section>
    </>
  );
}
