// The ashram helpdesk: scripted answers (no AI) built from the same content as the site, so it never
// drifts from what the pages say. English only. Anything it doesn't cover goes to the ashram.

import { curriculum, provided, settings, teachers } from "@/content/site";
import * as bundled from "@/content/whatsOn";
import type { WhatsOnItem } from "@/content/whatsOn";

// The scripted answers read the same events and classes staff edit in /admin.
let classes: WhatsOnItem[] = bundled.classes;
let events: WhatsOnItem[] = bundled.events;
export function setLiveContent(live?: { events: WhatsOnItem[]; classes: WhatsOnItem[] }) {
  if (!live) return;
  classes = live.classes;
  events = live.events;
}

export type Link = { label: string; href: string };
export type Reply = { text: string; links?: Link[] };

/** Hindi words or Guyanese Creole spellings typed in English letters. These go to the AI, which reads them better than the script. */
export function looksTransliterated(text: string) {
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  const hits = words.filter((w) => /^(hai|hain|kab|kya|kaise|kitne|baje|kahan|kaha|mujhe|hum|aap|karna|chahiye|hoga|nahi|nahin|ji|samay|kripya|batao|wha|wah|weh|deh|dem|dis|dat|yuh|meh|abee|awee|gat|gaffa|cyan|nah|fuh|suh)$/.test(w)).length;
  return words.length > 0 && hits >= 2 && hits / words.length >= 0.3;
}

export const UI = {
  title: "Ask the Ashram",
  hello: "Namaste 🙏 How can I help you today?\n\nPick a topic below or type your question.",
  teaser: "Namaste! Have a question?",
  teaserSub: "Ask me about darshan, classes, admissions and more.",
  teaserCta: "Ask me",
  placeholder: "Type your question",
  send: "Send",
  note: "Automatic answers from the ashram's information. For anything else, message the ashram.",
  noteAi: "AI answers from the ashram's information. They can make mistakes, so confirm anything important with the ashram.",
  open: "Ask the Ashram",
  close: "Close",
};

const wa: Link = { label: "WhatsApp the ashram", href: settings.whatsapp };
const mail: Link = { label: "Email the ashram", href: `mailto:${settings.email}?subject=Question` };
const form: Link = { label: "Application form", href: settings.applicationForm };

export const fallback = (): Reply => ({
  text: `I don't have the answer to that. Please email ${settings.email} or WhatsApp ${settings.phone}, and the ashram will help you.`,
  links: [wa, mail],
});

type Intent = { id: string; chip?: string; keys: string[]; weight?: number; answer: () => Reply };

