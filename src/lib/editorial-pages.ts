type PageComponent = typeof import('../components/pages/clube.astro').default;

const components = import.meta.glob<PageComponent>('../components/pages/*.astro', {
  eager: true,
  import: 'default',
});

export const editorialPages = Object.entries(components).map(([file, Page]) => ({
  id: file.split('/').at(-1)!.replace(/\.astro$/, ''),
  Page,
}));
