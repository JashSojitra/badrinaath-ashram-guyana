"use client";

import { TZ } from "@/lib/tz";
import { useOnResult, useSave } from "./useOnce";
import { useEffect, useRef, useState } from "react";
import { parseWhen } from "@/lib/parse-when";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { saveItem } from "@/app/admin/actions";
import { useToast } from "@/components/ui/Toast";
import type { ItemRow, Kind } from "@/lib/content";
import { Icon } from "./icons";
import ImageField from "./ImageField";
import { BUTTONS, presetFor, TAGS } from "./presets";
import { btn, card, hint, input, label } from "./ui";

const KIND_LABEL: Record<Kind, string> = { event: "Event", notice: "Notice or announcement", class: "Class" };
const back = (k: Kind) => (k === "class" ? "/admin/classes" : "/admin/events");

type Draft = Partial<Record<"kind" | "title" | "when" | "detail" | "tag" | "image" | "w" | "h" | "action_label" | "action_href" | "starts_local" | "ends_local" | "hide_after" | "visible", string>>;

/** Offers back anything typed earlier but never saved (a dropped connection, a closed tab). */
export default function ItemForm({ item, kind }: { item?: ItemRow | null; kind: Kind }) {
  const key = `ashram-draft:${item?.id ?? kind}`;
  const [draft, setDraft] = useState<Draft | null>(null);
  const [used, setUsed] = useState<Draft | null>(null);
  useEffect(() => {
    try {
      setDraft(JSON.parse(localStorage.getItem(key) ?? "null"));
    } catch {}
  }, [key]);
  const d = used;
  const filled: Partial<ItemRow> | null = d
    ? {
        ...item, kind: d.kind as Kind, title: d.title, when_text: d.when, detail: d.detail, tag: d.tag, image_url: d.image, w: Number(d.w) || 0, h: Number(d.h) || 0,
        action_label: d.action_label ?? "", action_href: d.action_href ?? "", starts_local: d.starts_local || null, ends_local: d.ends_local || null, hide_after: d.hide_after || null, visible: d.visible === "on",
      }
    : (item ?? null);
  return (
    <>
      {draft && (
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl bg-gold/20 p-4 ring-1 ring-gold/60" role="status">
          <p className="min-w-0 flex-1 basis-56">
            <span className="block font-semibold">You have unsaved work here</span>
            <span className="block text-sm text-ink/70">{draft.title ? `“${draft.title}”, from earlier on this device.` : "From earlier on this device."}</span>
          </p>
          <button type="button" className={`${btn} btn-ink`} onClick={() => { setUsed(draft); setDraft(null); }}>Bring it back</button>
          <button type="button" className={`${btn} bg-white`} onClick={() => { setDraft(null); try { localStorage.removeItem(key); } catch {} }}>Discard</button>
        </div>
      )}
      <Fields key={used ? "draft" : "saved"} item={filled} isNew={!item} id={item?.id ?? ""} kind={kind} draftKey={key} onType={() => setDraft(null)} />
    </>
  );
}

