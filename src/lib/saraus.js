/** @typedef {{ title: string, date: string, visible?: boolean, cover?: string, photos: string[], order?: string }} SarauAlbum */

const byName = new Intl.Collator('pt-PT', { numeric: true, sensitivity: 'base' });
const displayDate = new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'long', timeZone: 'UTC' });

/** @param {unknown} value */
export function sarauLimit(value) {
  return typeof value === 'number' && Number.isInteger(value) ? Math.min(6, Math.max(1, value)) : 3;
}

/** @param {string} path */
function fileName(path) {
  const name = path.split('/').pop() || '';
  try { return decodeURIComponent(name); } catch { return name; }
}

/**
 * A mesma seleção e ordenação no site e na pré-visualização.
 * @param {SarauAlbum[] | undefined} albums
 * @param {Record<string, string>} [dates] Data de captura ou a sua posição relativa.
 * @param {(url: string) => string | undefined} [draftName] Apenas no Sveltia, para imagens por guardar.
 */
export function sarauAlbums(albums, dates = {}, draftName) {
  if (!Array.isArray(albums)) return [];
  const names = new Map();
  function imagePath(value) {
    if (typeof value !== 'string') return '';
    const path = value.trim();
    if (path.startsWith('blob:')) {
      const name = draftName?.(path);
      if (!name) return '';
      names.set(path, name);
    } else {
      if (!/^(?:\/(?![/\\])|https:\/\/)[^\r\n\t]+$/i.test(path)) return '';
      names.set(path, fileName(path));
    }
    return path;
  }
  const result = [];
  for (const album of albums) {
    if (!album || album.visible === false || !Array.isArray(album.photos)) continue;
    const title = typeof album.title === 'string' ? album.title.trim() : '';
    const date = album.date;
    if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    const day = new Date(date + 'T00:00:00Z');
    if (!Number.isFinite(day.getTime()) || !day.toISOString().startsWith(date)) continue;
    const photos = [...new Set(album.photos.map(imagePath).filter(Boolean))];
    if (!photos.length) continue;
    if (album.order !== 'manual') {
      photos.sort((a, b) => {
        const timeA = dates[a] || '';
        const timeB = dates[b] || '';
        if (timeA && timeB && timeA !== timeB) return timeA < timeB ? -1 : 1;
        if (!!timeA !== !!timeB) return timeA ? -1 : 1;
        return byName.compare(names.get(a), names.get(b));
      });
    }
    result.push({
      title, date, year: date.slice(0, 4), day: displayDate.format(day),
      cover: imagePath(album.cover) || photos[0], photos,
      count: photos.length === 1 ? '1 fotografia' : photos.length + ' fotografias',
    });
  }
  return result.sort((a, b) => b.date.localeCompare(a.date) || byName.compare(a.title, b.title));
}
