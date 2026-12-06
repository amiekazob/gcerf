# GCERF Official Website

The official website for the Global Climate and Environmental Resilience Foundation (GCERF). It is built with Next.js 16.3 App Router, React 19, TypeScript, Tailwind CSS v4, and a typed local content layer.

## Commands

```bash
pnpm dev          # local development
pnpm build        # production build
pnpm start        # serve production build
pnpm lint         # ESLint
pnpm exec tsc --noEmit
```

## Public identity and SEO

The production origin, organization name, tagline, and public email are defined in `lib/site.ts`. Canonical URLs always use `https://gcerf-int.org`. Route metadata is assembled with `lib/seo.ts`; `app/sitemap.ts` and `app/robots.ts` publish crawl directives for the production site.

## Project structure

```text
app/                    App Router pages and metadata routes
  about/                Foundation, founder and governance pages
  get-involved/         Careers, internships, partnerships and contact
  news/[slug]/          News, opinion and Good Feed articles
  projects/             Current, completed and initiative portfolios
  research/             Climate and environmental research areas
  stay-informed/        News, Voices, Opinion and press releases
components/             Shared site, home, research and UI components
content/                Zod-validated page, article and project data
lib/                    Site identity, SEO helpers and content accessors
public/images/           GCERF and editorial image assets
```

## Content editing

Site content lives in `content/*.ts` and is validated against schemas in `content/schema.ts`. The navigation, search index, article listings and sitemap draw from these typed sources. Draft or unpublished content should not be added to public collections.

## Rendering and caching

The app uses Next.js `cacheComponents`. Static content accessors in `lib/content.ts` use the Next cache APIs. Dynamic route parameters and URL hooks are wrapped in the required Suspense boundaries.

## Integration notes

- The contact form currently validates submissions in the app; connect an approved mail provider before expecting email delivery.
- Fellowship routes are disabled until Foundation-approved information is available.
- Search uses the local content index served by `/api/search`.
