import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { DEFAULT_DESCRIPTION } from '@/data/site';
import { publishedPosts } from '@/lib/blog';

export async function GET(context) {
  const posts = publishedPosts(await getCollection('blog'));
  return rss({
    title: 'Notes from production | Miguel Muñoz',
    description: DEFAULT_DESCRIPTION,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.slug}`,
    })),
  });
}
