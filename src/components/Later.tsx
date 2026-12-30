"use client";

import dynamic from "next/dynamic";

// Bigger pieces that most visits never use. Loaded from here, their code only downloads when they are actually shown.
export const HelpdeskLater = dynamic(() => import("./Helpdesk"), { ssr: false });
export const NewsletterLater = dynamic(() => import("./NewsletterForm"));
