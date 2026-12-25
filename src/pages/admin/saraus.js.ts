import type { APIRoute } from 'astro';
import source from '../../lib/saraus.js?raw';

// O editor é carregado diretamente de public/admin, fora do bundle do Astro.
export const GET: APIRoute = () => new Response(source, {
  headers: { 'Content-Type': 'application/javascript; charset=utf-8' },
});
