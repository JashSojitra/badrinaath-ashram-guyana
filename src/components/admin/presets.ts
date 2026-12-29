import { settings } from "@/content/site";

// Ready-made buttons, so nobody has to type a link by hand.
export const BUTTONS = [
  { id: "none", label: "", href: "", name: "No button" },
  { id: "call", label: `Call ${settings.phone}`, href: settings.phoneHref, name: "Call the ashram" },
  { id: "email", label: "Register by email", href: `mailto:${settings.email}?subject=Registration`, name: "Email the ashram" },
  { id: "whatsapp", label: "Message us on WhatsApp", href: settings.whatsapp, name: "WhatsApp" },
  { id: "apply", label: "Apply online", href: settings.applicationForm, name: "Application form" },
  { id: "custom", label: "", href: "", name: "Something else" },
];

export function presetFor(label: string, href: string) {
  if (!label && !href) return "none";
  return BUTTONS.find((b) => b.id !== "custom" && b.id !== "none" && b.href === href)?.id ?? "custom";
}

export const TAGS = ["Featured", "Festival", "Puja", "Katha", "Music", "Dance", "Language", "Children", "Wellness", "Notice", "Registration open", "Rescheduled"];