function Fields({ item, isNew, id, kind: startKind, draftKey, onType }: { item: Partial<ItemRow> | null; isNew: boolean; id: string; kind: Kind; draftKey: string; onType: () => void }) {
  const [state, submit, pending] = useSave(saveItem);
  const form = useRef<HTMLFormElement>(null);
  const more = useRef<HTMLDetailsElement>(null);
  const timer = useRef(0);
  const keep = () => {
    onType();
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      try {
        if (form.current) localStorage.setItem(draftKey, JSON.stringify(Object.fromEntries(new FormData(form.current))));
      } catch {}
    }, 500);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const toast = useToast();
  const router = useRouter();
  const [kind, setKind] = useState<Kind>(item?.kind ?? startKind);
  const [title, setTitle] = useState(item?.title ?? "");
  const [when, setWhen] = useState(item?.when_text ?? "");
  const [tag, setTag] = useState(item?.tag ?? "");
  const [preset, setPreset] = useState(presetFor(item?.action_label ?? "", item?.action_href ?? ""));
  const [btnLabel, setBtnLabel] = useState(item?.action_label ?? "");
  const [btnHref, setBtnHref] = useState(item?.action_href ?? "");
  const [src, setSrc] = useState(item?.image_url ?? "");
  const today = new Date().toLocaleDateString("en-CA", { timeZone: TZ });
  const [startVal, setStartVal] = useState(item?.starts_local ?? "");
  const [endVal, setEndVal] = useState(item?.ends_local ?? "");
  // dates follow the When line until someone sets them by hand
  const [auto, setAuto] = useState(() => !item?.starts_local || parseWhen(item.when_text ?? "", today)?.start === item.starts_local);
  const parsed = kind === "class" ? null : parseWhen(when, today);
  const onWhen = (v: string) => {
    setWhen(v);
    if (!auto || kind === "class") return;
    const p = parseWhen(v, today);
    setStartVal(p?.start ?? "");
    setEndVal(p?.start ? p.end ?? "" : "");
  };

  useOnResult(state, (s) => {
    toast({ title: s.ok ? "Saved" : "Not saved", body: s.message, tone: s.ok ? "success" : "error" });
    if (!s.ok && /button|time|link/i.test(s.message) && more.current) more.current.open = true;
    if (s.ok) {
      window.clearTimeout(timer.current);
      try {
        localStorage.removeItem(draftKey);
      } catch {}
      router.refresh();
      router.push(back(kind));
    }
  });

  const pick = (id: string) => {
    setPreset(id);
    const b = BUTTONS.find((x) => x.id === id)!;
    if (id !== "custom") {
      setBtnLabel(b.label);
      setBtnHref(b.href);
    }
  };

  const extras = [preset !== "none" && btnLabel && `Button: ${btnLabel}`, tag && `Label: ${tag}`].filter(Boolean).join(" · ");
  return (
    <form ref={form} onSubmit={submit} onInput={keep} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <input type="hidden" name="id" value={id} />
      <div className="flex flex-col gap-4">
        <section className={card}>
          <ImageField title={kind === "event" ? "Flyer or photo" : "Photo"} initial={item?.image_url ? { url: item.image_url, w: item.w ?? 0, h: item.h ?? 0 } : undefined} onChange={(_, preview) => { setSrc(preview); keep(); }} />
        </section>

        <section className={`${card} grid gap-5`}>
          <div>
            <label htmlFor="title" className={label}>Title</label>
            <input id="title" name="title" required maxLength={160} value={title} onChange={(e) => setTitle(e.target.value)} className={input} placeholder={kind === "class" ? "Harmonium class" : kind === "notice" ? "Applications are open" : "Hanuman Jayanti"} />
          </div>
          <div>
            <label htmlFor="when" className={label}>When</label>
            <p className={hint}>Write it the way people say it, e.g. &quot;Sundays, 3 to 4:30 pm&quot; or &quot;Saturday, January 9&quot;.</p>
            <input id="when" name="when" maxLength={120} value={when} onChange={(e) => onWhen(e.target.value)} className={input} />
            {kind !== "class" && parsed && (
              <p className="mt-2 text-sm text-ink/70">
                {parsed.start
                  ? auto
                    ? <>Timer: <strong>{fmtLocal(parsed.start)}{parsed.end ? `, until ${fmtTime(parsed.end)}` : ""}</strong>. The flyer comes down by itself after that day.</>
                    : <>We read <strong>{fmtLocal(parsed.start)}</strong> here. <button type="button" className="underline" onClick={() => { setAuto(true); setStartVal(parsed.start!); setEndVal(parsed.end ?? ""); }}>Use it for the timer</button></>
                  : <>Found the date ({fmtDay(parsed.date)}). Add a time, like &quot;6 to 8 pm&quot;, to put it on the timer.</>}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="detail" className={label}>Details</label>
            <p className={hint}>One or two sentences. No prices.</p>
            <textarea id="detail" name="detail" maxLength={1200} rows={3} defaultValue={item?.detail ?? ""} className={input} />
          </div>
        </section>

        <section className={card}>
          <label className="flex items-start gap-3">
            <input type="checkbox" name="visible" defaultChecked={item?.visible ?? true} className="mt-1 h-5 w-5 accent-[var(--color-terra)]" />
            <span>
              <span className={label}>Show on the website</span>
              <span className={hint}>Untick to save it as a hidden draft.</span>
            </span>
          </label>
        </section>

        {/* everything here has a sensible default, so most posts never need it */}
        <details ref={more} className={`${card} group`}>
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">More options</span>
              <span className="block truncate text-sm text-ink/60">{extras || (kind === "class" ? "Button, label, end date" : "Button, label, exact times")}</span>
            </span>
            <Icon name="chevron" className="h-5 w-5 transition-transform group-open:rotate-90" />
          </summary>
          <div className="mt-5 grid gap-5">
          <div>
            <label htmlFor="preset" className={label}>Button</label>
            <select id="preset" value={preset} onChange={(e) => pick(e.target.value)} className={input}>
              {BUTTONS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>
          {preset !== "none" && (
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="action_label" className={label}>Button text</label>
                <input id="action_label" name="action_label" maxLength={60} value={btnLabel} onChange={(e) => setBtnLabel(e.target.value)} className={input} />
              </div>
              <div>
                <label htmlFor="action_href" className={label}>Link</label>
                <input id="action_href" name="action_href" maxLength={1000} value={btnHref} onChange={(e) => { setBtnHref(e.target.value); setPreset("custom"); }} className={input} placeholder="https://… or /events" />
              </div>
            </div>
          )}
          <div>
            <label htmlFor="tag" className={label}>Small label on the card</label>
            <input id="tag" name="tag" list="tag-list" maxLength={30} value={tag} onChange={(e) => setTag(e.target.value)} className={input} />
            <datalist id="tag-list">{TAGS.map((t) => <option key={t} value={t} />)}</datalist>
          </div>
        {kind !== "class" && (
          <>
            <div>
              <p className={label}>Exact date and time</p>
              <p className={hint}>
                Read from the When line. Change it here only if that reading is wrong.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="starts_local" className={label}>Starts</label>
                <input id="starts_local" name="starts_local" type="datetime-local" value={startVal} onChange={(e) => { setAuto(false); setStartVal(e.target.value); }} className={input} />
              </div>
              <div>
                <label htmlFor="ends_local" className={label}>Ends</label>
                <input id="ends_local" name="ends_local" type="datetime-local" value={endVal} onChange={(e) => { setAuto(false); setEndVal(e.target.value); }} className={input} />
                <p className={hint}>Leave empty and it counts as two hours.</p>
              </div>
            </div>
          </>
        )}
          <div>
            <label htmlFor="hide_after" className={label}>Take it down after</label>
            <p className={hint}>Events with a date do this by themselves.</p>
            <input id="hide_after" name="hide_after" type="date" defaultValue={item?.hide_after ?? ""} className={input} />
          </div>
          <div>
            <label htmlFor="kind" className={label}>Type</label>
            <select id="kind" name="kind" value={kind} onChange={(e) => setKind(e.target.value as Kind)} className={input}>
              {(Object.keys(KIND_LABEL) as Kind[]).map((k) => (
                <option key={k} value={k}>{KIND_LABEL[k]}{k === "class" ? " (Learn page and classes strip)" : " (events strip)"}</option>
              ))}
            </select>
          </div>
          </div>
        </details>

        {/* phones: Save stays in reach at the bottom of the screen */}
        <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 bg-ivory px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-1px_0_rgb(31_17_21/0.12)] lg:static lg:bg-transparent lg:p-0 lg:shadow-none">
          <button disabled={pending} className={`${btn} btn-gold flex-1 lg:flex-none`}>{pending ? "Saving…" : isNew ? "Add to the site" : "Save changes"}</button>
          <Link href={back(kind)} prefetch={false} className={`${btn} text-ink/70 hover:text-ink`}>Cancel</Link>
        </div>
      </div>

      <aside className="hidden lg:sticky lg:top-10 lg:block lg:self-start">
        <p className="text-sm font-semibold text-ink/60">How it will look</p>
        <Preview src={src} title={title} when={when} tag={tag} />
      </aside>
    </form>
  );
}

const fmtLocal = (v: string) =>
  new Date(`${v}:00Z`).toLocaleString("en-CA", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
const fmtTime = (v: string) => new Date(`${v}:00Z`).toLocaleTimeString("en-CA", { timeZone: "UTC", hour: "numeric", minute: "2-digit" });
const fmtDay = (v: string) => new Date(`${v}T00:00:00Z`).toLocaleDateString("en-CA", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" });

function Preview({ src, title, when, tag }: { src: string; title: string; when: string; tag: string }) {
  return (
    <div className="mt-2 overflow-hidden rounded-[1.4rem] bg-night text-ivory shadow-[0_20px_40px_-24px_rgba(74,5,20,.7)]">
      <div className="relative aspect-[4/5]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {src ? <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-contain" /> : <div className="grid h-full place-items-center text-ivory/40">No photo yet</div>}
        {tag && <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">{tag}</span>}
      </div>
      <div className="p-4">
        <p className="font-display text-xl leading-tight">{title || "Title"}</p>
        {when && <p className="mt-1 text-sm text-ivory/70">{when}</p>}
      </div>
    </div>
  );
}
