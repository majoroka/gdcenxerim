import assert from 'node:assert/strict';
import test from 'node:test';
import { captureDate, sarauDates } from '../src/lib/sarau-dates.js';

// Dois diretórios TIFF com uma entrada cada. Não cria nem altera fotografias.
function fixture(value, endian = 'LE') {
  const data = Buffer.alloc(64);
  const u16 = data['writeUInt16' + endian].bind(data);
  const u32 = data['writeUInt32' + endian].bind(data);
  data.write(endian === 'LE' ? 'II' : 'MM');
  u16(42, 2);
  u32(8, 4);
  u16(1, 8);
  u16(0x8769, 10);
  u16(4, 12);
  u32(1, 14);
  u32(26, 18);
  u16(1, 26);
  u16(0x9003, 28);
  u16(2, 30);
  u32(20, 32);
  u32(44, 36);
  data.write(value, 44);
  return data;
}

test('data de captura conserva a hora local e aceita ambas as ordens TIFF', () => {
  const value = '2024:02:29 21:05:07';
  const expected = '2024-02-29T21:05:07';
  assert.equal(captureDate(fixture(value, 'BE')), expected);
  assert.equal(captureDate(Buffer.concat([Buffer.from('Exif\0\0'), fixture(value)])), expected);
});

test('ignora datas inválidas, data de digitalização e EXIF truncado', () => {
  assert.equal(captureDate(), undefined);
  for (const value of ['2025:02:29 10:00:00', '2025:01:01 26:00:00', '0000:00:00 00:00:00']) {
    assert.equal(captureDate(fixture(value)), undefined);
  }
  const data = fixture('2025:03:02 11:15:00');
  for (let n = 0; n < data.length; n++) assert.equal(captureDate(data.subarray(0, n)), undefined);
  data.writeUInt16LE(0x9004, 28);
  assert.equal(captureDate(data), undefined);
  data.writeUInt32LE(0xffffffff, 18);
  assert.equal(captureDate(data), undefined);
});

test('ignora endereços externos, caminhos impróprios e fotos inexistentes', async () => {
  assert.deepEqual(await sarauDates([
    '/uploads/%2E%2E/teste.jpg', '/uploads/..%5Cteste.jpg', '/uploads/fora%00.jpg',
    '/uploads/%XX.jpg', '/uploads/foto.svg', '/uploads/ficheiro-ausente.jpg',
    '//example.org/uploads/externa.jpg', 'https://example.org/externa.jpg', undefined,
  ]), {});
});
