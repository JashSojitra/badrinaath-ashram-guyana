// Events, notices and class flyers. This is the starting content: once the database is connected, the
// office edits these in /admin and the site reads them from there.
// The ashram's site lists no upcoming events right now, so the strips stay hidden until staff add one.

import { settings } from "./site";

export type WhatsOnItem = {
  id?: string;
  title: string;
  when?: string;
  detail?: string;
  tag?: string;
  image: string;
  w: number;
  h: number;
  action?: { label: string; href: string };
  /** When it happens (ISO, with Guyana's -04:00). Feeds the next-event timer. */
  startsAt?: string;
  endsAt?: string;
  /** Last day to show it (YYYY-MM-DD); it comes down on its own after this. */
  hideAfter?: string;
};

/** A class with no link of its own points to the application form. */
export const classForm = { label: "Apply online", href: settings.applicationForm };
export const withClassForm = (it: WhatsOnItem): WhatsOnItem => (it.action?.href ? it : { ...it, action: classForm });

export const events: WhatsOnItem[] = [];
export const announcements: WhatsOnItem[] = [];
export const classes: WhatsOnItem[] = [];

export type FeaturedPopup = {
  id?: string;
  /** "event": flyer, date and a Register button (usually a Google Form). "announcement": a message, no button. */
  kind: "event" | "announcement";
  title: string;
  when: string;
  detail: string;
  image: string;
  w: number;
  h: number;
  cta: { label: string; href: string };
  /** YYYY-MM-DD, Guyana time; empty means no limit */
  startsOn: string;
  endsOn: string;
  version?: string;
};

export const featuredPopup: FeaturedPopup | null = null as FeaturedPopup | null;
