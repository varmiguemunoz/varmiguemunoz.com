import { getCollection, type CollectionEntry } from 'astro:content';
import { pagesCopyFor } from '@/data/pages';
import { blogSlugsEs } from '@/data/routes';
import type { Locale } from '@/lib/i18n';

export type Post = CollectionEntry<'blog'> | CollectionEntry<'blog-es'>;

const serviceByCategory: Record<string, string> = {
  'ai-tools': 'ai-agent-development',
  automation: 'ai-automation',
  'agency-workflow': 'ai-automation',
};

const collectionFor = (locale: Locale) => (locale === 'en' ? 'blog' : 'blog-es');

export const categoryLabel = (id: string, locale: Locale) => pagesCopyFor(locale).categories[id] ?? id;

export const formatDate = (date: Date | string, locale: Locale) =>
  new Date(date).toLocaleDateString(pagesCopyFor(locale).dateLocale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

export const isoDate = (date: Date | string) => new Date(date).toISOString();

export const publishedPosts = (posts: Post[]) =>
  posts.filter((post) => !post.data.draft).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

export const postsFor = async (locale: Locale) => publishedPosts(await getCollection(collectionFor(locale)));

export const blogPath = (locale: Locale) => (locale === 'en' ? '/blog' : '/es/blog');

export const postPath = (locale: Locale, slug: string) => `${blogPath(locale)}/${slug}`;

export const localizedSlug = (englishSlug: string, locale: Locale) =>
  locale === 'en' ? englishSlug : blogSlugsEs[englishSlug] ?? englishSlug;

export const serviceSlugForPost = (post: Post) =>
  post.data.service ?? serviceByCategory[post.data.category] ?? 'ai-agent-development';
