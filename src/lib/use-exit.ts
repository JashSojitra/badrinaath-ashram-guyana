import { useEffect, useState } from "react";

/** Keeps something on screen for `ms` after it closes, so its closing animation can play. */
export function useExit(open: boolean, ms: number) {
  const [shown, setShown] = useState(open);
  if (open && !shown) setShown(true);
  useEffect(() => {
    if (open || !shown) return;
    const t = setTimeout(() => setShown(false), ms);
    return () => clearTimeout(t);
  }, [open, shown, ms]);
  return { shown, closing: shown && !open };
}
