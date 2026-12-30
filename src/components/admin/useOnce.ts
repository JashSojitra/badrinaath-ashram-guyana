"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import type { Result } from "@/app/admin/actions";

/**
 * Runs `fn` once for each new form result. Next keeps visited admin pages alive in the background,
 * so a plain effect would fire again (another "Saved" toast and a jump back) when the page is reopened.
 */
export function useOnResult<T>(state: T | null, fn: (s: T) => void) {
  const seen = useRef<T | null>(null);
  useEffect(() => {
    if (!state || seen.current === state) return;
    seen.current = state;
    fn(state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);
}

/**
 * Saves a form without clearing it. If the connection drops, everything typed stays on screen
 * and the person can press Save again.
 */
export function useSave<R extends Result = Result>(fn: (prev: R | null, f: FormData) => Promise<R>) {
  const [state, action, pending] = useActionState<R | null, FormData>(async (prev, f) => {
    try {
      return await fn(prev, f);
    } catch {
      return { ok: false, message: NO_CONNECTION } as R;
    }
  }, null);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    startTransition(() => action(f));
  };
  return [state, submit, pending] as const;
}

export const NO_CONNECTION = "Couldn't reach the website. Nothing you typed is lost: check the connection and try again.";

/** For one-tap changes: the same friendly message when the connection drops. */
export const reach = (p: Promise<Result>): Promise<Result> => p.catch(() => ({ ok: false, message: NO_CONNECTION }));
