import type { APIRoute } from 'astro';
import source from '../../lib/photo-exif.js?raw';
export const GET: APIRoute = () => new Response(source, {
  headers: { 'Content-Type': 'application/javascript; charset=utf-8' },
});
