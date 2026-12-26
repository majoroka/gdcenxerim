// EXIF mínimo: preserva apenas DateTimeOriginal, sem GPS ou dados da câmara.
const ascii = (bytes, start, end) => String.fromCharCode(...bytes.subarray(start, end));
const text = value => new TextEncoder().encode(value);
const view = data => new DataView(data.buffer, data.byteOffset, data.byteLength);
const concat = parts => {
  const out = new Uint8Array(parts.reduce((size, p) => size + p.byteLength, 0));
  let offset = 0;
  for (const part of parts) { out.set(part, offset); offset += part.byteLength; }
  return out;
};

/** @param {Uint8Array | undefined} exif */
export function captureDate(exif) {
  if (!exif) return;
  const tiff = ascii(exif, 0, 6) === 'Exif\0\0' ? exif.subarray(6) : exif;
  const order = ascii(tiff, 0, 2);
  if (tiff.length < 8 || !['II', 'MM'].includes(order)) return;
  const dv = view(tiff), little = order === 'II';
  const u16 = i => dv.getUint16(i, little);
  const u32 = i => dv.getUint32(i, little);
  if (u16(2) !== 42) return;
  function offsetOf(directory, tag, type, size) {
    if (directory < 8 || directory + 2 > tiff.length) return;
    const end = directory + 2 + u16(directory) * 12;
    if (end > tiff.length) return;
    for (let i = directory + 2; i < end; i += 12) {
      if (u16(i) === tag && u16(i + 2) === type && u32(i + 4) === size) return u32(i + 8);
    }
  }
  const sub = offsetOf(u32(4), 0x8769, 4, 1);
  if (!sub) return;
  const offset = offsetOf(sub, 0x9003, 2, 20);
  if (!offset || offset + 20 > tiff.length || tiff[offset + 19] !== 0) return;
  const match = /^(\d{4}):(\d{2}):(\d{2}) (\d{2}:\d{2}:\d{2})$/.exec(ascii(tiff, offset, offset + 19));
  if (!match || match[1] === '0000') return;
  const iso = `${match[1]}-${match[2]}-${match[3]}T${match[4]}`;
  const date = new Date(iso + 'Z');
  if (Number.isFinite(date.getTime()) && date.toISOString().startsWith(iso)) return iso;
}

/** @param {string} iso Data de captura sem conversão de fuso. */
export function minimalExif(iso) {
  const date = new Date(iso + 'Z');
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(iso) ||
      !Number.isFinite(date.getTime()) || !date.toISOString().startsWith(iso)) throw new Error('Data EXIF inválida.');
  const data = new Uint8Array(64), dv = view(data);
  const u16 = (i, n) => dv.setUint16(i, n, true);
  const u32 = (i, n) => dv.setUint32(i, n, true);
  data.set(text('II')); u16(2, 42); u32(4, 8);
  u16(8, 1); u16(10, 0x8769); u16(12, 4); u32(14, 1); u32(18, 26);
  u16(26, 1); u16(28, 0x9003); u16(30, 2); u32(32, 20); u32(36, 44);
  data.set(text(iso.slice(0, 10).replaceAll('-', ':') + ' ' + iso.slice(11) + '\0'), 44);
  return data;
}

// JPEG APP1, PNG eXIf e WebP EXIF: lê sem decodificar os píxeis.
/** @param {Uint8Array} data */
export function photoInfo(data) {
  const dv = view(data);
  if (data[0] === 255 && data[1] === 216) {
    let date;
    for (let i = 2; i + 4 <= data.length;) {
      if (data[i++] !== 255) break;
      while (data[i] === 255) i++;
      const marker = data[i++];
      if (marker === 0xda || marker === 0xd9 || i + 2 > data.length) break;
      const size = dv.getUint16(i);
      if (size < 2 || i + size > data.length) break;
      if (marker === 0xe1 && ascii(data, i + 2, i + 8) === 'Exif\0\0') {
        date ??= captureDate(data.subarray(i + 2, i + size));
      }
      i += size;
    }
    return { format: 'jpeg', date, animated: false };
  }
  if (ascii(data, 0, 4) === 'RIFF' && ascii(data, 8, 12) === 'WEBP') {
    let date, animated = false;
    for (let i = 12; i + 8 <= data.length;) {
      const kind = ascii(data, i, i + 4), size = dv.getUint32(i + 4, true);
      if (i + 8 + size > data.length) break;
      if (kind === 'EXIF') date ??= captureDate(data.subarray(i + 8, i + 8 + size));
      if (kind === 'ANIM' || kind === 'ANMF' || (kind === 'VP8X' && (data[i + 8] & 2))) animated = true;
      i += 8 + size + (size & 1);
    }
    return { format: 'webp', date, animated };
  }
  if (data[0] === 137 && ascii(data, 1, 4) === 'PNG' && data[4] === 13 && data[5] === 10 && data[6] === 26 && data[7] === 10) {
    let date, animated = false;
    for (let i = 8; i + 12 <= data.length;) {
      const size = dv.getUint32(i), kind = ascii(data, i + 4, i + 8);
      if (i + 12 + size > data.length) break;
      if (kind === 'eXIf') date ??= captureDate(data.subarray(i + 8, i + 8 + size));
      if (kind === 'acTL') animated = true;
      i += 12 + size;
    }
    return { format: 'png', date, animated };
  }
  return { format: undefined, date: undefined, animated: false };
}

