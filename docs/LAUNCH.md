# Launch checklist

The Google side lives in the Brampton Triveni Mandir Google account, in its own project. The ashram has its own database and keys, never shared with the Brampton site.
Paste each key into Vercel → the project → Settings → Environment Variables, then redeploy.

## 1. Before the domain moves

| Account | What to do | Goes into Vercel as |
| --- | --- | --- |
| Neon (Vercel → Storage) | Create a free database, connect it to the project | `DATABASE_URL`, added for you |
| Vercel Blob (Vercel → Storage) | Create a public store for saved gallery albums | `BLOB_READ_WRITE_TOKEN`, added for you |
| Google Cloud | OAuth client for staff sign-in, see ADMIN.md | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |
| None | A random 32+ character secret | `BETTER_AUTH_SECRET` |
| None | The live address | `BETTER_AUTH_URL` |
| None | Who runs the dashboard | `SUPER_ADMIN_EMAILS` |
| Anthropic Console and Upstash | Optional, for typed helpdesk questions, see HELPDESK.md | `ANTHROPIC_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` |
| Meta developer app | Optional, pulls Instagram albums into the gallery | `IG_TOKEN` |

The public site works without any of these. They switch on the dashboard, the helpdesk's typed answers and the Instagram gallery.

## 2. Moving badrinaath.com

1. The domain is at GoDaddy, in the same account as the Brampton one. It has no email records (checked Dec 30, 2026).
2. Add `badrinaath.com` and `www.badrinaath.com` to the Vercel project.
3. Copy any email records (MX, SPF, DKIM) before changing anything.
4. Point the domain at Vercel using the records Vercel shows. If you use Cloudflare, keep both records "DNS only".
5. Set `BETTER_AUTH_URL` to the live address and redeploy.
6. Turn off auto-renew on the Wix plan once the new site has been live for a few days.

The site treats `https://www.badrinaath.com` as its main address (`SITE_URL` in `src/content/site.ts`), the same as today, so make `www` the primary domain in Vercel.

### Getting found on Google, on launch day

1. Google Search Console: add `badrinaath.com` as a Domain property, verify it, and submit `https://www.badrinaath.com/sitemap.xml`.
2. Bing Webmaster Tools: import the site from Search Console. Bing's index also feeds some AI assistants.
3. Google Business Profile for the ashram (free): correct pin, photos, open 24 hours, website link. This matters most for "near me" and Maps.
4. Put the website link in the ashram's Instagram bio. The Brampton site should link here too.
5. Search for "Shiva murti Guyana" after two weeks and check the listing.

The site is hidden from Google on its vercel.app address on purpose. That lifts by itself on the real domain.

## 3. Old addresses

All 14 addresses in the old site's sitemap still work. Redirects are in `next.config.ts`.

| Old | New |
| --- | --- |
| `/about` | `/our-story` |
| `/staff` | `/learn#teachers` |
| `/academics`, `/book-online`, `/service-page/...` | `/learn` |
| `/contact` | `/visit` |
| `/50ft-badrinaath-mahadev` | `/murti` |
| `/event-list`, `/event-details/...` | `/events` |
| `/admissions`, `/gallery` | unchanged |

## 4. To confirm with the ashram

- Mrs. Beena Persaud's number: the old site shows 657-1278, written here as +592 657 1278.
- Which email is right: the old site shows badrinaathashram@gmail.com, but its links open info@trivenimandir.ca. This site uses the Gmail address.
- How donations are given in Guyana. For now the page asks people to message the ashram.
- Date of the next Hanuman Jayanti competition.
- Daily aarti times, if they are fixed.
- When the idea for the murti began: the timeline says 2017 (from the old site), but news stories quote Pandit Munesh saying 2012.
- The exact map pin. Google Maps has no listing for the ashram (checked Dec 29, 2026), so directions go to the middle of Spring Garden village. Creating a free Google Business Profile fixes this for every visitor; then update `mapsUrl` and `mapEmbed` in `src/content/site.ts`.
- The Guyana number +592 627 7612, taken from the 2026 Hanuman Jayanti flyer and the Brampton site.
