import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['cloud-infrastructure', 'legal-compliance', 'fintech-payments', 'enterprise-systems']),
    categoryLabel: z.string(),
    tags: z.array(z.string()),
    readingTime: z.string(),
    featured: z.boolean().default(false),
    author: z.string().default('ChinaTechStack Research Team'),
    cpcTier: z.enum(['High', 'Very High', 'Ultra']).default('High'),
    leadMagnet: z.string().optional(),
  }),
});

export const collections = { posts };
