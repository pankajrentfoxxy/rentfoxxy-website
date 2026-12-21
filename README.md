# Supply India — Laptop Rental & Sales Website

A premium, SEO-first B2B website for Supply India built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4**, **Framer Motion** and **Lucide** icons.
Every marketing page is statically generated. Only the lead API (`/api/leads`) runs on the server.

---

## 1. Quick start

```bash
npm install
cp .env.example .env.local     # then fill in values
echo "LEAD_STORE=file" >> .env.local   # store test leads in ./data/leads.ndjson
npm run dev                    # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (static pages + API route) |
| `npm start` | Run the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |

Requires Node.js 20.9 or later.

---

## 2. Before going live: checklist

The site **never invents company facts**. Anything not configured is simply not shown.

| What | Where | Effect while empty |
| --- | --- | --- |
| **Official logo** | Replace `public/brand/logo.svg` and `public/brand/logo-on-dark.svg`. Update `logo.width/height` in `src/config/site.ts` if the aspect ratio changes. Replace `src/app/icon.svg` with the favicon. | A placeholder fox logo is shown |
| **Brand colours** | `src/themes/rentfoxxy/rentfoxxyTheme.ts` (the Astryx theme). Rebuild with `npx astryx theme build src/themes/rentfoxxy/rentfoxxyTheme.ts`. | Pink accent on light neutrals |
| Phone, email, WhatsApp, hours | `.env` → `NEXT_PUBLIC_CONTACT_*`, `NEXT_PUBLIC_WHATSAPP_NUMBER` | Hidden, including the floating WhatsApp button |
| Office address | `address` in `src/config/site.ts` | No address card and no `LocalBusiness` schema |
| Google Maps | `NEXT_PUBLIC_MAP_EMBED_URL` | No map on /contact-us |
| Verified statistics | `stats` in `src/config/site.ts` (each needs `verified: true`) | Animated counters hidden |
| Testimonials | `testimonials` in `src/config/content.ts` (each needs `verified: true`) | Section hidden |
| Client logos | `clientLogos` in `src/config/content.ts` | Hidden |
| Hero photo | `heroImage` in `src/config/site.ts` (file in `/public/images`) | Built-in laptop illustration only |
| Product photos | `image` per category in `src/config/laptops.ts` | Vector laptop illustrations |
| Service terms | FAQ answers in `src/config/faqs.ts` and comparison rows in `src/config/comparison.ts` | General wording only |
| Social profiles | `NEXT_PUBLIC_SOCIAL_*` | Hidden; also feeds Organization `sameAs` |
| A **lead destination** | See §4 | Forms show an error. They never show a fake success. |

> The placeholder brand colours were chosen to suit the "fox" name. Once you have the official logo, sample its primary colour, set it as `--color-accent` in the theme (keep at least 4.5:1 contrast with white for text and buttons; use a darker shade for `--color-text-accent` if needed), then rebuild the theme.

---

## 3. Project structure

```
src/
├─ app/                      Routes (App Router)
│  ├─ page.tsx               Home
│  ├─ laptop-rental/         /laptop-rental
│  ├─ laptop-sales/          /laptop-sales
│  ├─ laptops/               /laptops (filterable catalogue)
│  ├─ industries/            /industries
│  ├─ about-us/              /about-us
│  ├─ contact-us/            /contact-us
│  ├─ api/leads/route.ts     Lead API (validation, spam checks, rate limit, storage)
│  ├─ sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, icon.svg
│  └─ layout.tsx (site shell + Astryx theme), globals.css
├─ config/                   ← All editable content and company data
│  ├─ site.ts                Contact details, address, stats, logo, URL
│  ├─ navigation.ts          Header and footer links
│  ├─ content.ts             Trust badges, business impact, why-us, steps, about, testimonials
│  ├─ solutions.ts           Rental and sales solutions
│  ├─ comparison.ts          Rent vs buy table; Supply India vs traditional providers
│  ├─ industries.ts          Industry sections
│  ├─ laptops.ts             Laptop categories (specs, use cases, availability)
│  └─ faqs.ts                FAQs (FAQPage schema is generated from these)
├─ themes/rentfoxxy/        Astryx theme (extends theme-neutral): colours, type, radius, motion
├─ components/
│  ├─ astryx/                AstryxProviders (Theme + Next.js links), wraps the whole site
│  ├─ site/                  Shared blocks: header, footer, Band, PageIntro, QuoteSection,
│  │                         FaqSection, SolutionIndex, CategoryShowcase, CostCalculator, QuoteAction
│  ├─ home/sections/         The eight homepage sections
│  ├─ pages/                 Inner page bodies (rental, sales, laptops, industries, about, contact, 404)
│  ├─ inquiry/               InquiryProvider (context + quote popup), modal
│  ├─ forms/                 LeadForm + useLeadForm (shared by popup and page forms), Turnstile
│  ├─ layout/                FloatingActions
│  ├─ seo/JsonLd.tsx         Safe JSON-LD renderer
│  ├─ motion/                LazyMotion provider
│  └─ ui/                    Icon names, WhatsApp icon
└─ lib/
   ├─ leads/schema.ts        Zod schema shared by browser and server
   ├─ leads/store.ts         CRM / Postgres / file adapters
   ├─ rate-limit.ts          Upstash or in-memory limiter
   ├─ spam.ts                Honeypot, timing, link and Turnstile checks
   └─ seo.ts                 Metadata and JSON-LD builders
