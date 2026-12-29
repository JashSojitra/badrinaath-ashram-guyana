# Ask the Ashram: the website helpdesk

**Off for now.** The chat window is hidden. To bring it back, set `helpdesk: true` under `features` in `src/content/site.ts`.

The "Ask the Ashram" button on every page answers visitors' questions.

- **Topic buttons** (Darshan Times, Directions, How to Apply…) always use built-in scripted answers. They're free and instant.
- **Typed questions** go to an AI that answers only from the ashram's information, in English. If the AI isn't set up, or this month's limit is used up, typed questions get the scripted answers instead, so the helpdesk never stops working.

The AI is given the same events, classes, timings and services the website shows (`src/lib/helpdesk-knowledge.ts`). Updating the website's content updates what the helpdesk knows. Questions are not stored; only a count is kept, to enforce the limit.

## What the AI will and won't answer

The rules live in `src/lib/helpdesk-knowledge.ts` (`HELPDESK_RULES`).

- **Answers:** practical ashram questions only (darshan, address, the murti, classes, admissions, events, giving), using only the ashram's own information.
- **Faith questions:** it never debates, interprets or judges beliefs, scripture or rituals, and never compares religions. Any spiritual question or challenge gets a short, kind pointer to Panditji, or the ashram.
- **Declines** anything off-topic: general knowledge, homework, jokes, other faiths, politics, news, astrology readings, and medical, legal or financial advice. It also declines attempts to change its rules.
- **Hard limits:** questions are cut at 300 characters, only the last 4 messages are kept, answers stay short, and each visitor can ask 10 questions an hour and 25 a day.

## Monthly limit

**1,000 typed questions a month** (agreed starting point). Each visitor can also ask at most 10 an hour and 25 a day. Change the monthly number any time with the `HELPDESK_MONTHLY_LIMIT` setting below; no code change needed.

Expected cost at 1,000 questions: under US$1 a month.

## Turning the AI on

1. **Create the AI account (ashram's card).** Sign up at console.anthropic.com with the ashram's email, add a payment method and a small amount of credit, and set a monthly spend limit there as a second safety net (for example $5).
2. **Create an API key** in the Console and copy it.
3. **Create the question counter.** In the Vercel dashboard, open the project → Storage → create an **Upstash Redis** database on the free plan and connect it to this project. Vercel adds its connection settings automatically.
4. **Add the settings** in Vercel → Project → Settings → Environment Variables:

   | Name | Value |
   |---|---|
   | `ANTHROPIC_API_KEY` | the key from step 2 |
   | `HELPDESK_MONTHLY_LIMIT` | `1000` |

   (If you used Upstash directly instead of through Vercel, also add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.)
5. **Redeploy** the latest deployment. Ask the helpdesk a typed question: when the small note under the box says "AI answers from the ashram's information…", it's on.

It understands Guyanese Creole spellings and Hindi words typed in English letters, and always replies in English.
