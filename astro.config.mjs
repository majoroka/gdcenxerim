import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// O Sveltia só apresenta uma árvore de pastas para caminhos fixos.
// Os novos carregamentos são encaminhados pelos campos de cada sarau;
// a compilação acrescenta os atalhos de consulta por ano à biblioteca.
const sarauYearFolders = {
  name: 'sarau-year-folders',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const years = new Set([String(new Date().getFullYear())]);
      for (const relative of ['./src/data/saraus/', './public/uploads/saraus/']) {
        const path = fileURLToPath(new URL(relative, import.meta.url));
        const entries = await readdir(path, { withFileTypes: true }).catch(error => {
          if (error.code === 'ENOENT') return [];
          throw error;
        });
        for (const entry of entries) if (entry.isDirectory() && /^\d{4}$/.test(entry.name)) years.add(entry.name);
      }
      const lines = [...years].sort().reverse().map(year =>
        '  - {name: saraus-' + year + ', label: "Saraus · ' + year + '", media_folder: public/uploads/saraus/' + year + ', public_folder: /uploads/saraus/' + year + '}');
      const file = new URL('admin/config.yml', dir);
      const config = await readFile(file, 'utf8');
      const marker = '# saraus-anos: os atalhos da biblioteca são gerados na compilação.';
      if (!config.includes(marker)) throw new Error('Marcador da biblioteca de saraus não encontrado.');
      await writeFile(file, config.replace(marker, ['asset_collections:', ...lines].join('\n')));
    },
  },
};

export default defineConfig({
  integrations: [sarauYearFolders],
  output: 'static',
  site: 'https://gdcenxerim.pages.dev'
});
