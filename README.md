# Badrinaath Ashram website

The website of Badrinaath Ashram, Spring Garden, Essequibo Coast, Guyana. Built on the same system as the Brampton Triveni Mandir site.

Next.js (App Router), Tailwind v4, GSAP/ScrollTrigger, Motion, Lenis.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Pages

`/` · `/murti` · `/learn` · `/admissions` · `/events` · `/gallery` · `/our-story` · `/visit` · `/get-involved` · `/stories` · `/privacy` · `/admin`

## Where things live

| Path | What |
| --- | --- |
| `src/content/site.ts` | Contact details, links, curriculum, teachers, the murti's journey, admissions steps, photo albums |
| `src/content/whatsOn.ts` | Starting events and classes (none yet). Once the database is connected they are edited at /admin |
| `src/content/images.ts` | Every photo slot staff can replace at /admin |
| `src/lib/tz.ts` | The one time zone constant, `America/Guyana` |
| `src/components/home/Opening.tsx` | The opening: the murti framed by the logo's ring of trishuls, a smaller mandir beside it, words on a crimson band below. One swipe flies through the mandir's trishul arch to the murti at night |
| `public/img/approach/` | Its layers: murti and mandir cut-outs, each by day and by night, and the night photo |
| `public/img/ring.svg`, `flames.svg` | The logo's trishul ring, traced, and the same ring unrolled into a border |
| `src/app/globals.css` | Colours sampled from the logo: crimson, saffron, sky blue, black. Headings are Marcellus, the name is Cinzel |
| `src/app/admin/`, `src/lib/schema.ts` | The staff dashboard. Tables create themselves on first use |
| `next.config.ts` | Redirects from the old site's addresses |

## Guides

- `docs/LAUNCH.md`: accounts, keys, domain move, things to confirm
- `docs/ADMIN.md`: the staff dashboard
- `docs/HELPDESK.md`: the helpdesk

House rules: English only, no prices or fees anywhere, real photos only.
