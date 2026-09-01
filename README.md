# Pest Control Unit — Website

A premium, fast, fully static website for **Pest Control Unit** (Melbourne pest control).
29 pages, no frameworks, no build dependencies beyond Node — it will run on any host
(Netlify, Vercel, cPanel, GoDaddy, Cloudflare Pages, plain shared hosting).

---

## Quick start

```bash
node build.mjs
```

That regenerates every `.html` page, `sitemap.xml` and `robots.txt` from the content in `src/`.
To preview locally:

```bash
python -m http.server 8123
```

Then open <http://localhost:8123>.

---

## What's in the box

**Pages (29)**

| Group | Pages |
|---|---|
| Core | Home, About Us, Pest Control Services (hub), Contact Us, Get a Free Quote |
| Services (14) | General, Residential, Commercial, Ant, Cockroach, Spider, Rat & Mice, Flea, Bed Bug, Wasp, Bee, Termite Inspection & Treatment, Possum, End-of-Lease |
| Support | Service Areas (with live suburb search), FAQs, Reviews, Blog + 4 articles |
| Legal | Privacy Policy, Terms & Conditions |

**Features**

- Multi-step **booking survey** at `quote.html` — 5 steps, progress bar, tile choices, inline validation, live summary, draft auto-save, success screen. Service pages deep-link into it pre-filled (`quote.html?pest=cockroach-control`).
- Sticky header with a services mega-menu, slide-out mobile menu, sticky call bar on mobile.
- Click-to-call and click-to-email everywhere, `0415 589 338` / `info@pestcontrolunit.au`.
- SEO: unique titles/descriptions per page, canonical tags, Open Graph, `PestControlService` + `Service` + `FAQPage` + `BlogPosting` schema, sitemap and robots.
- Accessibility: keyboard navigable, visible focus rings, ARIA labels, reduced-motion support.
- Fully responsive, 3 breakpoints, tested at 375px, 1200px and 1440px.

---

## Before you launch — the 6 things to do

### 1. Drop in the real logo
Save the client's logo as **`assets/img/logo.png`** (or `.svg` / `.webp`).
The build detects it automatically and swaps out the built-in placeholder lockup — no code change.
Recommended: transparent PNG or SVG, around 600×190px.

### 2. Turn on email notifications  ← the one thing still outstanding
Leads are **already being captured** in Supabase. The email notification needs one
API key, because sending email requires an email provider:

1. Sign up at **resend.com** (free, 3,000 emails/month).
2. Add the domain **pestcontrolunit.au** and add the DNS records Resend gives you
   (needed so email can be sent *to* and *from* your own domain).
3. Create an API key, then in the Supabase dashboard go to
   **Edge Functions → submit-lead → Secrets** and add:

   | Secret | Value |
   |---|---|
   | `RESEND_API_KEY` | `re_...` (your key) |
   | `NOTIFY_EMAIL` | `info@pestcontrolunit.au` |
   | `FROM_EMAIL` | `Pest Control Unit <noreply@pestcontrolunit.au>` |

Nothing to redeploy — the function picks the secrets up on the next submission.
Until the key is set, every enquiry is still saved to the database and the
`email_error` column records that no email was sent, so no lead is ever lost.

### 3. Replace the placeholder reviews
`src/data.mjs` → the `reviews` array. Paste **real Google reviews**, delete `sample: true`
from each, then delete the yellow notice block in `src/pages-more.mjs` (`reviewsPage`, the `callout warn` div).
Rebuild. Never invent reviews — Google penalises it.

### 4. Add photos (optional but worth it)
Drop JPGs into `assets/img/` with these exact names and they appear automatically.
Any that are missing simply show a branded panel instead — the site looks complete either way.

```
why-us.jpg   about.jpg   approach.jpg   melbourne.jpg
general-pest-control.jpg      residential-pest-control.jpg
commercial-pest-control.jpg   ant-control.jpg
cockroach-control.jpg         spider-control.jpg
rodent-control.jpg            flea-treatment.jpg
bed-bug-treatment.jpg         wasp-control.jpg
bee-removal.jpg               termite-inspection-treatment.jpg
possum-removal.jpg            end-of-lease-pest-control.jpg
og-image.jpg  (1200×630 — the social sharing preview)
```
Use real photos of the technician, van and jobs where possible — they outperform stock.

### 5. Confirm the business details
`src/data.mjs` → the `site` object: phone, email, hours, domain, and **ABN** (currently blank —
add it and it appears in the footer automatically). If the live domain is not
`https://www.pestcontrolunit.au`, change `domain` so canonicals and the sitemap are right.

