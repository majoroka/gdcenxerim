import { realpath, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import sharp from 'sharp';

/**
 * O sharp devolve o EXIF em bruto. Ler apenas o apontador ExifIFD e
 * DateTimeOriginal, sem confundir a data de edição do ficheiro com a de captura.
 * @param {import('sharp').Metadata['exif']} [exif]
 * @returns {string | undefined}
 */
export function captureDate(exif) {
  if (!exif) return;
  const tiff = exif.toString('latin1', 0, 6) === 'Exif\0\0' ? exif.subarray(6) : exif;
  const order = tiff.toString('latin1', 0, 2);
  if (tiff.length < 8 || (order !== 'II' && order !== 'MM')) return;
  const little = order === 'II';
  const u16 = i => little ? tiff.readUInt16LE(i) : tiff.readUInt16BE(i);
  const u32 = i => little ? tiff.readUInt32LE(i) : tiff.readUInt32BE(i);
  if (u16(2) !== 42) return;
  function offsetOf(directory, tag, type, size) {
    if (directory < 8 || directory + 2 > tiff.length) return;
    const count = u16(directory);
    const end = directory + 2 + count * 12;
    if (end > tiff.length) return;
    for (let i = directory + 2; i < end; i += 12) {
      if (u16(i) === tag && u16(i + 2) === type && u32(i + 4) === size) return u32(i + 8);
    }
  }
  const sub = offsetOf(u32(4), 0x8769, 4, 1);
  if (!sub) return;
  const offset = offsetOf(sub, 0x9003, 2, 20);
  if (!offset || offset + 20 > tiff.length || tiff[offset + 19] !== 0) return;
  const value = tiff.toString('latin1', offset, offset + 19);
  const parts = /^(\d{4}):(\d{2}):(\d{2}) (\d{2}:\d{2}:\d{2})$/.exec(value);
  if (!parts || parts[1] === '0000') return;
  const iso = `${parts[1]}-${parts[2]}-${parts[3]}T${parts[4]}`;
  // Validar o calendário sem adaptar a hora da câmara ao fuso do servidor.
  const date = new Date(iso + 'Z');
  if (Number.isFinite(date.getTime()) && date.toISOString().startsWith(iso)) return iso;
}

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
