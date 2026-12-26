import { sarauAlbums, type SarauAlbum } from './saraus.js';
import { sarauDates } from './sarau-dates.js';

const entries = import.meta.glob<SarauAlbum>('/src/data/saraus/*/*/index.json', { eager: true, import: 'default' });
const rows = Object.entries(entries).flatMap(([path, album]) => {
  const id = /^\/src\/data\/saraus\/(\d{4}\/[\p{L}\p{M}\p{N}_-]+)\/index\.json$/u.exec(path)?.[1];
  return id ? [{ id, album }] : [];
});
const dates = sarauDates(rows.flatMap(({ album }) => Array.isArray(album.photos) ? album.photos : []));

export async function publishedSaraus() {
  const metadata = await dates;
  return rows.flatMap(({ id, album }) => sarauAlbums([album], metadata).map(item => ({ ...item, id })))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'pt-PT'));
}

export type PublishedSarau = Awaited<ReturnType<typeof publishedSaraus>>[number];
export const sarauArchivePath = '/atividades/ginastica/saraus/';
export function sarauPath(id: string) {
  return sarauArchivePath + id.split('/').map(encodeURIComponent).join('/') + '/';
}

export async function previewSarauOrder() {
  const metadata = await dates;
  const ranks = new Map([...new Set(Object.values(metadata))].sort().map((date, index) => [date, String(index).padStart(8, '0')]));
  return Object.fromEntries(Object.entries(metadata).map(([file, date]) => [file, ranks.get(date)]));
}
