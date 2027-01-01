# Zoiko-M-NextJs-Website

Zoiko M marketing website, built with Next.js (App Router), TypeScript and Tailwind CSS 4.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Structure

```
app/
  layout.tsx            fonts, header, footer, loader, page transition
  globals.css           brand colours and all animations
  page.tsx              home page
  [slug]/page.tsx       placeholder for links that have no page yet
components/
  layout/               header, footer, menus, SiteLoader, RouteTransition
  home/                 home page sections
  ui/                   shared pieces (ButtonLink, Logo, Reveal, ...)
lib/
  megaMenu.ts           full-width header menus
  benefits.ts           the twelve benefits and their groups
  pricing.ts            plan prices
  footer.ts             footer columns and legal links
  navigation.ts         links shared across the site
  allLinks.ts           every page, for search and placeholders
public/
  dropdown/             header menu photos
  home/                 home page photos
```

## Adding a page

1. Create `components/<page-name>/` with one file per section.
2. Create `app/<page-name>/page.tsx` that imports those sections.
3. If the address matches a menu or footer link, it replaces the placeholder automatically.
