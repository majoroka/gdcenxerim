import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  noticias: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }), schema: z.object({ title: z.string(), date: z.coerce.date(), summary: z.string(), image: z.string().optional() }) }),
  jogos: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/jogos' }), schema: z.object({ competition: z.string(), date: z.coerce.date(), opponent: z.string(), result: z.string().optional() }) }),
  plantel: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/plantel' }), schema: z.object({ title: z.string(), role: z.string(), image: z.string().optional() }) }),
  patrocinadores: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/patrocinadores' }), schema: z.object({ title: z.string(), logo: z.string().optional(), url: z.string().optional() }) })
};
