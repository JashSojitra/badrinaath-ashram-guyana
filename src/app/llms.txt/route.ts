import { cacheLife, cacheTag } from "next/cache";
import { getWhatsOn } from "@/lib/content";
import { murtiFaqs, press, SITE_URL as SITE, visitFaqs } from "@/content/site";
import { mandirKnowledge } from "@/lib/helpdesk-knowledge";


/**
 * /llms.txt: a plain-text summary for AI search tools (ChatGPT, Perplexity, Google's AI
 * answers), so they describe the ashram correctly. Built only from public site content and
 * the live flyers; the staff-only AI knowledge base is never included.
 */
async function body() {
  "use cache";
  cacheTag("whats-on");
  cacheLife("hours");
  const live = await getWhatsOn();
  const pages = [
    ["The 50 ft Shiva murti and how it was built", "/murti"],
    ["Curriculum, music classes and teachers", "/learn"],
    ["Admissions: how to apply, what is provided", "/admissions"],
    ["Events", "/events"],
    ["Our story", "/our-story"],
    ["Visit: darshan, directions, contact", "/visit"],
    ["Support the ashram", "/get-involved"],
    ["Gallery", "/gallery"],
  ];
  return [
    mandirKnowledge(live),
    "",
    "## Questions people ask",
    ...[...murtiFaqs, ...visitFaqs].map((f) => `- ${f.q} ${f.a}`),
    "",
    "## News coverage of the inauguration",
    ...press.map((n) => `- ${n.outlet}, ${n.date}: [${n.title}](${n.url})`),
    "",
    "## Pages",
    ...pages.map(([t, p]) => `- [${t}](${SITE}${p})`),
  ].join("\n");
}

export async function GET() {
  return new Response(await body(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
