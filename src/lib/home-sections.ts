import type { resolveHeroLayout } from './hero-layout';

export type HomeHero = Parameters<typeof resolveHeroLayout>[0] & {
  title: string;
  summary: string;
  image: string;
  image_mobile?: string;
  button_label: string;
  button_color?: string;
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

// Keep in sync with resolveHeroColors in the CMS preview.
export function resolveHeroColors(value: unknown) {
  const accent = typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : '#eebf62';
  const [r, g, b] = [1, 3, 5].map(i => {
    const channel = parseInt(accent.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const ink = accent === '#eebf62' ? '#17263a' : luminance > 0.179 ? '#000000' : '#ffffff';
  return { accent, ink };
}
