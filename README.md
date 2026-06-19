# Computer Station — Website

A complete React + TypeScript + Tailwind CSS website for Computer Station — laptop/desktop repair, CCTV & printer service, software support, custom PC assembly, refurbished systems, and corporate IT scrap collection across Pune.

## Design system

- **Theme**: Light, professional, photo-led. Background is white/very-light grey throughout — no dark sections except the deep-blue stats band and gradient CTA, which exist purely for visual contrast.
- **Colors**: Brand Blue (primary — CTAs, links, icons), Emerald (secondary accent — refurb/eco actions), Amber (scrap/valuation highlights), Cloud Grey (section backgrounds), Ink (text). All defined as Tailwind tokens in `tailwind.config.js`.
- **Type**: Plus Jakarta Sans (headings), Inter (body) — clean, corporate, no monospace/"techy" fonts.
- **Signature element**: An animated step-tracker on the homepage and the Scrap & Refurbished page that walks through the real 5-step business workflow: **Scrap Collected → Diagnosed → Repaired → Refurbished → Resold**.

## Images

This site is image-led, as requested. Two sources are used:

1. **Real stock photography** — genuinely free-to-use, commercial-safe photos (Unsplash License: free for commercial use, no attribution required) for general repair/hardware imagery: laptop repair close-ups, motherboards, desktop towers, RAM/cooling, etc. URLs live in `src/data/images.ts`.
2. **Placeholder photo cards** — for anything specific to *your* actual premises (scrap intake, storefront), a clean gradient card with an icon and the label "Add a real photo here" is shown instead of a stock photo, since a generic stock image would misrepresent your own shop. These appear in the Gallery and on the Services grid wherever `image: 'placeholder'` is set.

**Before going live, prioritize replacing:**
- The "Add a real photo here" tiles in Gallery / Services / Pillars with actual photos of your shop, your team, your scrap intake, and your refurbished stock on the shelf.
- Swap any of the stock Unsplash photos too, once you have real shots — they'll always convert better than generic photography.

## Project structure

```
src/
  components/
    layout/        Navbar, Footer
    sections/       Hero, Pillars (3 core businesses), ProcessTrace (signature element),
                     ServicesGrid, Stats, WhyUs, AreasServed, GalleryPreview,
                     Testimonials, CTASection
    ui/             Button, Card, SectionHeading (shared primitives)
    Seo.tsx         Per-page <title>/meta via react-helmet-async
  data/             services.ts, reviews.ts, content.ts, images.ts (curated photo URLs)
  pages/            Home, Services, ScrapAndRefurbished, Gallery, About, Contact, NotFound
  types/            Shared TypeScript interfaces
public/             favicon, robots.txt, sitemap.xml
index.html          Meta tags, Open Graph, JSON-LD LocalBusiness schema (for SEO/AEO)
```

## SEO — Pune-wide, not neighborhood-locked

Per your request, marketing copy, page titles, and meta descriptions reference **Pune** broadly and explicitly target **Viman Nagar, Kalyani Nagar, Koregaon Park, Dhanori, Kharadi, and Hinjewadi** (see the "Areas We Serve" section on Home/Services/About, the footer, and the `areaServed` field in the JSON-LD schema in `index.html`).

One thing I kept as-is: the **literal street address** in the Footer, Contact page, and JSON-LD (`Shop No.2, Sr. No. 14, Amar Medical Lane, Jai Jawan Nagar...`) — this needs to exactly match your Google Business Profile for local SEO (NAP consistency), so I didn't rename the locality there even though "Yerawada" no longer appears anywhere in headlines, page copy, or meta titles.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Before going live — checklist

1. **Real photos** everywhere marked above.
2. **More reviews** — `src/data/reviews.ts` ships with 3 of your real Google reviews (reworded). Add the rest, or wire up the Google Places API to pull them live.
3. **WhatsApp number** — confirm `+919511628350` is correct in `src/pages/Contact.tsx`, `Navbar.tsx`, `Footer.tsx`, and `CTASection.tsx`.
4. **Domain & deployment** — update canonical/OG URLs in `index.html` and `public/sitemap.xml`/`robots.txt` if the live domain differs, then submit the sitemap in Google Search Console.
5. **Google Business Profile sync** — keep the JSON-LD block in `index.html` in sync with your live listing (hours, rating count).

## Notes

Fully responsive, keyboard-focus visible, respects `prefers-reduced-motion`. Built with `react-router-dom`, `framer-motion` (step animation), `lucide-react` (icons), `react-helmet-async` (per-page SEO tags).

