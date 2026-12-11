import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import Compress from 'astro-compress';
import robotsTxt from 'astro-robots-txt';
import { routePairs } from './src/data/routes.ts';

const SITE = 'https://www.varmiguemunoz.com';

const frontmatterDate = (source, key) => source.match(new RegExp(`^${key}:\\s*['"]?([0-9-]+)`, 'm'))?.[1];

const lastModifiedFrom = (directory, urlBase) =>
  Object.fromEntries(
    readdirSync(directory)
      .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
      .map((file) => {
        const source = readFileSync(`${directory}/${file}`, 'utf8');
        const date = frontmatterDate(source, 'updatedDate') ?? frontmatterDate(source, 'pubDate');
        return [`${SITE}${urlBase}/${file.replace(/\.mdx?$/, '')}`, date];
      })
  );

const lastModified = {
  ...lastModifiedFrom('./src/content/blog', '/blog'),
  ...lastModifiedFrom('./src/content/blog-es', '/es/blog'),
};

const englishByEs = Object.fromEntries(Object.entries(routePairs).map(([en, es]) => [es, en]));
const absolute = (path) => `${SITE}${path === '/' ? '/' : path}`;
const pathOf = (url) => new URL(url).pathname.replace(/\/$/, '') || '/';

const alternatesFor = (url) => {
  const path = pathOf(url);
  const english = routePairs[path] ? path : englishByEs[path];
  if (!english) return undefined;
  return [
    { lang: 'en', url: absolute(english) },
    { lang: 'es', url: absolute(routePairs[english]) },
    { lang: 'x-default', url: absolute(english) },
  ];
};

const isPaginatedBlog = (page) => /\/blog\/\d+\/?$/.test(page);

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  output: 'server',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  adapter: vercel({
    webAnalytics: { enabled: true },
    speedInsights: { enabled: true },
  }),
  markdown: {
    shikiConfig: {
      theme: 'material-theme-palenight',
      wrap: true,
    },
  },
  integrations: [
    mdx(),
    tailwind({ applyBaseStyles: false }),
    sitemap({
      filter: (page) => !isPaginatedBlog(page) && !page.includes('/404'),
      serialize: (item) => {
        const date = lastModified[item.url.replace(/\/$/, '')];
        const links = alternatesFor(item.url);
        return { ...item, ...(date ? { lastmod: new Date(date).toISOString() } : {}), ...(links ? { links } : {}) };
      },
    }),
    robotsTxt({
      policy: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
      sitemap: `${SITE}/sitemap-index.xml`,
    }),
    Compress({
      CSS: true,
      HTML: { removeAttributeQuotes: false, removeComments: true },
      Image: false,
      JavaScript: true,
      SVG: true,
    }),
  ],
});