const INTENTS: Intent[] = [
  { id: "greet", keys: ["hi", "hello", "hey", "namaste", "namaskar", "sita ram", "jai shri", "good morning", "good evening"], answer: () => ({ text: UI.hello }) },
  { id: "thanks", keys: ["thank", "thanks", "dhanyavad", "shukriya"], answer: () => ({ text: "You're welcome. Om Namah Shivaya!" }) },
  {
    id: "darshan",
    chip: "Darshan Times",
    keys: ["darshan", "open", "close", "closing", "closed", "timing", "timings", "hours", "time", "times", "night", "today"],
    answer: () => ({ text: "Darshan of Bhagwan Shiva is open every day, all day and all night. You don't need to book.", links: [{ label: "Plan your visit", href: "/visit" }] }),
  },
  {
    id: "address",
    chip: "Directions",
    keys: ["where", "address", "location", "directions", "direction", "map", "located", "find", "reach", "get there"],
    weight: 1.2,
    answer: () => ({ text: `The ashram is at ${settings.address}.`, links: [{ label: "Open in Google Maps", href: settings.mapsUrl }] }),
  },
  {
    id: "murti",
    chip: "The Shiva Murti",
    keys: ["murti", "statue", "shiva", "shiv", "mahadev", "50 ft", "50ft", "tall", "height", "feet", "built", "inauguration"],
    weight: 1.5,
    answer: () => ({
      text: "Badrinaath Mahadev is a 50 ft murti of Bhagwan Shiva. Pandit Munesh Dhanrajh was inspired by the murti in Haridwar in 2017. It was made in India, arrived in 2023, was raised by local contractors and was inaugurated in February 2025.",
      links: [{ label: "The journey, in photos", href: "/murti" }],
    }),
  },
  {
    id: "apply",
    chip: "How to Apply",
    keys: ["apply", "application", "admission", "admissions", "join", "enroll", "enrol", "register", "registration", "sign up", "student", "form", "requirements"],
    weight: 1.5,
    answer: () => ({
      text: `Applications are open all year. Fill out the online form, send your documents to ${settings.email} or to ${settings.admissions.name} on WhatsApp (${settings.admissions.phone}), and the ashram contacts selected students for an interview.`,
      links: [form, { label: "About admissions", href: "/admissions" }],
    }),
  },
  {
    id: "cost",
    keys: ["cost", "price", "fee", "fees", "free", "pay", "money", "tuition", "stipend", "stipends", "how much"],
    weight: 2,
    answer: () => ({ text: `Everything is free for students.\n${provided.map((p) => `• ${p.name}: ${p.line}`).join("\n")}`, links: [{ label: "About admissions", href: "/admissions" }] }),
  },
  {
    id: "stay",
    keys: ["live", "stay", "accommodation", "room", "rooms", "hostel", "food", "meals", "meal", "transport", "transportation", "bus"],
    weight: 1.6,
    answer: () => ({ text: provided.map((p) => `• ${p.name}: ${p.line}`).join("\n"), links: [{ label: "About admissions", href: "/admissions" }] }),
  },
  {
    id: "classes",
    chip: "What You Learn",
    keys: ["class", "classes", "course", "courses", "learn", "teach", "curriculum", "study", "pandit", "pandits", "certificate", "certification", "sanskrit", "hindi", "karma", "kand", "purohit", "puja", "sanskar"],
    answer: () => ({
      text:
        (classes.length ? `Classes running now:\n${classes.map((c) => `• ${c.title}${c.when ? `: ${c.when}` : ""}`).join("\n")}\n\n` : "") +
        `The Purohit Karma certification covers:\n${curriculum.map((c) => `• ${c.name}`).join("\n")}`,
      links: [{ label: "See the curriculum", href: "/learn" }, form],
    }),
  },
  {
    id: "music",
    keys: ["music", "sangeet", "singing", "sing", "harmonium", "dholak", "keyboard", "bhajan", "bhajans", "vocal", "vocals", "kathak", "dance"],
    weight: 2,
    answer: () => ({ text: "Singing, harmonium and dholak are taught to student pandits and to anyone in the community who is interested. Classes are free. Message the ashram for current times.", links: [wa, { label: "Music classes", href: "/learn#music" }] }),
  },
  { id: "teachers", keys: ["teacher", "teachers", "guruji", "staff", "tushar", "sarvar", "instructor"], weight: 2, answer: () => ({ text: teachers.map((t) => `• ${t.name}, ${t.role}: ${t.bio}`).join("\n"), links: [{ label: "Meet the teachers", href: "/learn#teachers" }] }) },
  {
    id: "events",
    chip: "Events",
    keys: ["event", "events", "upcoming", "festival", "festivals", "celebration", "coming up", "next", "yajna", "phagwah", "diwali", "shivratri"],
    answer: () => ({
      text: events.length ? `Coming up at the ashram:\n${events.map((e) => `• ${e.title}${e.when ? `: ${e.when}` : ""}`).join("\n")}` : "No dates are posted right now. New events are shared on the ashram's Instagram.",
      links: [{ label: "Events", href: "/events" }, { label: "Instagram", href: settings.social.instagram }],
    }),
  },
  {
    id: "hanuman",
    keys: ["hanuman", "jayanti", "chalisa", "competition"],
    weight: 3,
    answer: () => ({ text: "At Hanuman Jayanti, mandirs present the Hanuman Chalisa at the ashram, with 8 to 10 minutes each and at least 10 members present. The last one was on April 5, 2026. Message the ashram to ask about the next one.", links: [wa, { label: "About the event", href: "/events" }] }),
  },
  { id: "donate", chip: "Support the Ashram", keys: ["donate", "donation", "donations", "give", "sponsor", "daan", "support", "volunteer", "help out"], weight: 2, answer: () => ({ text: "Thank you for thinking of the ashram. Message or email, and they'll tell you the best way to give or help.", links: [wa, mail, { label: "Ways to help", href: "/get-involved" }] }) },
  { id: "history", keys: ["history", "story", "founder", "founded", "munesh", "dhanrajh", "who started", "began"], weight: 1.8, answer: () => ({ text: "Pandit Munesh Dhanrajh opened a free music and dance school here in 2009, and officially opened Badrinaath Ashram in 2022 to train pandits. It was named at the request of his father, Pandit Dhanrajh Senior.", links: [{ label: "Our story", href: "/our-story" }] }) },
  { id: "brampton", keys: ["brampton", "canada", "triveni", "bartica"], weight: 2, answer: () => ({ text: "Brampton Triveni Mandir in Canada was opened in 2023 by Pandit Munesh Dhanrajh, who also founded this ashram.", links: [{ label: settings.brampton.name, href: settings.brampton.url }] }) },
  { id: "contact", chip: "Contact", keys: ["contact", "phone", "call", "email", "number", "whatsapp", "office", "talk to", "gauri", "beena"], answer: () => ({ text: `WhatsApp or call Gauri Dhanrajh at ${settings.phone}, call ${settings.localPhone} in Guyana, or email ${settings.email}. For admissions, WhatsApp ${settings.admissions.name} at ${settings.admissions.phone}.`, links: [wa, mail] }) },
];

