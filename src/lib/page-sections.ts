import type { HomeSection } from './home-sections';
export type PageSection = HomeSection & {
  background?: string;
  hero_eyebrow?: string;
  hero_title?: string;
  hero_intro?: string;
  hero_image?: string;
  hero_image_mobile?: string;
  hero_fit_desktop?: string;
  hero_fit_mobile?: string;
  hero_overlay?: number;
  cards?: { eyebrow?: string; title?: string; text?: string; button_label?: string; href?: string; visible?: boolean }[];
};
export const pageSectionTypes = ['hero', 'texto_colunas', 'cartoes', 'texto_imagem', 'chamada', 'atividades'];
export function visiblePageSections(sections: unknown): PageSection[] {
  return Array.isArray(sections) ? sections.filter((section): section is PageSection =>
    section !== null && typeof section === 'object' && pageSectionTypes.includes(section.type) && section.visible !== false) : [];
}
export function pageBackground(value?: string, fallback = 'cream'): string {
  return ['white', 'cream', 'soft', 'navy', 'gold'].includes(value ?? '') ? value! : fallback;
}
export function pageParagraphs(text?: string): string[] {
  return (text ?? '').split(/\n\s*\n/).map(paragraph => paragraph.trim()).filter(Boolean);
}
