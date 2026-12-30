"use client";

/** Pulls its child gently toward the mouse. Used on the main calls to action. */
export default function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  return (
    <span
      className="inline-flex transition-transform duration-300 ease-out"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * strength}px, ${(e.clientY - (r.top + r.height / 2)) * strength}px)`;
      }}
      onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
    >
      {children}
    </span>
  );
}
