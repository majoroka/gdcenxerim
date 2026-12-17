export function heroImage(value?: string | null): string {
  const image = value?.trim() || '';
  return /^(?:\/(?![/\\])|https:\/\/)/i.test(image) ? image : '';
}

export function heroOverlay(value?: number | null): number {
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value as number)) / 100 : 0.75;
}

export function heroFit(value?: string | null): 'cover' | 'contain' {
  return value === 'contain' ? 'contain' : 'cover';
}
