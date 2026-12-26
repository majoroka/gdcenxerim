import { photoInfo, withCaptureDate } from './photo-exif.js';

export const photoProfiles = {
  gallery: { max: 1920, quality: 82 },
  hero: { max: 2560, quality: 85 },
  'hero-mobile': { max: 1800, quality: 85 },
  news: { max: 1200, quality: 82 },
  section: { max: 1600, quality: 82 },
  person: { max: 800, quality: 85 },
};

function decodeImage(file) {
  if (typeof createImageBitmap === 'function') {
    return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => decodeElement(file));
  }
  return decodeElement(file);
}
async function decodeElement(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } finally { URL.revokeObjectURL(url); }
}

function encode(canvas, format, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Não foi possível codificar a fotografia.')), format, quality / 100);
  });
}

// Compressão inteiramente no navegador. Nenhuma imagem é enviada a serviços externos.
export async function optimizePhoto(file, profile = photoProfiles.gallery) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const info = photoInfo(bytes);
  const base = { sourceBytes: file.size, date: info.date, optimized: false, file };
  if (!info.format || info.animated) return { ...base, reason: 'Formato ou animação mantidos.' };
  let source;
  try {
    source = await decodeImage(file);
    const width = source.naturalWidth || source.width, height = source.naturalHeight || source.height;
    if (!width || !height) throw new Error('Dimensões inválidas.');
    const scale = Math.min(1, profile.max / Math.max(width, height));
    const outWidth = Math.max(1, Math.round(width * scale)), outHeight = Math.max(1, Math.round(height * scale));
    const dimensions = { width, height, outWidth: width, outHeight: height };
    if (scale === 1 && file.size <= 180000) return { ...base, ...dimensions, reason: 'Já está leve; mantida sem compressão adicional.' };
    const canvas = document.createElement('canvas');
    canvas.width = outWidth; canvas.height = outHeight;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, 0, 0, outWidth, outHeight);
    let blob = await encode(canvas, 'image/webp', profile.quality);
    // O Safari pode não codificar WebP. JPEG para originais JPEG, PNG para imagens com possível transparência.
    if (blob.type !== 'image/webp' && info.format === 'jpeg') blob = await encode(canvas, 'image/jpeg', Math.max(85, profile.quality));
    const encoded = withCaptureDate(new Uint8Array(await blob.arrayBuffer()), info.date, outWidth, outHeight);
    if (info.date && photoInfo(encoded).date !== info.date) throw new Error('A data de captura não foi preservada.');
    if (encoded.length >= file.size) return { ...base, ...dimensions, reason: 'O original já é menor; mantido intacto.' };
    const mime = blob.type;
    const extension = mime === 'image/webp' ? 'webp' : mime === 'image/jpeg' ? 'jpg' : 'png';
    const name = file.name.replace(/\.[^.]+$/, '') + '.' + extension;
    return { ...base, width, height, outWidth, outHeight, optimized: true,
      file: new File([encoded], name, { type: mime, lastModified: file.lastModified }) };
  } catch (error) {
    console.warn('Otimização de fotografia interrompida:', error);
    // Se o formato/descodificação/metadados não forem seguros, não perder o original.
    return { ...base, reason: 'Não foi possível otimizar com segurança; mantido o ficheiro original.' };
  } finally {
    source?.close?.();
  }
}