export const chips = INTENTS.filter((i) => i.chip).map((i) => ({ id: i.id, label: i.chip! }));

/** Lowercased text, with words split out so "hi" doesn't match inside "this". */
function normalise(text: string) {
  const lower = text.toLowerCase().replace(/[’']/g, "'");
  return { lower, words: new Set(lower.match(/[a-z']+/g) ?? []) };
}

function hits(keys: string[], { lower, words }: ReturnType<typeof normalise>) {
  let n = 0;
  for (const k of keys) {
    if (/^[a-z']+$/.test(k)) {
      if (words.has(k) || (k.length > 5 && lower.includes(k))) n++;
    } else if (lower.includes(k)) n++;
  }
  return n;
}

function bestIntent(text: string) {
  const n = normalise(text);
  let best: { intent: Intent; score: number } | null = null;
  let topics = 0;
  const scores: number[] = [];
  for (const intent of INTENTS) {
    const h = hits(intent.keys, n);
    if (!h) continue;
    const small = intent.id === "greet" || intent.id === "thanks";
    if (!small) topics++;
    // greetings and thanks only win when nothing more useful matched
    const score = h * (small ? 0.5 : 1) * (intent.weight ?? 1);
    scores.push(score);
    if (!best || score > best.score) best = { intent, score };
  }
  const runnerUp = scores.sort((a, b) => b - a)[1] ?? 0;
  return { best, topics, runnerUp, words: text.trim().split(/\s+/).length };
}

/** Answer a typed question. */
export function answer(text: string): Reply {
  const { best } = bestIntent(text);
  return best ? best.intent.answer() : fallback();
}

/** A scripted answer when the question clearly matches one topic, so the AI is saved for questions the script can't answer well. */
export function confidentAnswer(text: string): Reply | null {
  const { best, topics, runnerUp, words } = bestIntent(text);
  if (!best) return null;
  const id = best.intent.id;
  // dates of upcoming events change, so those questions go to the AI, which reads the current list
  if (["events", "hanuman"].includes(id) && /\b(when|next|date|upcoming|this (week|month))\b/i.test(text)) return null;
  if ((id === "greet" || id === "thanks") && topics === 0 && words <= 6) return best.intent.answer();
  if (words <= 8 && (topics === 1 || best.score >= runnerUp * 1.5)) return best.intent.answer();
  return null;
}

/** Answer a topic button. */
export const answerTopic = (id: string): Reply => INTENTS.find((i) => i.id === id)?.answer() ?? fallback();
export const helloReply = (): Reply => ({ text: UI.hello });

/** Contact buttons to attach to an AI answer that points people to the ashram. */
export const officeLinks = (text: string): Link[] => (text.includes("573-6574") || text.includes(settings.email) ? [wa, mail] : []);
