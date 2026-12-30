"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { signOutAction } from "@/app/admin/actions";
import { ADD, Icon, type IconName } from "./icons";

export type NavItem = { href: string; label: string; icon: IconName; hint: string; main: boolean; badge?: number };
type Me = { name: string; email: string; image: string | null; roleLabel: string };

const Badge = ({ n }: { n?: number }) => (n ? <span className="rounded-full bg-terra px-2 py-0.5 text-xs font-bold text-ivory">{n}</span> : null);

function SignOut({ className }: { className: string }) {
  return (
    <form action={signOutAction} onSubmit={() => { try { localStorage.removeItem("mandir-staff"); } catch {} }} className="flex-1">
      <button className={className}>Sign out</button>
    </form>
  );
}

/** A panel that slides up from the bottom of a phone. */
function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-end bg-night/60 lg:hidden" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => (e.target as HTMLElement).closest("a") ? undefined : e.stopPropagation()} className="a-rise max-h-[88svh] w-full overflow-y-auto rounded-t-3xl bg-ivory p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between pb-2 pl-2">
          <h2 className="font-display text-2xl">{title}</h2>
          <button type="button" autoFocus onClick={onClose} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full bg-sand">
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

const SheetLink = ({ href, icon, title, text, badge }: { href: string; icon: IconName; title: string; text: string; badge?: number }) => (
  <Link href={href} prefetch={false} className="flex min-h-16 items-center gap-4 rounded-2xl px-2 py-2.5 active:bg-sand">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/25 text-terra-deep"><Icon name={icon} /></span>
    <span className="min-w-0 flex-1">
      <span className="block font-semibold leading-tight">{title}</span>
      <span className="block text-sm text-ink/60">{text}</span>
    </span>
    <Badge n={badge} />
    <Icon name="chevron" className="h-4 w-4 text-ink/40" />
  </Link>
);

export default function SideNav({ items, me }: { items: NavItem[]; me: Me }) {
  const path = usePathname();
  const [sheet, setSheet] = useState<"add" | "more" | null>(null);
  useEffect(() => setSheet(null), [path]);
  const active = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));
  const main = items.filter((i) => i.main);
  const rest = items.filter((i) => !i.main);
  // while writing something, the Save bar takes the place of the tabs
  const writing = /^\/admin\/(items|stories)\/./.test(path);
  const waiting = rest.reduce((n, i) => n + (i.badge ?? 0), 0);

  const side = (it: NavItem) => (
    <Link
      key={it.href}
      href={it.href}
      prefetch={it.main ? undefined : false}
      aria-current={active(it.href) ? "page" : undefined}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 font-semibold transition-colors ${active(it.href) ? "bg-gold text-ink" : "text-ivory/80 hover:bg-white/10 hover:text-ivory"}`}
    >
      <Icon name={it.icon} />
      <span className="flex-1">{it.label}</span>
      <Badge n={it.badge} />
    </Link>
  );
  const tabCls = (on: boolean) => `relative flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold ${on ? "text-terra-deep" : "text-ink/65"}`;
  const tab = (href: string, icon: IconName, name: string) => (
    <Link href={href} aria-current={active(href) ? "page" : undefined} className={tabCls(active(href))}>
      <Icon name={icon} className="h-6 w-6" />
      {name}
    </Link>
  );

  return (
    <>
      {/* phones: a slim bar on top, tabs in reach of the thumb below */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-night px-4 py-2 text-ivory lg:hidden">
        <Link href="/admin" className="flex min-h-11 items-center gap-2 font-display text-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/seal-white-s.webp" alt="" width={32} height={32} className="h-8 w-8" />
          Ashram admin
        </Link>
        <Link href="/" prefetch={false} className="flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">View site</Link>
      </div>
      {!writing && (
        <nav aria-label="Dashboard" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 bg-ivory px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-1px_0_rgb(31_17_21/0.12)] lg:hidden">
          {tab("/admin", "home", "Home")}
          {tab("/admin/events", "events", "Events")}
          <button type="button" onClick={() => setSheet("add")} aria-haspopup="dialog" className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-bold text-ink">
            <span className="grid h-8 w-12 place-items-center rounded-full bg-gold"><Icon name="plus" /></span>
            Add
          </button>
          {tab("/admin/classes", "classes", "Classes")}
          <button type="button" onClick={() => setSheet("more")} aria-haspopup="dialog" className={tabCls(items.some((i) => active(i.href) && !["/admin", "/admin/events", "/admin/classes"].includes(i.href)))}>
            <Icon name="more" className="h-6 w-6" />
            More
            {waiting > 0 && <span className="absolute right-[26%] top-2 h-2.5 w-2.5 rounded-full bg-terra"><span className="sr-only">{waiting} waiting</span></span>}
          </button>
        </nav>
      )}
      {sheet === "add" && (
        <Sheet title="Add something" onClose={() => setSheet(null)}>
          {ADD.map((a) => <SheetLink key={a.href} {...a} />)}
        </Sheet>
      )}
      {sheet === "more" && (
        <Sheet title="More" onClose={() => setSheet(null)}>
          {items.filter((i) => !["/admin", "/admin/events", "/admin/classes"].includes(i.href)).map((i) => (
            <SheetLink key={i.href} href={i.href} icon={i.icon} title={i.label} text={i.hint} badge={i.badge} />
          ))}
          <div className="mt-3 flex items-center gap-3 border-t border-ink/10 px-2 pt-4">
            <p className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{me.name}</span>
              <span className="block text-sm text-ink/60">{me.roleLabel}</span>
            </p>
            <div className="shrink-0"><SignOut className="min-h-11 rounded-full bg-sand px-5 text-sm font-semibold" /></div>
          </div>
        </Sheet>
      )}

      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col overflow-y-auto bg-night p-5 text-ivory lg:flex">
        <Link href="/admin" className="mb-6 flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/seal-white-s.webp" alt="" width={40} height={40} className="h-10 w-10" />
          <span className="font-display leading-tight">
            <span className="block text-sm text-ivory/70">Badrinaath Ashram</span>
            <span className="block text-lg">Admin</span>
          </span>
        </Link>
        <nav aria-label="Dashboard" className="flex flex-col gap-1">
          {main.map(side)}
          <p className="mb-1 mt-5 px-3 text-sm text-ivory/60">Website settings</p>
          {rest.map(side)}
        </nav>
        <div className="mt-auto border-t border-white/10 pt-4">
          <p className="truncate text-sm font-semibold">{me.name}</p>
          <p className="truncate text-sm text-ivory/60">{me.roleLabel}</p>
          <div className="mt-3 flex gap-2">
            <Link href="/" prefetch={false} className="flex-1 rounded-full bg-white/10 px-3 py-2 text-center text-sm font-semibold hover:bg-white/20">View site</Link>
            <SignOut className="w-full rounded-full bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20" />
          </div>
        </div>
      </aside>
    </>
  );
}
