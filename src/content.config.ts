import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const optionalWebsite = z.string().trim().url().startsWith('https://').or(z.literal('')).optional();

export const collections = {
  noticias: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }), schema: z.object({ title: z.string(), date: z.coerce.date(), summary: z.string(), image: z.string().optional(), hero_image: z.string().nullish(), hero_image_mobile: z.string().nullish(), hero_fit_desktop: z.enum(['cover', 'contain']).nullish(), hero_fit_mobile: z.enum(['cover', 'contain']).nullish(), hero_overlay: z.number().min(0).max(100).nullish() }) }),
  patrocinadores: defineCollection({ loader: glob({ pattern: ['**/*.md', '!site.md'], base: './src/content/patrocinadores' }), schema: z.object({
    title: z.string().optional(), logo: z.string().optional(), url: optionalWebsite,
    show_name: z.boolean().default(true),
    active: z.boolean().default(true), order: z.number().int().positive().optional()
  }) })
  ,destaquesHome: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/destaques-home' }),
    schema: z.object({
      title: z.string(),
      summary: z.string(),
      image: z.string(),
      image_mobile: z.string().trim().nullish(),
      hero_layout: z.object({
        same_mobile: z.boolean().optional(),
        fit_desktop: z.enum(['cover', 'contain']).optional(), fit_mobile: z.enum(['cover', 'contain']).optional(),
        vertical_desktop: z.enum(['top', 'center', 'bottom']).optional(), vertical_mobile: z.enum(['top', 'center', 'bottom']).optional(),
        align_desktop: z.enum(['left', 'center', 'right']).optional(), align_mobile: z.enum(['left', 'center', 'right']).optional(),
        title_size_desktop: z.union([z.number().int().min(24).max(120), z.literal('auto')]).optional(),
        title_size_mobile: z.union([z.number().int().min(20).max(72), z.literal('auto')]).optional(),
        text_size_desktop: z.union([z.number().int().min(14).max(36), z.literal('auto')]).optional(),
        text_size_mobile: z.union([z.number().int().min(14).max(30), z.literal('auto')]).optional(),
      }).nullish(),
      fit_desktop: z.enum(['cover', 'contain']).optional(),
      fit_mobile: z.enum(['cover', 'contain']).optional(),
      vertical_desktop: z.enum(['top', 'center', 'bottom']).optional(),
      vertical_mobile: z.enum(['top', 'center', 'bottom']).optional(),
      align_desktop: z.enum(['left', 'center', 'right']).optional(),
      align_mobile: z.enum(['left', 'center', 'right']).optional(),
      title_size_desktop: z.number().int().min(24).max(120).optional(),
      title_size_mobile: z.number().int().min(20).max(72).optional(),
      text_size_desktop: z.number().int().min(14).max(36).optional(),
      text_size_mobile: z.number().int().min(14).max(30).optional(),
      button_label: z.string(),
      link: z.string(),
      order: z.number().default(0),
      active: z.boolean().default(true)
    })
  })
  ,eventos: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/eventos' }), schema: z.object({ title: z.string(), date: z.coerce.date(), summary: z.string(), category: z.string().default('Agenda') }) })
  ,paginas: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }), schema: z.object({ title: z.string(), hero_title: z.string(), hero_intro: z.string(), hero_image: z.string().nullish(), hero_image_mobile: z.string().nullish(), hero_fit_desktop: z.enum(['cover', 'contain']).nullish(), hero_fit_mobile: z.enum(['cover', 'contain']).nullish(), hero_overlay: z.number().min(0).max(100).nullish(), section_title: z.string(), section_text: z.string(), iban: z.string().optional(), mbway: z.string().optional() }) })
  ,configuracoes: defineCollection({ loader: glob({ pattern: 'site.md', base: './src/content/patrocinadores' }), schema: z.object({
    title: z.string(), intro: z.string(), address: z.string(), email: z.string(), phone: z.string(),
    instagram: optionalWebsite, facebook: optionalWebsite
  }) })
};
