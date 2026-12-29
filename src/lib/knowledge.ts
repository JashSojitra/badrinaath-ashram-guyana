import { TZ } from "@/lib/tz";
import "server-only";
import { hasDb, q } from "./db";
import { ensureSchema } from "./schema";
import { DATE_SQL, toItem, ashramToday, type ItemRow } from "./content";
import { admissionSteps, curriculum, journey, provided, settings, teachers } from "@/content/site";
import { cleanTimers, defaultTimers, DAYS, fmtClock, type TimerSettings } from "@/content/timers";
import { HANUMAN, HISTORY, mandirKnowledge } from "./helpdesk-knowledge";

// The AI knowledge base: short, plain facts the helpdesk assistant answers from.
// Most entries are written automatically from the site's own content and refresh whenever
// that content changes. Admins can edit any entry (it then stops auto-updating), switch entries
// off, or add their own questions and answers.

export const SECTIONS = [
  "About the ashram",
  "The murti",
  "Daily schedule",
  "Weekly programs",
  "Upcoming events",
  "Announcements",
  "Classes",
  "Admissions",
  "Stories",
  "Giving",
  "Questions and answers",
] as const;

export type AutoEntry = { key: string; section: string; title: string; body: string; expires: string | null };

export type KnowledgeRow = {
  id: string;
  section: string;
  title: string;
  body: string;
  auto_key: string | null;
  edited: boolean;
  enabled: boolean;
  expires_on: string | null;
  updated_at: string;
};

const join = (parts: (string | undefined | null)[]) => parts.filter(Boolean).join(". ").replace(/\.\./g, ".");
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

async function liveData() {
  const rows = await q<ItemRow>(
    `SELECT *, ${DATE_SQL} FROM whats_on
     WHERE visible AND (hide_after IS NULL OR hide_after >= $1::date)
     ORDER BY (starts_at IS NULL), starts_at, sort`,
    [ashramToday()],
  );
  const [t] = await q<{ value: string }>(`SELECT value FROM app_meta WHERE key = 'timers'`);
  let timers: TimerSettings = defaultTimers;
  try {
    if (t) timers = cleanTimers(JSON.parse(t.value));
  } catch {}
  return { rows, timers };
}

const fmtStart = (iso: Date | string) =>
  new Date(iso).toLocaleString("en-CA", { timeZone: TZ, weekday: "long", month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

/** Every entry the site can write by itself right now. */
export async function autoEntries(): Promise<AutoEntry[]> {
  const { rows, timers } = await liveData();
  const out: AutoEntry[] = [];
  const add = (key: string, section: string, title: string, body: string, expires: string | null = null) =>
    out.push({ key, section, title, body: body.trim(), expires });

  add("about:name", "About the ashram", settings.fullName, "A tuition-free school that trains pandits and musicians at Spring Garden on the Essequibo Coast of Guyana, and home of the 50 ft murti of Bhagwan Shiva.");
  add("about:address", "About the ashram", "Address", settings.address);
  add("about:contact", "About the ashram", "Phone, WhatsApp and email", `Call or WhatsApp Gauri Dhanrajh: ${settings.phone}. In Guyana: ${settings.localPhone}. Email: ${settings.email}. Admissions coordinator: ${settings.admissions.name}, WhatsApp ${settings.admissions.phone}.`);
  add("about:darshan", "About the ashram", "Darshan", `${settings.darshan}. No booking needed.`);
  add("about:instagram", "About the ashram", "Updates", `News and dates are shared on Instagram: ${settings.social.instagram}`);
  add("about:history", "About the ashram", "History", HISTORY);
  add("about:brampton", "About the ashram", "Brampton Triveni Mandir", `Opened in Canada in 2023 by Pandit Munesh Dhanrajh, who is its Spiritual Leader: ${settings.brampton.url}`);
  add("murti:journey", "The murti", "How the murti was built", journey.map((j) => `${j.year}: ${j.text}`).join(" "));
  for (const c of curriculum) add(`curriculum:${slug(c.name)}`, "Classes", c.name, `${c.line} Part of the Purohit Karma certification.`);
  add("classes:music", "Classes", "Music classes", "Singing, harmonium and dholak, free, for student pandits and for anyone in the community who is interested. Contact the ashram for current times.");
  for (const t of teachers) add(`teacher:${slug(t.name)}`, "Classes", t.name, `${t.role}. ${t.bio}`);
  add("admissions:steps", "Admissions", "How to apply", `Applications are open all year. ${admissionSteps.map((s, i) => `${i + 1}. ${s.name}: ${s.line}`).join(" ")} Form: ${settings.applicationForm}`);
  for (const p of provided) add(`admissions:${slug(p.name)}`, "Admissions", p.name, p.line);
  add("event:hanuman-jayanti", "Questions and answers", "Hanuman Jayanti Chalisa competition", HANUMAN);

  if (timers.aarti.length) add("schedule:aarti", "Daily schedule", "Daily aarti", `Aarti every day: ${timers.aarti.map((a) => `${a.label} at ${fmtClock(a.time)}`).join(", ")}.`);
  for (const w of timers.weekly.filter((w) => w.on)) {
    add(`weekly:${slug(w.title)}`, "Weekly programs", w.title, `Every ${DAYS[w.dow]}, ${fmtClock(w.start)} to ${fmtClock(w.end)}.`);
  }
  for (const s of timers.series) {
    const upcoming = s.dates.filter((d) => d >= ashramToday());
    if (!upcoming.length) continue;
    const nice = upcoming.map((d) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-CA", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" }));
    add(`series:${slug(s.title)}`, "Weekly programs", s.title, `${fmtClock(s.start)} to ${fmtClock(s.end)} on these dates: ${nice.join(", ")}.`, upcoming.at(-1)!);
  }

  for (const r of rows) {
    const it = toItem(r);
    const section = r.kind === "event" ? "Upcoming events" : r.kind === "notice" ? "Announcements" : "Classes";
    const when = it.startsAt ? `${fmtStart(it.startsAt)}${it.when ? ` (${it.when})` : ""}` : it.when;
    const action = it.action ? `${it.action.label}: ${it.action.href.replace(/^mailto:/, "").replace(/^tel:/, "")}` : undefined;
    add(`item:${r.id}`, section, it.title, join([when, it.detail, action]), r.hide_after);
  }

  const stories = await q<{ slug: string; title: string; excerpt: string; event_date: string | null }>(
    `SELECT slug, title, excerpt, to_char(event_date, 'FMMonth FMDD, YYYY') AS event_date FROM stories WHERE published ORDER BY event_date DESC NULLS LAST LIMIT 40`,
  ).catch(() => []);
  for (const st of stories)
    add(`story:${st.slug}`, "Stories", `Story: ${st.title}`, join([st.event_date, st.excerpt, `Read more at /stories/${st.slug}`]));
  add("giving:donate", "Giving", "Donations", `Message or email the ashram and they will explain the best way to give: WhatsApp ${settings.phone} or ${settings.email}.`);
  return out;
}

