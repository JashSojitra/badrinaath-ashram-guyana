import { Suspense } from "react";
import Link from "next/link";
import Gate, { AdminLoading } from "@/components/admin/Gate";
import { counts, listItems, listPopups } from "@/lib/admin-data";
import { atLeast } from "@/lib/staff";
import { ashramToday } from "@/lib/content";
import { card, h1 } from "@/components/admin/ui";
import { ADD, Icon } from "@/components/admin/icons";
import { instagramStatus } from "@/lib/instagram";

export const metadata = { title: "Home" };

export default function Page() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Gate min="editor">
        {async (me) => {
          const [c, popups, ig, events, notices] = await Promise.all([counts(), listPopups(), instagramStatus(), listItems("event"), listItems("notice")]);
          const today = ashramToday();
          const live = popups.find((p) => p.active && (!p.ends_on || p.ends_on >= today));
          const shown = [...events, ...notices].filter((i) => i.visible && !(i.hide_after && i.hide_after < today));
          return (
            <>
              <h1 className={h1}>Namaste, {me.name.split(" ")[0]}</h1>
              <p className="mt-2 text-ink/70">Anything you save shows on the website straight away.</p>

              {me.role === "super_admin" && c.requests > 0 && (
                <Link href="/admin/access" prefetch={false} className="mt-5 flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-gold/25 px-5 py-3 ring-1 ring-gold/60">
                  <span className="font-semibold">
                    {c.requests} {c.requests === 1 ? "person is" : "people are"} waiting for access
                  </span>
                  <span className="font-semibold text-terra-deep underline underline-offset-4">Review</span>
                </Link>
              )}

              {ig.connected && !ig.needsRenewal && ig.reminderSoon && (
                <div className="mt-6 rounded-2xl bg-gold/20 p-5 ring-1 ring-gold/60">
                  <p className="font-semibold">Time to check the Instagram connection</p>
                  <p className="mt-1 text-sm text-ink/75">
                    The gallery reminder is due {ig.reminderDaysLeft <= 0 ? "now" : `in ${ig.reminderDaysLeft} days`}. Ask Jash to check it, then reset the timer on the <Link href="/admin/gallery" className="underline">Gallery</Link> page.
                  </p>
                </div>
              )}
              {ig.connected && ig.needsRenewal && (
                <div role="alert" className="mt-6 rounded-2xl bg-gold/20 p-5 ring-1 ring-gold/60">
                  <p className="font-semibold">The Instagram connection for the gallery needs renewing</p>
                  <p className="mt-1 text-sm text-ink/75">
                    {ig.lastError ? "Instagram stopped accepting the key." : `It runs out in ${ig.daysLeft} days.`} Ask Jash to generate a new Instagram key and paste it into Vercel as IG_TOKEN. The gallery keeps showing the last photos until then.
                  </p>
                </div>
              )}

              <h2 className="mt-8 font-semibold text-ink/70">What would you like to do?</h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {ADD.map((a) => (
                  <li key={a.href}>
                    <Link href={a.href} prefetch={false} className="flex min-h-20 items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-ink/10 transition-shadow hover:ring-2 hover:ring-gold">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold text-ink"><Icon name={a.icon} className="h-6 w-6" /></span>
                      <span>
                        <span className="block font-display text-xl leading-tight">{a.title}</span>
                        <span className="block text-sm text-ink/60">{a.text}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl">On the website now</h2>
                <Link href="/admin/events" className="flex min-h-11 items-center font-semibold text-terra-deep underline underline-offset-4">See all</Link>
              </div>
              <ul className={`${card} mt-2 divide-y divide-ink/10 !py-1`}>
                {shown.length === 0 && <li className="py-4 text-ink/70">No events or notices are up. Post one and it shows here.</li>}
                {shown.slice(0, 5).map((it) => (
                  <li key={it.id}>
                    <Link href={`/admin/items/${it.id}`} prefetch={false} className="flex min-h-16 items-center gap-3 py-2.5">
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold">{it.title}</span>
                        <span className="block truncate text-sm text-ink/60">{it.when_text || (it.kind === "notice" ? "Notice" : "No date yet")}</span>
                      </span>
                      <span className="text-sm font-semibold text-terra-deep">Edit</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/admin/classes" className="flex min-h-14 items-center justify-between gap-3 py-2.5">
                    <span className="font-semibold">{c.classes} {c.classes === 1 ? "class" : "classes"}</span>
                    <span className="text-sm font-semibold text-terra-deep">See classes</span>
                  </Link>
                </li>
                {atLeast(me.role, "admin") && (
                  <li>
                    <Link href="/admin/popup" prefetch={false} className="flex min-h-14 items-center justify-between gap-3 py-2.5">
                      <span className="min-w-0 truncate">
                        <span className="font-semibold">Popup: </span>
                        {live ? live.title : "none running"}
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-terra-deep">{live ? "Edit" : "Set one up"}</span>
                    </Link>
                  </li>
                )}
              </ul>
              {c.hidden > 0 && <p className="mt-3 text-sm text-ink/60">{c.hidden} hidden {c.hidden === 1 ? "draft" : "drafts"} waiting in your lists.</p>}
            </>
          );
        }}
      </Gate>
    </Suspense>
  );
}
