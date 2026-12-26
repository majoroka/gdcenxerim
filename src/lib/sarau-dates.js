import { realpath, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import sharp from 'sharp';
import { captureDate } from './photo-exif.js';
export { captureDate } from './photo-exif.js';

/**
 * Apenas para compilação. As chaves são os caminhos originais das imagens.
 * @param {string[]} paths
 * @returns {Promise<Record<string, string>>}
 */
export async function sarauDates(paths) {
  const dates = {};
  const root = resolve('public/uploads');
  for (const path of new Set(paths)) {
    if (typeof path !== 'string' || !path.startsWith('/uploads/')) continue;
    try {
      const local = decodeURIComponent(path.slice('/uploads/'.length));
      if (!/\.(?:jpe?g|webp|png|avif|heic|tiff?)$/i.test(local) || /[\\?#\0]/.test(local)) continue;
      if (local.split('/').some(part => !part || part === '.' || part === '..')) continue;
      const file = await realpath(resolve(root, local));
      if (!file.startsWith(root + sep) || !(await stat(file)).isFile()) continue;
      const date = captureDate((await sharp(file).metadata()).exif);
      if (date) dates[path] = date;
    } catch {
      // Sem data válida ou imagem acessível, a galeria ordena pelo nome.
    }
  }
  return dates;
}