```

### Homepage

The homepage (`src/app/page.tsx`) is seven sections in `src/components/home/sections/`: `HeroSplit` (headline, starting price and the animated Buy vs Rent panel), `WhyRentSection`, `LaptopOptionsSection`, `AudiencesSection`, `HowItWorksSection`, `CoverageSection` and `QuoteCtaSection`. All copy, figures, images and the delivery-city list live in `src/config/homepage.ts`. `/locations` reuses the coverage map. Every enquiry button opens the shared quote form; "View Options" notes the laptop series in the lead's `interest` (e.g. `series:dell-latitude`).

- **Brand**: the RentFoxxy logo is `public/brand/rentfoxxy-logo.png` (from rentfoxxy.com). Pink is the theme accent (`--color-accent` in the theme); homepage-only shades are the `--color-pink*` variables at the top of `globals.css`.
- **Photos** are in `public/images/home/photos/` (free Unsplash License photos). Replace any file with your own photography under the same name.
- **Delivery cities**: edit `homeCoverage.cities`. Each city takes a latitude and longitude, and pins are placed on the map automatically. Keep the list to cities you actually serve.
- **India map**: `public/images/home/india-map.svg`, adapted from [svg-maps](https://github.com/VictorCazanave/svg-maps) by Victor Cazanave (CC BY 4.0).

### Opening the quote form from anywhere

```tsx
import { QuoteAction } from "@/components/site/QuoteAction";

<QuoteAction
  label="Request Bulk Laptop Pricing"
  requirement="rental"
  interest="laptops:macbook"
  formId="my-section"
