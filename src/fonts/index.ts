import localFont from "next/font/local";

// Served from our own site. Next preloads them and sizes the stand-in font to match, so headings don't jump as they load.
// Cinzel holds only the letters of the ashram's name (see .font-logo). All three are under the SIL Open Font License.
export const marcellus = localFont({ src: "./marcellus-latin-400-normal.woff2", weight: "400", variable: "--f-marcellus", display: "swap", adjustFontFallback: "Times New Roman" });
export const cinzel = localFont({ src: "./cinzel-name.woff2", weight: "800", variable: "--f-cinzel", display: "swap", adjustFontFallback: "Times New Roman" });
export const mukta = localFont({
  src: [
    // two files for every weight, to keep the download small
    { path: "./mukta-latin-400-normal.woff2", weight: "400 500" },
    { path: "./mukta-latin-600-normal.woff2", weight: "600 800" },
  ],
  variable: "--f-mukta",
  display: "swap",
  adjustFontFallback: "Arial",
});
