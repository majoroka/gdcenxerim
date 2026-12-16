export interface PartnerData {
  title?: string;
  logo?: string;
  active?: boolean;
  show_name?: boolean;
  order?: number;
}

export function partnerShowsName(partner: PartnerData): boolean {
  return partner.show_name !== false && Boolean(partner.title?.trim());
}

export function partnerIsVisible(partner: PartnerData): boolean {
  return partner.active !== false && Boolean(partner.logo?.trim() || partnerShowsName(partner));
}

export function partnerImageAlt(partner: PartnerData): string {
  if (partnerShowsName(partner)) return '';
  return partner.title?.trim() || 'Logótipo de patrocinador';
}

export function comparePartners(a: { id: string; data: PartnerData }, b: { id: string; data: PartnerData }): number {
  return (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
    (a.data.title?.trim() || a.id).localeCompare(b.data.title?.trim() || b.id, 'pt');
}
