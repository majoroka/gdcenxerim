import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { captureDate, minimalExif, photoInfo, withCaptureDate } from '../src/lib/photo-exif.js';

const date = '2026-06-19T21:24:57';
test('EXIF mínimo recupera a data de captura', () => {
  assert.equal(captureDate(minimalExif(date)), date);
  assert.throws(() => minimalExif('2026-02-31T12:00:00'));
});

for (const format of ['jpeg', 'png', 'webp']) {
  test('Data EXIF compatível com Sharp sem alteração dos píxeis: ' + format, async () => {
    const bytes = await sharp({create:{width:137,height:81,channels:3,background:'#397daa'}}).toFormat(format).toBuffer();
    const saved = withCaptureDate(bytes, date, 137, 81);
    assert.equal(photoInfo(saved).date, date);
    const info = await sharp(saved).metadata();
    assert.equal(captureDate(info.exif), date);
    assert.deepEqual(await sharp(saved).raw().toBuffer(), await sharp(bytes).raw().toBuffer());
  });
}

test('WebP transparente conserva a transparência e a data', async () => {
  const bytes = await sharp({create:{width:137,height:81,channels:4,background:{r:22,g:50,b:90,alpha:0.4}}}).webp({lossless:true}).toBuffer();
  const saved = withCaptureDate(bytes, date, 137, 81);
  assert.equal(captureDate((await sharp(saved).metadata()).exif), date);
  assert.deepEqual(await sharp(saved).raw().toBuffer(), await sharp(bytes).raw().toBuffer());
});
