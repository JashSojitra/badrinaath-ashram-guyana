"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "@/components/ui/SiteImage";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import type { WhatsOnItem } from "@/content/whatsOn";
import { setLiveContent, answer, answerTopic, confidentAnswer, looksTransliterated, chips, helloReply, officeLinks, UI, type Reply } from "@/lib/helpdesk";

type Msg = { from: "me" | "desk"; reply: Reply; id: number };

const isInternal = (href: string) => href.startsWith("/");

/** Floating "Ask the Ashram" helpdesk: scripted answers first, AI for the rest when it is switched on. */
export default function Helpdesk({ live }: { live?: { events: WhatsOnItem[]; classes: WhatsOnItem[] } }) {
  setLiveContent(live);
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const [aiOn, setAiOn] = useState(false); // true once the server has answered with AI
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);
  const pathname = usePathname();
  const [overHero, setOverHero] = useState(true);
  // on the home page the hero has its own buttons in that corner, so wait until it's scrolled past
  useEffect(() => {
    const check = () => setOverHero(window.scrollY < window.innerHeight * 2.2);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  const hidden = pathname === "/" && overHero && !open;
  // A small bubble slides out of the corner once per visit to say the helpdesk is here.
  // It waits until the event popup is gone so the two never stack on a phone.
  const [teaser, setTeaser] = useState(false);
  const teased = useRef(false);
  useEffect(() => {
    if (hidden || open || teased.current) return;
    try {
      if (sessionStorage.getItem("helpdesk-teaser")) return;
    } catch {}
    let shown = 0;
    let hideId: ReturnType<typeof setTimeout> | undefined;
    const tick = setInterval(() => {
      shown += 1;
      if (shown < 6) return; // about six seconds on the page first
      if (document.getElementById("event-popup-title")) return; // event card still up
      clearInterval(tick);
      teased.current = true;
      try {
        sessionStorage.setItem("helpdesk-teaser", "1");
      } catch {}
      setTeaser(true);
      hideId = setTimeout(() => setTeaser(false), 12000);
    }, 1000);
    return () => {
      clearInterval(tick);
      if (hideId) clearTimeout(hideId);
    };
  }, [hidden, open]);
  useEffect(() => {
    if (open || hidden) setTeaser(false);
  }, [open, hidden]);

  // greet when opened for the first time
  useEffect(() => {
    if (open && msgs.length === 0) setMsgs([{ from: "desk", reply: helloReply(), id: nextId.current++ }]);
  }, [open, msgs.length]);

  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    const small = window.matchMedia("(max-width: 767px)").matches;
    if (small) lenis?.stop();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    if (!small) setTimeout(() => input.current?.focus(), 250);
    return () => {
      window.removeEventListener("keydown", esc);
      if (small) lenis?.start();
    };
  }, [open]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const push = (question: string | null, reply: Reply) => {
    if (question) setMsgs((m) => [...m, { from: "me", reply: { text: question }, id: nextId.current++ }]);
    setTyping(true);
    // a short pause so the answer reads as a reply rather than a flicker
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "desk", reply, id: nextId.current++ }]);
    }, 450);
  };

  /** Typed questions go to the AI when it's switched on; otherwise, or on any problem, the scripted answer. */
  const askServer = async (q: string) => {
    // clear, simple questions get the scripted answer straight away, with no AI call
    // Hindi words or Creole spellings: let the AI read them
    const quick = looksTransliterated(q) ? null : confidentAnswer(q);
    if (quick) return push(q, quick);
    setMsgs((m) => [...m, { from: "me", reply: { text: q }, id: nextId.current++ }]);
    setTyping(true);
    const history = msgs.slice(1).slice(-6).map((m) => ({ role: m.from === "me" ? "user" : "assistant", text: m.reply.text }));
    let reply: Reply = answer(q);
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 12000);
      const res = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q, history }), signal: ctrl.signal });
      clearTimeout(timer);
      const data = (await res.json()) as { mode: "ai" | "scripted"; text?: string };
      if (data.mode === "ai" && data.text) {
        reply = { text: data.text, links: officeLinks(data.text) };
        setAiOn(true);
      }
    } catch {
      // network trouble: the scripted answer stands
    }
    setTyping(false);
    setMsgs((m) => [...m, { from: "desk", reply, id: nextId.current++ }]);
  };

  const ask = (e: React.FormEvent) => {
    e.preventDefault();
    const q = text.trim();
    if (!q) return;
    setText("");
    void askServer(q);
  };

  const topic = (id: string, label: string) => push(label, answerTopic(id));

  return (
    <>
      <motion.button
        type="button"
        data-chrome
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="helpdesk"
        whileTap={{ scale: 0.94 }}
        initial={false}
        animate={hidden ? { opacity: 0, y: 16, pointerEvents: "none" } : { opacity: 1, y: 0, pointerEvents: "auto" }}
        className="group fixed bottom-24 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-ink text-ivory shadow-[0_12px_30px_-8px_rgba(12,36,51,.55)] transition-colors hover:bg-terra-deep md:bottom-8 md:right-8"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12zM8.5 10.5h7M8.5 14h4.5" />}
        </svg>
        <span className="sr-only">{open ? UI.close : UI.open}</span>
        {teaser && !open && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-gold/40 [animation-duration:1.8s]" />}
      </motion.button>

      <AnimatePresence>
        {teaser && !open && (
          <motion.div
            data-chrome
            initial={{ opacity: 0, x: 40, y: 10, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.9, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-[9.25rem] right-4 z-40 w-[min(17.5rem,calc(100vw-2rem))] origin-bottom-right md:bottom-[5.75rem] md:right-8"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="relative rounded-2xl rounded-br-md bg-ivory p-4 pr-9 text-ink shadow-[0_18px_44px_-14px_rgba(12,36,51,.5)] ring-1 ring-ink/10"
            >
              <button
                type="button"
                onClick={() => {
                  setTeaser(false);
                  setOpen(true);
                }}
                className="block text-left"
              >
                <span className="flex items-center gap-2 font-display text-lg font-extrabold leading-tight">
                  <motion.span
                    aria-hidden
                    animate={{ rotate: [0, -12, 10, -6, 0] }}
                    transition={{ duration: 1.4, delay: 0.5, repeat: 2, repeatDelay: 1.2 }}
                    className="inline-block origin-bottom"
                  >
                    🙏
                  </motion.span>
                  {UI.teaser}
                </span>
                <span className="mt-1 block text-sm leading-snug text-ink/70">{UI.teaserSub}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1.5 text-sm font-bold">
                  {UI.teaserCta}
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </button>
              <button
                type="button"
                onClick={() => setTeaser(false)}
                aria-label={UI.close}
                className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full text-ink/45 transition-colors hover:bg-sand hover:text-ink"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            id="helpdesk"
            role="dialog"
            aria-label={UI.title}
            data-chrome
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed inset-x-3 bottom-[9.6rem] z-50 flex max-h-[min(68svh,560px)] origin-bottom-right flex-col overflow-hidden rounded-[1.6rem] bg-ivory text-ink shadow-[0_30px_80px_-20px_rgba(12,36,51,.55)] ring-1 ring-ink/10 md:inset-x-auto md:bottom-24 md:right-8 md:w-[400px] md:max-h-[min(72vh,620px)]"
          >
            <header className="bg-night px-5 pb-3 pt-4 text-ivory">
              <div className="flex items-center gap-3">
                <Image src="/img/seal-white.png" alt="" width={44} height={44} className="h-11 w-11" />
                <p className="font-display text-lg font-extrabold leading-tight">{UI.title}</p>
              </div>
            </header>

            <div ref={list} className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
              {msgs.map((m) => (
                <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={m.from === "me" ? "flex justify-end" : "flex"}>
                  <div className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-base leading-relaxed ${m.from === "me" ? "rounded-br-md bg-ink text-ivory" : "rounded-bl-md bg-sand"}`}>
                    <p className="whitespace-pre-line">{m.reply.text}</p>
                    {m.reply.links && (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {m.reply.links.map((k) =>
                          isInternal(k.href) ? (
                            <Link key={k.href} href={k.href} onClick={() => setOpen(false)} className="rounded-full bg-ivory px-3 py-1.5 text-xs font-bold ring-1 ring-ink/10 transition-colors hover:bg-gold">
                              {k.label}
                            </Link>
                          ) : (
                            <a key={k.href} href={k.href} target={k.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="rounded-full bg-ivory px-3 py-1.5 text-xs font-bold ring-1 ring-ink/10 transition-colors hover:bg-gold">
                              {k.label}
                            </a>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex" aria-hidden>
                  <div className="flex gap-1 rounded-2xl rounded-bl-md bg-sand px-4 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-ink/50" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* topics */}
            <div className="flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
              {chips.map((c) => (
                <button key={c.id} type="button" onClick={() => topic(c.id, c.label)} className="shrink-0 rounded-full bg-sand px-3 py-1.5 text-xs font-bold transition-colors hover:bg-gold active:scale-95">
                  {c.label}
                </button>
              ))}
            </div>

            <form onSubmit={ask} className="flex items-center gap-2 border-t border-ink/10 px-3 py-3">
              <input
                ref={input}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={UI.placeholder}
                aria-label={UI.placeholder}
                maxLength={300}
                className="min-w-0 flex-1 rounded-full bg-sand px-4 py-2.5 text-base outline-none ring-gold/60 placeholder:text-ink/45 focus:ring-2 md:text-base"
              />
              <button type="submit" aria-label={UI.send} disabled={!text.trim() || typing} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold text-ink transition-opacity disabled:opacity-40">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
            <p className="px-5 pb-3 text-sm leading-snug text-ink/50">{(aiOn ? UI.noteAi : UI.note)}</p>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