function riffChunk(kind, bytes) {
  const out = new Uint8Array(8 + bytes.length + (bytes.length & 1));
  out.set(text(kind)); view(out).setUint32(4, bytes.length, true);
  out.set(bytes, 8);
  return out;
}

function crc32(bytes) {
  let crc = -1;
  for (const byte of bytes) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ -1) >>> 0;
}

/** Acrescenta a data EXIF a uma imagem recém-codificada, sem tocar nos píxeis. */
export function withCaptureDate(data, iso, width, height) {
  if (!iso) return data;
  const exif = minimalExif(iso), info = photoInfo(data);
  if (info.animated || !info.format || info.date) throw new Error('Formato inesperado na codificação.');
  if (info.format === 'jpeg') {
    const payload = concat([text('Exif\0\0'), exif]);
    const marker = new Uint8Array([255, 225, 0, 0]);
    view(marker).setUint16(2, payload.length + 2);
    return concat([data.subarray(0, 2), marker, payload, data.subarray(2)]);
  }
  if (info.format === 'png') {
    const n = view(data).getUint32(8), afterHeader = 8 + 12 + n;
    if (afterHeader > data.length || ascii(data, 12, 16) !== 'IHDR') throw new Error('PNG inválido.');
    const block = new Uint8Array(12 + exif.length);
    view(block).setUint32(0, exif.length);
    block.set(text('eXIf'), 4); block.set(exif, 8);
    view(block).setUint32(8 + exif.length, crc32(block.subarray(4, 8 + exif.length)));
    return concat([data.subarray(0, afterHeader), block, data.subarray(afterHeader)]);
  }
  const chunks = [], dv = view(data);
  let extended = false, alpha = false;
  for (let i = 12; i + 8 <= data.length;) {
    const kind = ascii(data, i, i + 4), size = dv.getUint32(i + 4, true);
    const end = i + 8 + size + (size & 1);
    if (end > data.length) throw new Error('WebP inválido.');
    if (kind === 'VP8X') {
      if (size !== 10) throw new Error('Cabeçalho WebP inválido.');
      const bytes = data.slice(i + 8, i + 18); bytes[0] |= 8;
      chunks.push(riffChunk(kind, bytes)); extended = true;
    } else if (kind !== 'EXIF') {
      if (kind === 'VP8L' && size >= 5 && (dv.getUint32(i + 9, true) & 0x10000000)) alpha = true;
      if (kind === 'ALPH') alpha = true;
      chunks.push(data.subarray(i, end));
    }
    i = end;
  }
  if (!extended) {
    const bytes = new Uint8Array(10), h = view(bytes);
    bytes[0] = 8 | (alpha ? 16 : 0);
    if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width > 0x1000000 || height > 0x1000000) throw new Error('Dimensões WebP inválidas.');
    h.setUint32(4, width - 1, true);
    const y = height - 1;
    bytes[7] = y & 255; bytes[8] = (y >> 8) & 255; bytes[9] = (y >> 16) & 255;
    chunks.unshift(riffChunk('VP8X', bytes));
  }
  chunks.push(riffChunk('EXIF', exif));
  const result = concat([data.subarray(0, 12), ...chunks]);
  view(result).setUint32(4, result.length - 8, true);
  return result;
}
