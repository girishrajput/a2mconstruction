# A2M Construction Inc. — Website

A complete rebuild of the A2M Construction website: Next.js (App Router) + TypeScript + Tailwind CSS, with accessible components, structured data and per-page SEO.

> **Design by PCHelperTeam. Photos by Soroush Sabzi.**
> Every photograph in `public/images/` is a clearly marked **placeholder** generated for this build. Swap in the real project photos before launch (see [Replacing the placeholder photos](#replacing-the-placeholder-photos)).

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React 19, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` design tokens in `src/app/globals.css`) |
| Icons | Lucide React (`src/components/ui/Icon.tsx` maps string keys to icons) |
| Images | `next/image` (lazy loading, AVIF/WebP) |
| Fonts | Barlow + Barlow Condensed, self-hosted in `public/fonts` (no network request at build time) |
| Structured data | JSON-LD (`GeneralContractor`, `WebSite`, `BreadcrumbList`, `FAQPage`, `Service`, `BlogPosting`) |

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (prerenders every page)
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
node scripts/seo-audit.mjs   # after a build: title / description / h1 / JSON-LD audit
```

### Environment variables

Copy `.env.example` to `.env.local` and adjust:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No (defaults to `https://a2mconstruction.com`) | Canonical URLs, sitemap, robots.txt, JSON-LD, Open Graph |
| `FORM_FORWARD_URL` | **Yes for leads to arrive** | Webhook or form service that receives quote requests and job applications (Formspree, Zapier, your own API). Without it the form still works and thanks the visitor, but the submission is **not delivered anywhere** — the server logs a warning. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Adds an email address to the organization JSON-LD when set |

## Project structure

```
src/
  app/
    layout.tsx                 Root layout: <head> metadata, organization JSON-LD, Navbar, Footer
    page.tsx                   Homepage
    icon.svg                   Favicon
    sitemap.ts                 /sitemap.xml (static pages + services + projects + articles)
    robots.ts                  /robots.txt
    not-found.tsx              404
    globals.css                Fonts, design tokens, base styles
    services/page.tsx          Services hub
    services/[slug]/page.tsx   10 service pages (generateStaticParams + FAQPage schema)
    projects/page.tsx          Filterable portfolio
    projects/[slug]/page.tsx   16 case studies
    news/page.tsx              News & insights
    news/[slug]/page.tsx       Articles (BlogPosting schema)
    about/ clients/ careers/ contact/ privacy-policy/ terms-of-use/
    api/quote/route.ts         POST endpoint for the quote and application forms
  components/
    Navbar.tsx                 Sticky header, Services dropdown, mobile menu with click-to-call
    Footer.tsx                 Multi-column footer with the exact copyright line
    Breadcrumbs.tsx            Breadcrumb trail + BreadcrumbList JSON-LD
    ServiceCard.tsx            Service card used on the homepage, hub and service pages
    QuoteForm.tsx              Quote / contact / application form (client validation, honeypot)
    SectionHeader.tsx          Eyebrow + title + intro used by every section
    JsonLd.tsx                 Safe JSON-LD <script> renderer
    PageHero.tsx               Dark hero band for inner pages (breadcrumbs + single h1)
    CtaBand.tsx                Bottom call-to-action band
    FaqSection.tsx             Accessible <details> FAQ + FAQPage JSON-LD
    ProjectCard.tsx, ProjectExplorer.tsx, PostCard.tsx, CareerBoard.tsx, LegalLayout.tsx
    ServicesGrid.tsx, home/HomeSections.tsx (homepage sections)
    ui/                        Button, Container, Icon, Logo, SectionHeader, SocialIcon
  data/
    site.ts                    Name, tagline, address, phones, social links, sectors, map URLs
    services.ts                The 10 services (overview, capabilities, industries, FAQs, SEO)
    projects.ts                16 sample case studies (isPlaceholder: true)
    posts.ts                   6 articles
    careers.ts                 5 sample positions + benefits
    clients.ts                 Client logo + testimonial placeholders
    legal.ts                   Privacy Policy and Terms of Use copy
    images.ts                  Manifest of every placeholder image and where it is used
  lib/
    seo.ts                     pageMetadata(): title, description, canonical, Open Graph, Twitter
    validate.ts                Shared form validation (client + API)
    utils.ts                   cn(), formatDate(), URL helpers
scripts/
  seo-audit.mjs                Post-build SEO check
```

## Editing content

All copy lives in `src/data/` as typed objects — no CMS needed.

| To change… | Edit |
| --- | --- |
| Phone, address, tagline, social links, map | `src/data/site.ts` (footer, JSON-LD, contact page and metadata update automatically) |
| A service page | `src/data/services.ts` (each entry has `seo.title` and `seo.description`) |
| Projects | `src/data/projects.ts` — replace the sample entries; set `isPlaceholder: false` to remove the "Sample" badge |
| News articles | `src/data/posts.ts` |
| Job openings | `src/data/careers.ts` |
| Client logos and testimonials | `src/data/clients.ts` (put logo files in `public/images/clients/`) |
| Privacy Policy / Terms | `src/data/legal.ts` |
| Homepage sections | `src/components/home/HomeSections.tsx` |

### SEO rules built into the pages

- Every page has a unique `title` of **50–60 characters** and a meta description of **140–160 characters**, written around Los Angeles / San Fernando Valley / Encino commercial construction keywords. When you edit them, keep those ranges and run `node scripts/seo-audit.mjs` after a build to confirm.
- Exactly one `<h1>` per page; sections use `<h2>` and cards `<h3>`.
- Inner pages have breadcrumbs (`Breadcrumbs.tsx`) with `BreadcrumbList` JSON-LD.
- The root layout emits `GeneralContractor` + `WebSite` JSON-LD with the Encino address and both phone numbers; service pages add `FAQPage` and `Service`; articles add `BlogPosting`.
- `/sitemap.xml` and `/robots.txt` are generated from the data files.
- Open Graph and Twitter card metadata on every page (default card: `public/og/a2m-construction-og.png`, 1200×630).

## Replacing the placeholder photos

1. Drop the real photo into `public/images/` using the same file name as the placeholder (or a new name), and update the `image` path in the matching data file. `src/data/images.ts` lists every placeholder and where it is used.
2. Recommended sizes: hero 1920×1080, service / about / sector images 1200×800, project photos 1200×900, article images 1200×675. JPEG or WebP; `next/image` generates AVIF/WebP variants automatically.
3. Write descriptive `imageAlt` text for each photo (the data files already have placeholder alt text to replace).
4. Keep the credit line in the footer: "Photos by Soroush Sabzi".
5. If you keep a placeholder's file name, delete `.next/cache/images` and restart after replacing the file: the image optimizer caches by URL and would otherwise keep serving the old picture.

## Before you launch — checklist

- [ ] **Form delivery:** set `FORM_FORWARD_URL` in `.env.local` and submit a test quote and a test application.
- [ ] **Placeholder photos:** replace all 43 photo placeholders in `public/images/` (see `src/data/images.ts`); the social card `public/og/a2m-construction-og.png` is a finished graphic and can stay.
- [ ] **Sample projects:** the 16 case studies in `src/data/projects.ts` are illustrative samples, not real A2M projects.
- [ ] **Sample job listings:** the 5 positions in `src/data/careers.ts` are samples.
- [ ] **Clients:** add real client names, logos and testimonials in `src/data/clients.ts` (none were published on the previous site, so none were invented).
- [ ] **Social links:** add the URLs for X/Twitter, Facebook, LinkedIn, BBB, YouTube and Yelp in `src/data/site.ts` (`social[].href`). Until then they show as "(coming soon)".
- [ ] **Email address:** optionally set `NEXT_PUBLIC_CONTACT_EMAIL`.
- [ ] **Copy review:** the Flooring, Plumbing, Electrical and Data & Telecom Cabling pages were written from general commercial-contractor practice (the previous site only listed the titles). Please review them.
- [ ] **Legal pages:** the Privacy Policy and Terms of Use in `src/data/legal.ts` are templates — have counsel review them.
- [ ] **Domain:** confirm `NEXT_PUBLIC_SITE_URL` matches the production domain.

## Accessibility

Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`), skip-to-content link, keyboard-operable Services dropdown and mobile menu (Escape / outside click close), visible focus rings, labelled form fields with inline errors and a honeypot instead of a CAPTCHA, `aria-current="page"` navigation state, `prefers-reduced-motion` support, and colour pairs that meet WCAG AA contrast (brand-700 text on white, ink-950 text on the orange accent, ink-500 muted text on white).

## Deployment

`npm run build` prerenders the 42 pages listed in `sitemap.xml` plus the custom 404 page. The app needs a Node.js server (or a serverless platform such as Vercel) because `/api/quote` is a route handler; everything else is static.
# a2mconstruction
