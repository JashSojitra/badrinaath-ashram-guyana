"use client";

import { useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { deleteItem, move, setVisible, type Result } from "@/app/admin/actions";
import { useToast } from "@/components/ui/Toast";
import type { ItemRow } from "@/lib/content";
import { Icon } from "./icons";
import { btnSmall } from "./ui";
import { reach } from "./useOnce";

const menuBtn = "flex min-h-11 w-full items-center rounded-lg px-3 text-left font-semibold hover:bg-sand disabled:opacity-40";

export default function ItemList({ items, today, canDelete, empty }: { items: ItemRow[]; today: string; canDelete: boolean; empty: React.ReactNode }) {
  const [pending, start] = useTransition();
  const toast = useToast();
  const run = (fn: () => Promise<Result>) =>
    start(async () => {
      const r = await reach(fn());
      toast({ title: r.ok ? "Done" : "Didn't work", body: r.message, tone: r.ok ? "success" : "error" });
    });

  if (!items.length) return <>{empty}</>;

  const past = (it: ItemRow) => !!it.hide_after && it.hide_after < today;
  const row = (it: ItemRow) => {
    const i = items.indexOf(it);
    const status = past(it) ? { text: "Ended", cls: "bg-ink/10 text-ink/70" } : it.visible ? { text: "On the site", cls: "bg-leaf/20 text-[#4f6120]" } : { text: "Hidden", cls: "bg-terra/15 text-terra-deep" };
    return (
      <li key={it.id} className="rounded-2xl bg-white ring-1 ring-ink/10 sm:flex sm:items-center">
        <Link href={`/admin/items/${it.id}`} prefetch={false} className="flex min-w-0 flex-1 items-center gap-4 p-3">
          <span className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-night">
            <Image src={it.image_url} alt="" fill sizes="64px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${status.cls}`}>{status.text}</span>
            <span className="mt-1 line-clamp-2 font-display text-xl leading-tight">{it.title}</span>
            <span className="block truncate text-sm text-ink/65">{it.when_text || "No date or time"}</span>
          </span>
        </Link>
        <div className="flex items-center gap-2 border-t border-ink/10 p-2.5 sm:border-0 sm:pr-4">
          <Link href={`/admin/items/${it.id}`} prefetch={false} className={`${btnSmall} flex-1 bg-ink text-ivory hover:!bg-terra-deep sm:flex-none`} aria-label={`Edit ${it.title}`}>Edit</Link>
          <button type="button" className={`${btnSmall} flex-1 sm:flex-none`} disabled={pending} onClick={() => run(() => setVisible(it.id, !it.visible))} aria-label={`${it.visible ? "Hide" : "Show"} ${it.title}`}>
            {it.visible ? "Hide" : "Show"}
          </button>
          {(canDelete || (!it.starts_local && items.length > 1)) && (
            <details className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && (e.currentTarget.open = false)}>
              <summary className={`${btnSmall} cursor-pointer list-none [&::-webkit-details-marker]:hidden`} aria-label={`More for ${it.title}`}><Icon name="more" /></summary>
              <div className="absolute right-0 top-full z-20 mt-1 w-44 rounded-xl bg-white p-1 shadow-[0_18px_40px_-14px_rgba(74,5,20,.5)] ring-1 ring-ink/10">
                {/* dated events sort themselves, so only the others can be moved */}
                {!it.starts_local && items.length > 1 && (
                  <>
                    <button type="button" className={menuBtn} disabled={pending || i === 0} onClick={() => run(() => move(it.id, -1))}>Move up</button>
                    <button type="button" className={menuBtn} disabled={pending || i === items.length - 1} onClick={() => run(() => move(it.id, 1))}>Move down</button>
                  </>
                )}
                {canDelete && (
                  <button type="button" className={`${menuBtn} text-terra-deep`} disabled={pending} onClick={() => confirm(`Delete “${it.title}” for good? To take it down for now, use Hide instead.`) && run(() => deleteItem(it.id))}>
                    Delete
                  </button>
                )}
              </div>
            </details>
          )}
        </div>
      </li>
    );
  };
  const now = items.filter((it) => !past(it));
  const ended = items.filter(past);

  return (
    <div className={pending ? "opacity-70" : ""} aria-busy={pending}>
      {now.length > 0 && <ul className="grid gap-3">{now.map(row)}</ul>}
      {ended.length > 0 && (
        <details className="mt-4">
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-ink/70">Past ({ended.length})</summary>
          <ul className="mt-2 grid gap-3">{ended.map(row)}</ul>
        </details>
      )}
    </div>
  );
}