### 6. Add pricing if the client wants it public
The site deliberately says "fixed price agreed before we start" rather than showing invented
figures. If they want real prices, add them to the service pages in `src/pages-core.mjs`
(the "Pricing" section of `serviceDetail`).

---

## Where the leads go

```
website form  →  Supabase edge function `submit-lead`  →  leads table
                                                       →  email to info@pestcontrolunit.au
```

**Supabase project:** `pest-control-unit` (region: Sydney)
- Dashboard: https://supabase.com/dashboard/project/dqsyirnbpoklefvdxsin
- Endpoint: `https://dqsyirnbpoklefvdxsin.supabase.co/functions/v1/submit-lead`
- Table: `public.leads` — every enquiry with name, phone, email, suburb, pest,
  urgency, property details, the page it came from, and whether the email went out.
- Function source lives in this repo at `supabase/functions/submit-lead/index.ts`.

**Security:** RLS is enabled on `leads` with no policies, so the public API cannot
read or write it — only the edge function (service role) can. The function itself is
protected by an origin allow-list, a honeypot field, field validation, a 12KB payload
cap and a rate limit of 6 submissions per client per 5 minutes.

**To view leads:** Supabase dashboard → Table Editor → `leads`.

**If the endpoint is ever unreachable**, the site falls back to opening the visitor's
email app pre-filled with their answers, so an enquiry is never silently lost.

---

## Editing content

Everything lives in **`src/data.mjs`** — services, copy, FAQs, suburbs, blog posts, booking
survey options. Change it there and run `node build.mjs`; the change flows to every page,
menu, footer and sitemap at once.

```
src/data.mjs        all copy and content
src/icons.mjs       inline SVG icon set (custom pest icons)
src/templates.mjs   header, footer, SEO/schema, logo, shared components
src/pages-core.mjs  home, about, services hub, service page template
src/pages-more.mjs  booking survey, contact, areas, FAQs, reviews, blog, legal
build.mjs           writes the HTML files
assets/css/styles.css   design system (brand colours at the top)
assets/css/enhance.css  custom dropdowns, motion, icon content blocks
assets/js/main.js       nav, wizard, validation, suburb search
assets/js/enhance.js    custom dropdowns, scroll stagger, counters
assets/js/config.js     form endpoint — the only file the client edits
```

**Dropdowns:** every `<select>` is upgraded to a custom listbox so the panel matches the
site instead of the browser's white native one. Add `data-custom` to any new select (plus
`data-dark` if it sits on a dark background). The real `<select>` stays in the DOM and is
what submits, so the form still works if JavaScript fails.

**Adding a new service page:** add one object to the `services` array in `src/data.mjs` and
rebuild. The page, nav entry, mega-menu item, footer link, sitemap entry and schema are all
generated for you.

**Adding a blog post:** add one object to the `posts` array and rebuild.

---

## Deploying

**Currently deployed to Vercel** (project `pest-control-unit-melbourne`) from this
repository's `master` branch. Build command `node build.mjs dist`, output directory `dist`.

**Recommended next step — connect GitHub to Vercel** so every push deploys itself:
Vercel → Settings → Login Connections → connect GitHub, then *Add New → Project →
Import* `bilalfazal46/pest-control-unit-website`. That also gives you a clean
production URL and removes the login gate on preview links
(Settings → Deployment Protection → Vercel Authentication → Disabled).

**Netlify / Cloudflare Pages** — connect the repo, build command `node build.mjs dist`,
publish directory `dist`.

**cPanel / shared hosting** — upload everything except `src/`, `build.mjs`, `.claude/` and
`README.md` to `public_html`. Those files are only needed to regenerate the site.

**After going live**
- Set up Google Business Profile (biggest single lever for local pest control leads).
- Submit `sitemap.xml` in Google Search Console.
- Add Google Analytics / Ads tags — the code already fires `generate_lead` and
  `click_to_call` events to `gtag` if it is present.
- Force HTTPS and add a `www` → apex redirect (or the reverse) so you have one canonical host.

---

## Brand

| | |
|---|---|
| Primary blue | `#0F6FD1` (from the logo) |
| Charcoal | `#303336` (from the logo) |
| Action green | `#12A05E` (call buttons) |
| Headings | Plus Jakarta Sans 700/800 |
| Body | Inter 400/500 |

All colours are CSS variables at the top of `assets/css/styles.css` — change them in one
place and the whole site follows.
