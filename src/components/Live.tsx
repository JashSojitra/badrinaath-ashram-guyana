import { getWhatsOn } from "@/lib/content";
import WhatsOn from "./WhatsOn";
import { NextEventCard, NextEventChip, type Special } from "./NextEvent";

// Server wrappers: read the flyers and classes the ashram manages in /admin, then hand them to the strips.
export async function WhatsOnLive(props: Omit<React.ComponentProps<typeof WhatsOn>, "data">) {
  const data = await getWhatsOn();
  return <WhatsOn {...props} data={data} />;
}

async function specials(): Promise<Special[]> {
  const { events, announcements } = await getWhatsOn();
  return [...events, ...announcements].filter((e) => e.startsAt).map((e) => ({ title: e.title, startsAt: e.startsAt!, endsAt: e.endsAt }));
}

export async function NextEventChipLive() {
  return <NextEventChip specials={await specials()} />;
}

export async function NextEventCardLive() {
  return <NextEventCard specials={await specials()} />;
}
