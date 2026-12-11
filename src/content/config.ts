import { defineCollection, z } from 'astro:content';

const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  image: z.string().optional(),
  category: z.string().default('others'),
  tags: z.array(z.string()).default(['others']),
  authors: z.array(z.string()).default(['varmiguemunoz']),
  service: z.enum(['ai-automation', 'ai-agent-development', 'whatsapp-ai-agents', 'mcp-server-development']).optional(),
  draft: z.boolean().optional(),
  readtime: z.string().optional(),
});

export const collections = {
  blog: defineCollection({ schema: postSchema }),
  'blog-es': defineCollection({ schema: postSchema }),
};
