type Layout = {
  same_mobile?: boolean;
  fit_desktop?: 'cover' | 'contain'; fit_mobile?: 'cover' | 'contain';
  vertical_desktop?: 'top' | 'center' | 'bottom'; vertical_mobile?: 'top' | 'center' | 'bottom';
  align_desktop?: 'left' | 'center' | 'right'; align_mobile?: 'left' | 'center' | 'right';
  title_size_desktop?: number | 'auto'; title_size_mobile?: number | 'auto';
  text_size_desktop?: number | 'auto'; text_size_mobile?: number | 'auto';
};
type Key = Exclude<keyof Layout, 'same_mobile'>;
type Source = Partial<Record<Key, string | number>> & { hero_layout?: Layout | null };
export function resolveHeroLayout(data: Source) {
  const layout = data.hero_layout;
  const value = (key: Key) => {
    const result = layout && Object.hasOwn(layout, key) ? layout[key] : data[key];
    return result === 'auto' ? undefined : result;
  };
  const mobile = (name: 'fit' | 'vertical' | 'align' | 'title_size' | 'text_size') => {
    const result = value(`${name}_${layout?.same_mobile ? 'desktop' : 'mobile'}` as Key);
    if (layout?.same_mobile && typeof result === 'number') {
      if (name === 'title_size') return Math.min(72, Math.max(20, result));
      if (name === 'text_size') return Math.min(30, Math.max(14, result));
    }
    return result;
  };
  return {
    fit_desktop: value('fit_desktop') || 'cover', fit_mobile: mobile('fit') || 'cover',
    vertical_desktop: value('vertical_desktop') || 'top', vertical_mobile: mobile('vertical') || 'top',
    align_desktop: value('align_desktop') || 'left', align_mobile: mobile('align') || 'left',
    title_size_desktop: value('title_size_desktop'), title_size_mobile: mobile('title_size'),
    text_size_desktop: value('text_size_desktop'), text_size_mobile: mobile('text_size'),
  };
}
