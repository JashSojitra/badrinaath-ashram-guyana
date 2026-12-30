import localFont from "next/font/local";

// Served from our own site. Next preloads them and sizes the stand-in font to match, so headings don't jump as they load.
// All three are under the SIL Open Font License.
export const marcellus = localFont({ src: "./marcellus-latin-400-normal.woff2", weight: "400", variable: "--f-marcellus", display: "swap", adjustFontFallback: "Times New Roman" });
export const cinzel = localFont({ src: "./cinzel-latin-800-normal.woff2", weight: "800", variable: "--f-cinzel", display: "swap", adjustFontFallback: "Times New Roman" });
export const mukta = localFont({
  src: [
    { path: "./mukta-latin-400-normal.woff2", weight: "400" },
    { path: "./mukta-latin-500-normal.woff2", weight: "500" },
    { path: "./mukta-latin-600-normal.woff2", weight: "600" },
    { path: "./mukta-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--f-mukta",
  display: "swap",
  adjustFontFallback: "Arial",
});