/>
```

Or call `useInquiry().open({...})` from any client component.

---

### Motion

All animation goes through `src/components/motion/`:

- `tokens.ts` sets the durations, easing curves and reveal variants (fade-up, fade, settle, draw). The durations match the theme's `--duration-*` tokens. Change the feel of the whole site here.
- `Reveal`, `Stagger` and `StaggerItem` reveal content as it scrolls into view. Pass `onMount` for content above the fold.
- `WordReveal` brings in display headings word by word. `AnimatedNumber` makes calculator totals glide to their new value. `ArrowLink` is a link whose arrow nudges forward on hover.
- `src/app/template.tsx` fades each new page in during in-site navigation. The first page of a visit does not animate, so the server HTML shows immediately.
- Hover and press details (buttons, header scroll state, nav indicator, image zoom, footer links, the industry showcase) are CSS rules on theme tokens, at the end of `globals.css`.

Reduced Motion is respected everywhere: `MotionProvider` drops all movement and keeps only fades, and `globals.css` collapses CSS transitions. Without JavaScript, a `<noscript>` rule in the root layout shows all content.

## 4. Lead management

`POST /api/leads` stores every lead with: customer type (company or individual), name, company (required for companies, absent for individuals), mobile, email, requirement type, quantity, optional notes (sent as `message`), interest (category or page context), page/source, form id, timestamp and user agent.

Configure **one or more** destinations:

| Destination | Env vars | Notes |
| --- | --- | --- |
| CRM or webhook | `CRM_API_URL`, `CRM_API_KEY`, `CRM_API_KEY_HEADER` | The lead is POSTed as JSON. Works with your CRM's API, Zapier, Make, n8n or Google Apps Script. 8 s timeout. |
| PostgreSQL | `DATABASE_URL` (`DATABASE_SSL=false` for local) | The `leads` table is created automatically, and an older table is upgraded in place (adds `customer_type`, makes `company_name` optional). Queries are parameterised. |
| Local file | `LEAD_STORE=file` | Development only. Writes `./data/leads.ndjson` (git-ignored). |

A submission succeeds when **at least one** configured destination accepts it. Failures are logged on the server. If nothing is configured, or every destination fails, the API returns an error and the form shows a message with phone/WhatsApp fallbacks. **A fake success is never shown.**

Example CRM payload:

```json
{
  "id": "9b1f…", "customerType": "company", "customerTypeLabel": "Company",
  "fullName": "Asha Rao", "companyName": "Acme Pvt Ltd",
  "mobile": "9876543210", "email": "asha@acme.in", "requirementType": "both",
  "requirementLabel": "Both", "quantity": 25, "message": "Need them by 1 March",
  "interest": "laptops:developer",
  "source": "/laptops", "formId": "catalog", "submittedAt": "2026-01-01T10:00:00.000Z"
}
```

### Validation and security

- One **Zod schema** (`src/lib/leads/schema.ts`) validates input in the browser and again on the server. Input is trimmed, control characters and `<>` are stripped, and mobile numbers are normalised to 10-digit Indian format.
- **Spam protection:** a hidden honeypot field, a minimum fill time, rejection of links in free text, and optional **Cloudflare Turnstile** (set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`).
- **Rate limiting:** 5 submissions per IP per 10 minutes by default (`LEAD_RATE_LIMIT`). The in-memory limiter is per instance. On serverless hosts, set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` so the limit holds across instances.
- **Same-origin check:** cross-site POSTs are rejected. Requests must be JSON and at most 10 KB.
- **Secrets** are only read on the server. Nothing secret is prefixed `NEXT_PUBLIC_`.
- **Security headers** (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy) are set in `next.config.ts`.
- JSON-LD output is escaped to prevent script injection.

### Quote popup

- Opens 3 seconds after every full page load: a reload or a fresh visit (`AUTO_POPUP_DELAY_MS` in `InquiryProvider.tsx`). Moving between pages inside the site does not reopen it. It never opens on `/contact-us`.
- Once a visitor submits any form on the site, a flag in `localStorage` (`rentfoxxy:inquiry-popup`) stops it from appearing again. To see it again while testing, clear that key in DevTools.

---

## 5. SEO

- Each page has its own title, meta description, canonical URL, Open Graph and Twitter tags (`buildMetadata` in `src/lib/seo.ts`).
- Each page has one H1 and a logical H2/H3 structure.
- `sitemap.xml` and `robots.txt` are generated. Preview deployments on Vercel are set to `noindex`.
- JSON-LD:
  - `Organization` and `WebSite` on every page.
  - `LocalBusiness` only once a verified address is configured.
  - `Service` on the rental and sales pages.
  - `FAQPage` wherever FAQs appear.
  - `BreadcrumbList` on inner pages.
  - **`Product` schema is intentionally not used**, because the categories are not genuine product listings with prices. Add it only for real products with real prices.
- A dynamic Open Graph image is generated by `app/opengraph-image.tsx`.
- Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` for Search Console.
- Target keywords appear naturally in headings and copy, and pages link to each other (solutions ↔ categories ↔ industries).

## 6. Performance

- All pages are static (SSG). Server components are the default.
- Client JavaScript is limited to interactive islands: header, forms, calculator, accordion and filters.
- The quote modal and the calculator are loaded with dynamic imports.
- Framer Motion uses `LazyMotion` with `domAnimation`, and respects `prefers-reduced-motion`.
- Fonts are self-hosted through `next/font` (Geist).
- Images go through `next/image` (AVIF/WebP). Illustrations are inline SVG, so no image requests are needed.

---

## 7. Deployment

### Vercel (recommended)

1. Push the repository to GitHub and import it in Vercel.
2. Add the environment variables from `.env.example` for Production and Preview. Set at least `NEXT_PUBLIC_SITE_URL` and one lead destination.
3. Deploy, then add your custom domain and make sure `NEXT_PUBLIC_SITE_URL` matches it exactly.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console.

### Any Node host (VPS, Docker, Render, Railway)

```bash
npm ci
npm run build
NODE_ENV=production npm start   # listens on PORT (default 3000)
```

Put the app behind a reverse proxy (Nginx or Caddy) that sets `X-Forwarded-For`, because the rate limiter uses it to identify clients. If `next.config.ts` cannot be used as-is, set the same security headers at the proxy.

### After deploying

- [ ] Submit each form once and confirm the lead reaches your CRM or database.
- [ ] Check `/robots.txt`, `/sitemap.xml` and the canonical URLs use the production domain.
- [ ] Validate pages with Google's Rich Results Test.
- [ ] Run Lighthouse on the home page and one inner page.
