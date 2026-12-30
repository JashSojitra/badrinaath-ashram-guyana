const PATHS = {
  home: "M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z",
  events: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  classes: "M3 8l9-4 9 4-9 4zM7 10v5c0 1.5 2.5 3 5 3s5-1.5 5-3v-5",
  notice: "M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13",
  popup: "M4 5h16v11H8l-4 4zM8 9h8M8 12h5",
  access: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-3.3 3.6-6 8-6s8 2.7 8 6",
  activity: "M3 12h4l3-8 4 16 3-8h4",
  timers: "M12 21a8 8 0 100-16 8 8 0 000 16zM12 9v4l2.5 2.5M9 2h6",
  stories: "M5 4h14v16H5zM8.5 8h7M8.5 11.5h7M8.5 15h4",
  gallery: "M3 7h4v13H3zM9 4h12v16H9zM9 15l3.5-3.5 3 3 2-2L21 16",
  images: "M4 5h16v14H4zM4 15l4.5-4.5 4 4 2.5-2.5L20 17M15 9.5a1 1 0 100-.01",
  knowledge: "M5 4h10l4 4v12H5zM15 4v4h4M8.5 12h7M8.5 15.5h7",
  plus: "M12 5v14M5 12h14",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  chevron: "M9 6l6 6-6 6",
  close: "M6 6l12 12M18 6L6 18",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={name === "more" ? 3 : 1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}

/** The things staff add most. Used by the home page and by the + button on phones. */
export const ADD: { href: string; icon: IconName; title: string; text: string }[] = [
  { href: "/admin/items/new?kind=event", icon: "events", title: "Post an event", text: "A flyer with a date" },
  { href: "/admin/items/new?kind=notice", icon: "notice", title: "Put up a notice", text: "News or a reminder" },
  { href: "/admin/items/new?kind=class", icon: "classes", title: "Add a class", text: "Weekly classes" },
  { href: "/admin/stories/new", icon: "stories", title: "Write a story", text: "Photos from a past event" },
];
