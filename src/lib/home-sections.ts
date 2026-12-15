import type { resolveHeroLayout } from './hero-layout';

export type HomeHero = Parameters<typeof resolveHeroLayout>[0] & {
  title: string;
  summary: string;
  image: string;
  image_mobile?: string;
  button_label: string;
  link: string;
  active?: boolean;
};

export type HomeSection = {
  type: string;
  visible?: boolean;
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  text?: string;
  image?: string;
  image_alt?: string;
  image_position?: string;
  button_label?: string;
  href?: string;
  links?: { label: string; href: string }[];
  slides?: HomeHero[];
};

export function visibleHomeSections(sections: unknown): HomeSection[] {
  return Array.isArray(sections)
    ? sections.filter((section): section is HomeSection => section !== null && typeof section === 'object' && typeof section.type === 'string' && section.visible !== false)
    : [];
}

export function visibleHomeHeroes(slides: unknown): HomeHero[] {
  return Array.isArray(slides)
    ? slides.filter((slide): slide is HomeHero => slide !== null && typeof slide === 'object' && slide.active !== false)
    : [];
}

export function safeHomeLink(href?: string): string | undefined {
  return href && /^(?:\/(?![/\\])\S*|https:\/\/[^/\s]\S*)$/.test(href) ? href : undefined;
}
