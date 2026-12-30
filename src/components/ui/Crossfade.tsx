"use client";

import { useState } from "react";

/** Fades each new picture in on top of the last one, which stays put underneath so the background never flashes. */
export default function Crossfade({ id, ms = 900, children }: { id: string; ms?: number; children: React.ReactNode }) {
  const [layers, setLayers] = useState([{ id, node: children }]);
  const top = layers[layers.length - 1];
  if (top.id !== id) setLayers([top, { id, node: children }]);
  return layers.map((l, i) => (
    <div key={l.id} className={`absolute inset-0 ${i ? "a-fade" : ""}`} style={{ animationDuration: `${ms}ms` }} aria-hidden={l.id !== id || undefined}>
      {l.id === id ? children : l.node}
    </div>
  ));
}
