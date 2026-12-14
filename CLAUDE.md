# CLAUDE.md

Personal site and funnel of Miguel Angel Muñoz (varmiguemunoz). Astro 5 on Vercel, Tailwind 3, no UI framework.

## Commands

- `pnpm dev` start the dev server
- `pnpm build` production build
- `pnpm preview` preview the build
- `pnpm format` Prettier
- `pnpm lint:eslint` ESLint

Always use pnpm.

## Structure

```
src/
  components/
    home/      sections of the home funnel (Hero, Results, Testimonials, Contact, ...)
    layout/    Nav, Footer, StickyBar, Announcement
    pages/     page compositions shared by both locales (ServicePage, BlogPostPage, ...)
    shared/    Icon, PageHeader, LegalPage
    mdx/       Code block used by MDX posts
  content/     blog (English) and blog-es (Spanish) posts, schema in content/config.ts
  data/        all copy and facts: site, routes, home, pages, legal, cases, companies, openSource, services, projects, testimonials (each with en and es)
  layouts/     Base.astro (head, SEO, JSON-LD, nav, footer, sticky bar, analytics)
  lib/         i18n, schema (JSON-LD), blog helpers, github stars, email, config
  pages/       thin route files: English at the root, Spanish under /es with Spanish slugs, plus api/contact
public/
  fonts/       Departure Mono and Montserrat, Latin subsets (woff2)
  og/          Open Graph images, one per page and per post
  llms.txt     summary for AI assistants
```

## Rules

- Copy lives in `src/data`, never hardcoded in components. Components receive data through props.
- Imports use the `@/` alias.
- No code comments. Short functions, descriptive names.
- Canonical URLs always use https://www.varmiguemunoz.com.
- Design rules are in DESIGN.md, product rules in PRODUCT.md. Use the Impeccable skill for UI work.
- Every page exists in English and Spanish. Never ship a page in only one language.
- English lives at the root, Spanish under /es with Spanish slugs. Every pair is declared in `src/data/routes.ts`; hreflang, the language switch and the sitemap read from it. Internal links use the English path through `pathFor(locale, path)`.
- Page copy goes in `src/data` with an `en` and an `es` version; route files only pick the locale and render a component from `components/pages`.
- No public rate anywhere. Every service has a guarantee agreed on the discovery call.
- New blog posts: write the English post in `content/blog` and the Spanish one in `content/blog-es`, add the slug pair to `blogSlugsEs` in `src/data/routes.ts`, set `service` in the frontmatter, and add Open Graph images at `public/og/blog/<slug>.jpg` and `public/og/es/blog/<es-slug>.jpg` (pages fall back to the blog image).

## Environment

The site needs no environment variables. The contact form is a dForms form embedded with `components/shared/LeadForm.astro`; its English and Spanish URLs live in `src/data/site.ts`. Never commit secrets.
