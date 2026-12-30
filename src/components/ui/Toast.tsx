"use client";

import { createContext, useCallback, useContext, useState } from "react";

type Tone = "success" | "info" | "error";
type Toast = { id: number; title: string; body?: string; tone: Tone };

const Ctx = createContext<(t: Omit<Toast, "id" | "tone"> & { tone?: Tone }) => void>(() => {});

/** Call `toast({ title, body })` anywhere to confirm an action. Announced to screen readers too. */
export const useToast = () => useContext(Ctx);

function Icon({ tone }: { tone: Tone }) {
  if (tone === "error")
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
        <path d="M12 8v5M12 16.5v.01" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {/* the tick draws itself in */}
      <path d="M5 12.5l4.2 4.2L19 7" pathLength={1} className="a-draw" />
    </svg>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((t: Omit<Toast, "id" | "tone"> & { tone?: Tone }) => {
    const id = Date.now() + Math.random();
    setToasts((all) => [...all.slice(-2), { ...t, tone: t.tone ?? "success", id }]);
    setTimeout(() => setToasts((all) => all.filter((x) => x.id !== id)), 4200);
  }, []);

  return (
    <Ctx.Provider value={push}>
      {children}
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-24 z-[120] flex flex-col items-center gap-2 px-4 md:bottom-8 md:items-end md:pr-8">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="a-toast pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl bg-night px-4 py-3.5 text-ivory shadow-[0_18px_50px_rgba(74,5,20,.35)] ring-1 ring-ivory/10"
            >
              <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${t.tone === "error" ? "bg-terra text-ivory" : "bg-gold text-ink"}`}>
                <Icon tone={t.tone} />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{t.title}</span>
                {t.body && <span className="block text-sm text-ivory/70">{t.body}</span>}
              </span>
            </div>
          ))}
      </div>
    </Ctx.Provider>
  );
}
