import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  noticias: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }), schema: z.object({ title: z.string(), date: z.coerce.date(), summary: z.string(), image: z.string().optional() }) }),
  patrocinadores: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/patrocinadores' }), schema: z.object({ title: z.string(), logo: z.string().optional(), url: z.string().optional() }) })
  ,destaquesHome: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/destaques-home' }),
    schema: z.object({
      title: z.string(),
      summary: z.string(),
      image: z.string(),
      button_label: z.string(),
      link: z.string(),
      order: z.number().default(0),
      active: z.boolean().default(true)
    })
  })
  ,eventos: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/eventos' }), schema: z.object({ title: z.string(), date: z.coerce.date(), summary: z.string(), category: z.string().default('Agenda') }) })
  ,paginas: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }), schema: z.object({ title: z.string(), hero_title: z.string(), hero_intro: z.string(), section_title: z.string(), section_text: z.string() }) })
  ,configuracoes: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/configuracoes' }), schema: z.object({ title: z.string(), address: z.string(), email: z.string(), phone: z.string(), instagram: z.string().optional(), facebook: z.string().optional(), iban: z.string().optional(), mbway: z.string().optional() }) })
};