/**
 * Brings the automatic entries in line with the site. Entries an admin edited are left alone.
 * Runs after every content change, so nobody has to remember to update the AI.
 */
export async function syncKnowledge() {
  await ensureSchema();
  const entries = await autoEntries();
  const order = (s: string) => SECTIONS.indexOf(s as (typeof SECTIONS)[number]);
  const data = entries.map((e, i) => ({
    section: e.section,
    title: e.title.slice(0, 160),
    body: e.body.slice(0, 4000),
    key: e.key,
    sort: order(e.section) * 1000 + i,
    expires: e.expires,
  }));
  // one round trip for the lot
  await q(
    `INSERT INTO knowledge (section, title, body, auto_key, sort, expires_on)
     SELECT section, title, body, key, sort, expires::date FROM jsonb_to_recordset($1::jsonb)
       AS x(section text, title text, body text, key text, sort int, expires text)
     ON CONFLICT (auto_key) DO UPDATE SET section=EXCLUDED.section, title=EXCLUDED.title, body=EXCLUDED.body, sort=EXCLUDED.sort, expires_on=EXCLUDED.expires_on, updated_at=now()
     WHERE NOT knowledge.edited
       AND (knowledge.title, knowledge.body, knowledge.section, knowledge.sort, knowledge.expires_on)
           IS DISTINCT FROM (EXCLUDED.title, EXCLUDED.body, EXCLUDED.section, EXCLUDED.sort, EXCLUDED.expires_on)`,
    [JSON.stringify(data)],
  );
  // automatic entries whose source is gone (event deleted, program switched off) go too, unless edited
  await q(`DELETE FROM knowledge WHERE auto_key IS NOT NULL AND NOT edited AND NOT (auto_key = ANY($1::text[]))`, [entries.map((e) => e.key)]);
  return entries.map((e) => e.key);
}

/** What the assistant reads: every switched-on entry, grouped by section. */
// Once per server start (so after every deploy), bring the automatic entries up to date with the site's content.
let synced: Promise<unknown> | null = null;

export async function knowledgeText(): Promise<string> {
  if (!hasDb) return mandirKnowledge();
  try {
    await ensureSchema();
    synced ??= syncKnowledge().catch((e) => {
      synced = null;
      console.error("knowledge: sync failed", e);
    });
    await synced;
    let rows = await q<KnowledgeRow>(
      `SELECT * FROM knowledge WHERE enabled AND (expires_on IS NULL OR expires_on >= $1::date) ORDER BY sort, title`,
      [ashramToday()],
    );
    if (!rows.length) {
      await syncKnowledge();
      rows = await q<KnowledgeRow>(`SELECT * FROM knowledge WHERE enabled ORDER BY sort, title`);
    }
    if (!rows.length) return mandirKnowledge();
    const bySection = new Map<string, KnowledgeRow[]>();
    for (const r of rows) bySection.set(r.section, [...(bySection.get(r.section) ?? []), r]);
    const sections = [...bySection.keys()].sort((a, b) => rank(a) - rank(b));
    return sections
      .map((s) => [`## ${s}`, ...bySection.get(s)!.map((r) => `- ${r.title}: ${r.body}`)].join("\n"))
      .join("\n\n");
  } catch (e) {
    console.error("knowledge: using the built-in summary", e);
    return mandirKnowledge();
  }
}

const rank = (s: string) => {
  const i = SECTIONS.indexOf(s as (typeof SECTIONS)[number]);
  return i < 0 ? SECTIONS.length - 1 : i;
};
