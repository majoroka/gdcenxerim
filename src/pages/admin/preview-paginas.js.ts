import type { APIRoute } from 'astro';
import { editorialPages } from '../../lib/editorial-pages';

export const GET: APIRoute = () =>
  new Response(`${JSON.stringify(editorialPages.map(({ id }) => id))}.forEach(registerEditorialPagePreview);\n`, {
    headers: { 'Content-Type': 'application/javascript; charset=utf-8' },
  });
