import type { HomeSection } from './home-sections';
export type BoardMember = { name: string; role?: string; photo?: string; visible?: boolean };
export type PageSection = HomeSection & {
  albums?: import('./saraus.js').SarauAlbum[];
  background?: string;
  hero_eyebrow?: string;
  hero_title?: string;
  hero_intro?: string;
  hero_image?: string;
  hero_image_mobile?: string;
  hero_fit_desktop?: string;
  hero_fit_mobile?: string;
  hero_overlay?: number;
  card_style?: string;
  rows?: { label: string; value: string; visible?: boolean }[];
  notice?: string;
  submit_label?: string;
  cards?: { eyebrow?: string; title?: string; text?: string; button_label?: string; href?: string; visible?: boolean; members?: BoardMember[] }[];
};
export const commonPageSectionTypes = ['hero', 'texto_colunas', 'cartoes', 'texto_imagem', 'chamada', 'atividades', 'texto_simples'];
const specialPageSectionTypes: Record<string, string[]> = {
  clube: ['orgaos_sociais'],
  ginastica: ['horarios', 'pre_inscricao', 'saraus'],
  caca: ['zona_caca', 'agenda_caca'],
  socios: ['nova_adesao'],
  contactos: ['formulario_contacto'],
  'hero-eventos': ['lista_eventos'],
  'hero-noticias': ['lista_noticias'],
};
export const pageSectionTypes = [...commonPageSectionTypes, ...Object.values(specialPageSectionTypes).flat()];
export const singletonPageSectionTypes = ['pre_inscricao', 'zona_caca', 'nova_adesao', 'formulario_contacto', 'lista_eventos', 'lista_noticias', 'saraus'];
export function pageTypesFor(id: string): string[] {
  return [...commonPageSectionTypes, ...(specialPageSectionTypes[id] ?? [])];
}
export function visiblePageSections(sections: unknown, allowed = pageSectionTypes): PageSection[] {
  const seen = new Set<string>();
  return Array.isArray(sections) ? sections.filter((section): section is PageSection => {
    if (!section || typeof section !== 'object' || !allowed.includes(section.type) || section.visible === false) return false;
    if (singletonPageSectionTypes.includes(section.type)) {
      if (seen.has(section.type)) return false;
      seen.add(section.type);
    }
    return true;
  }) : [];
}
export const pageTones = ['white', 'cream', 'soft', 'navy', 'gold', 'blue', 'teal'];
export function pageBackground(value?: string, fallback = 'cream'): string {
  return pageTones.includes(value ?? '') ? value! : fallback;
}
export function defaultPageBackground(type: string): string {
  return ({
    cartoes: 'soft', orgaos_sociais: 'soft', chamada: 'gold', atividades: 'navy', texto_imagem: 'white',
    horarios: 'blue', agenda_caca: 'soft', pre_inscricao: 'white', nova_adesao: 'white',
    formulario_contacto: 'white',
  } as Record<string, string>)[type] ?? 'cream';
}
export function pageParagraphs(text?: string): string[] {
  return (text ?? '').split(/\n\s*\n/).map(paragraph => paragraph.trim()).filter(Boolean);
}
export function visibleBoardMembers(members: unknown): BoardMember[] {
  return Array.isArray(members) ? members.filter((member): member is BoardMember =>
    member && typeof member === 'object' && typeof member.name === 'string' && member.name.trim() !== '' && member.visible !== false) : [];
}
export function boardInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words.at(-1)![0] : words[0]?.[0] ?? '').toLocaleUpperCase('pt-PT');
}
