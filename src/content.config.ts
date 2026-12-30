import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ it: z.string(), en: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: localized,
      summary: localized,
      description: localized,
      features: z.object({ it: z.array(z.string()), en: z.array(z.string()) }),
      imageAlt: localized,
      tags: z.array(z.string()),
      image: image().optional(),
      url: z.url().optional(),
      order: z.number().int(),
      featured: z.boolean(),
    }),
});

export const collections = { projects };
