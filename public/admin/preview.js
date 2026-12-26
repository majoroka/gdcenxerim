/* global CMS, createClass, h, fitClubIdentity */
function previewImage(path, getAsset) {
  if (!path) return '';

  try {
    const url = new URL(getAsset(path)?.url || path, window.location.origin);
    if (url.protocol === 'https:' || url.protocol === 'http:' ||
      (url.protocol === 'blob:' && url.origin === window.location.origin)) return url.href;
  } catch {
    // An incomplete image URL can be present while editing.
  }
  return '';
}

// Keep in sync with resolveHeroColors in src/lib/home-sections.ts.
function resolveHeroColors(value) {
  const accent = typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : '#eebf62';
  const [r, g, b] = [1, 3, 5].map(i => {
    const channel = parseInt(accent.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const ink = accent === '#eebf62' ? '#17263a' : luminance > 0.179 ? '#000000' : '#ffffff';
  return { accent, ink };
}

function updateSlide(slide, data, image, mobileImage) {
  const colors = resolveHeroColors(data.get('button_color'));
  slide.style.setProperty('--hero-accent', colors.accent);
  slide.style.setProperty('--hero-button-ink', colors.ink);
  for (const [property, url] of [['--slide-image-desktop', image], ['--slide-image-mobile', mobileImage]]) {
    if (url) slide.style.setProperty(property, `url(${JSON.stringify(url)})`);
    else slide.style.removeProperty(property);
  }
  for (const [field, fallback] of [
    ['fit_desktop', 'cover'], ['fit_mobile', 'cover'],
    ['vertical_desktop', 'top'], ['vertical_mobile', 'top'],
    ['align_desktop', 'left'], ['align_mobile', 'left'],
  ]) {
    slide.setAttribute('data-' + field.replaceAll('_', '-'), data.get(field) || fallback);
  }
  for (const field of ['title_size_desktop', 'title_size_mobile', 'text_size_desktop', 'text_size_mobile']) {
    updateSize(slide, '--' + field.replaceAll('_', '-'), data.get(field));
  }
  slide.querySelector('h1').textContent = data.get('title') || 'Título do destaque';

  const summary = slide.querySelector('.slide-summary');
  summary.textContent = data.get('summary') || '';
  summary.hidden = !summary.textContent;

  const button = slide.querySelector('.button');
  button.textContent = data.get('button_label') || '';
  button.parentElement.hidden = !button.textContent;
}

function updateSize(element, property, size) {
  if (Number.isFinite(size)) {
    element.style.setProperty(property, `${size}px`);
  } else {
    element.style.removeProperty(property);
  }
}

function updateIdentity(header, data, logo) {
  header.dataset.theme = data.get('theme') === 'light' ? 'light' : 'dark';
  const image = header.querySelector('.club-logo');
  image.hidden = !logo;
  if (logo && image.getAttribute('src') !== logo) image.src = logo;
  const brand = header.querySelector('.brand');
  updateSize(brand, '--club-logo-size', data.get('logo_size'));
  updateSize(brand, '--club-logo-size-mobile', data.get('logo_size_mobile'));
  header.querySelector('.brand-mark').hidden = Boolean(logo);
  header.querySelector('.club-name').textContent = data.get('title') || '';
  const brandText = header.querySelector('.brand-text');
  brandText.classList.toggle('regular', data.get('weight') === 'Normal');
  brandText.classList.toggle('identity-centered', data.get('text_alignment') === 'center');
  updateSize(brandText, '--name-size', data.get('title_size'));
  updateSize(brandText, '--name-size-mobile', data.get('title_size_mobile'));
  updateSize(brandText, '--tagline-size', data.get('tagline_size'));
  updateSize(brandText, '--tagline-size-mobile', data.get('tagline_size_mobile'));
  updateSize(brandText, '--subtitle-size', data.get('subtitle_size'));
  updateSize(brandText, '--subtitle-size-mobile', data.get('subtitle_size_mobile'));
  const weights = { Normal: 400, Médio: 500, Seminegrito: 600, Negrito: 700 };
  brandText.style.setProperty('--name-weight', weights[data.get('weight')] ?? 700);
  brandText.style.setProperty('--tagline-weight', weights[data.get('tagline_weight')] ?? 400);
  brandText.style.setProperty('--subtitle-weight', weights[data.get('subtitle_weight')] ?? 400);
  brandText.style.setProperty('--subtitle-weight-mobile', weights[data.get('subtitle_weight_mobile')] ?? 400);
  const tagline = header.querySelector('.club-tagline');
  tagline.textContent = data.get('tagline') || '';
  tagline.hidden = !tagline.textContent;
  tagline.classList.toggle('uppercase', Boolean(data.get('uppercase')));
  const subtitle = header.querySelector('.club-subtitle');
  subtitle.textContent = typeof data.get('subtitle') === 'string' ? data.get('subtitle').trim() : '';
  subtitle.hidden = !subtitle.textContent;
  brandText.classList.toggle('has-subtitle', !subtitle.hidden);
  if (subtitle.hidden) for (const line of brandText.children) line.style.removeProperty('--identity-fit');
}

function updateMenu(header, data, openMenu) {
  const nav = header.querySelector('.main-nav');
  const button = header.querySelector('.nav-toggle');
  const links = [];

  for (const item of data.get('items') ?? []) {
    if (item.get('visible') === false) continue;
    const text = item.get('label')?.trim();
    const href = item.get('href')?.trim();
    if (!text || !href || !/^(?:\/(?![/\\])\S*|https:\/\/[^/\s]\S*)$/.test(href)) continue;

    const link = header.ownerDocument.createElement('a');
    link.textContent = text;
    link.setAttribute('href', href);
    link.classList.toggle('account-link', Boolean(item.get('highlight')));
    if (href === '/') {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
    links.push(link);
  }

  nav.replaceChildren(...links);
  nav.hidden = button.hidden = links.length === 0;
  const expanded = openMenu && links.length > 0;
  nav.classList.toggle('open', expanded);
  const letterCase = data.get('letter_case');
  nav.classList.toggle('menu-uppercase', letterCase === 'uppercase');
  nav.classList.toggle('menu-lowercase', letterCase === 'lowercase');
  nav.classList.toggle('menu-sentence-case', letterCase === 'sentence');
  button.setAttribute('aria-expanded', String(expanded));
  button.setAttribute('aria-label', expanded ? 'Fechar menu' : 'Abrir menu');
  updateSize(nav, '--menu-font-size', data.get('font_size'));
  updateSize(nav, '--menu-gap-desktop', data.get('item_gap'));
  updateSize(nav, '--menu-gap-mobile', data.get('item_gap_mobile'));
  const weights = { Normal: 400, Médio: 500, Seminegrito: 600, Negrito: 700 };
  nav.style.setProperty('--menu-font-weight', weights[data.get('font_weight')] ?? 500);
}

const PreviewFrame = createClass({
  componentDidMount() {
    this.observer = new ResizeObserver(this.fit);
    this.observer.observe(this.container);
  },
  componentWillUnmount() {
    this.observer?.disconnect();
  },
  componentDidUpdate() {
    this.updatePreview();
  },
  previewElement() {
    return this.frame?.contentDocument?.querySelector(this.props.selector);
  },
  fit() {
    if (!this.container || !this.frame) return;
    const scale = Math.min(1, this.container.clientWidth / this.props.width);
    const element = this.previewElement();
    // Os mesmos ajustes de largura aplicam-se também às pré-visualizações de páginas.
    if (element && typeof fitClubIdentity === 'function') {
      fitClubIdentity(element.matches('.site-header') ? element : element.querySelector('.site-header'));
    }
    const openNav = this.props.openMenu && element?.querySelector('.main-nav.open');
    const menuBottom = openNav ? openNav.offsetTop + openNav.offsetHeight : 0;
    const height = Math.max(element?.offsetHeight || this.props.height, menuBottom);
    this.frame.style.height = height + 'px';
    this.frame.style.transform = 'scale(' + scale + ')';
    this.container.style.height = Math.ceil(height * scale) + 'px';
  },
  loadPreview() {
    const element = this.previewElement();
    this.observer?.disconnect();
    if (this.container) this.observer?.observe(this.container);
    if (element) {
      this.observer?.observe(element);
      const nav = element.querySelector('.main-nav');
      if (this.props.openMenu && nav) this.observer?.observe(nav);
    }
    this.updatePreview();
    this.frame?.contentDocument?.fonts?.ready.then(() => this.fit());
  },
  updatePreview() {
    const element = this.previewElement();
    if (!element) return;
    this.props.update(element, this.props.openMenu);
    this.fit();
  },
  render() {
    const { label, width, height, src } = this.props;
    return h('section', null,
      h('h3', null, `${label} · ${width} px`),
      h('div', { ref: el => { this.container = el; }, style: { overflow: 'hidden' } },
        h('iframe', {
          ref: el => { this.frame = el; }, title: label, tabIndex: -1,
          src, onLoad: this.loadPreview, sandbox: this.props.sandbox,
          style: { display: 'block', width, height, maxWidth: 'none', border: 0, transformOrigin: 'top left', pointerEvents: 'none' }
        })
      )
    );
  }
});

function previewDevices({ src, selector, update, desktopHeight, mobileHeight, showMobileMenu = false, note }) {
  return h('div', { style: { padding: '0 12px', fontFamily: 'sans-serif' } },
    note ? h('p', { role: 'status' }, note) : null,
    h(PreviewFrame, { label: 'Computador', width: 1280, height: desktopHeight, src, selector, update }),
    h(PreviewFrame, { label: 'Telemóvel', width: 375, height: mobileHeight, src, selector, update, openMenu: showMobileMenu })
  );
}

function previewHeader(update, showMobileMenu = false) {
  return previewDevices({ src: '/admin/preview-cabecalho/', selector: '.site-header', update,
    desktopHeight: 82, mobileHeight: 70, showMobileMenu });
}

function resolvePreviewHero(data) {
  const layout = data.get('hero_layout');
  if (layout && typeof layout.get === 'function') {
    const original = data;
    for (const name of ['fit', 'vertical', 'align', 'title_size', 'text_size']) {
      for (const device of ['desktop', 'mobile']) {
        const source = device === 'mobile' && layout.get('same_mobile') ? 'desktop' : device;
        const key = name + '_' + source;
        let value = layout.has(key) ? layout.get(key) : original.get(key);
        if (value === 'auto') value = undefined;
        if (device === 'mobile' && layout.get('same_mobile') && typeof value === 'number') {
          if (name === 'title_size') value = Math.min(72, Math.max(20, value));
          if (name === 'text_size') value = Math.min(30, Math.max(14, value));
        }
        data = data.set(name + '_' + device, value);
      }
    }
  }
  return data;
}

CMS.registerPreviewTemplate('cabecalho', ({ entry, getAsset }) => {
  const data = entry.get('data');
  const logo = previewImage(data.get('logo'), getAsset);
  return previewHeader(header => updateIdentity(header, data, logo));
});

CMS.registerPreviewTemplate('menu-principal', ({ entry }) =>
  previewHeader((header, openMenu) => updateMenu(header, entry.get('data'), openMenu), true)
);

CMS.registerPreviewTemplate('rodape', ({ entry, widgetFor }) => entry.get('slug') !== 'site'
  ? h('div', { style: { padding: '16px', fontFamily: 'sans-serif' } },
      ...[['Nome', 'title'], ['Mostrar nome no rodapé', 'show_name'], ['Logótipo', 'logo'], ['Website', 'url'], ['Mostrar no rodapé', 'active'], ['Ordem no rodapé', 'order']]
        .map(([label, field]) => h('section', { key: field }, h('h3', null, label), widgetFor(field))))
  : previewDevices({
  src: '/admin/preview-rodape/', selector: '.site-footer',
  desktopHeight: 340, mobileHeight: 680,
  note: 'O texto, os contactos e as redes sociais mudam enquanto edita. Os apoios mostram os patrocinadores publicados.',
  update(footer) {
    const data = entry.get('data');
    for (const element of footer.querySelectorAll('[data-footer-field]')) {
      const field = element.dataset.footerField;
      const value = data.get(field) || '';
      element.textContent = value;
      if (field === 'email') element.href = 'mailto:' + value;
      if (field === 'phone') element.href = 'tel:' + value.replace(/\s/g, '');
    }
    const socials = footer.querySelector('.socials');
    for (const link of socials.querySelectorAll('[data-network]')) {
      const value = (data.get(link.dataset.network) || '').trim();
      const valid = value.startsWith('https://') && URL.canParse(value);
      if (valid) link.href = value;
      else link.removeAttribute('href');
      link.hidden = !valid;
    }
    socials.hidden = !socials.querySelector('a:not([hidden])');
  },
}));

const PAGE_PREVIEW_SIZES = [
  { label: 'Computador', width: 1280, height: 768 },
  { label: 'Telemóvel', width: 375, height: 667 },
];

const PagePreview = createClass({
  getInitialState() {
    return { selected: 0 };
  },
  render() {
    const { selected } = this.state;
    const { note, src, update } = this.props;
    return h('div', { style: { padding: '0 12px', fontFamily: 'sans-serif' } },
      h('p', null, note),
      h('div', { role: 'group', 'aria-label': 'Tamanho da pré-visualização', style: { display: 'flex', flexWrap: 'wrap', gap: 8 } },
        PAGE_PREVIEW_SIZES.map(({ label, width }, index) => h('button', {
          key: label, type: 'button', 'aria-pressed': index === selected,
          onClick: () => this.setState({ selected: index }),
          style: {
            background: index === selected ? '#155ba5' : 'transparent',
            color: index === selected ? '#fff' : 'inherit',
            border: '1px solid #6c7b8c', borderRadius: 4, padding: '6px 12px', font: 'inherit',
          },
        }, `${label} · ${width} px`))
      ),
      h(PreviewFrame, {
        ...PAGE_PREVIEW_SIZES[selected],
        src, selector: 'body', sandbox: 'allow-same-origin', update,
      })
    );
  }
});

const HomePreview = createClass({
  getInitialState() { return { selectedHero: 0 }; },
  render() {
    const { entry, getAsset } = this.props;
    const sections = [...(entry.getIn(['data', 'sections']) ?? [])];
    const heroes = sections.flatMap((section, sectionIndex) =>
      section.get('type') === 'destaques' && section.get('visible') !== false
        ? [...(section.get('slides') ?? [])].filter(slide => slide.get('active') !== false).map((slide, slideIndex) => ({ slide, sectionIndex, slideIndex }))
        : []
    );
    const selected = Math.min(this.state.selectedHero, Math.max(0, heroes.length - 1));
    const selectedHero = heroes[selected];
    return h('div', null,
      heroes.length > 1 && h('div', { style: { padding: '0 12px', fontFamily: 'sans-serif' } },
        h('p', null, 'Hero a pré-visualizar:'),
        h('div', { role: 'group', 'aria-label': 'Escolher hero para pré-visualização', style: { display: 'flex', flexWrap: 'wrap', gap: 8 } },
          heroes.map(({ slide }, index) => h('button', { type: 'button', key: index, 'aria-pressed': index === selected,
            onClick: () => this.setState({ selectedHero: index }),
            style: { background: index === selected ? '#155ba5' : 'transparent', color: index === selected ? '#fff' : 'inherit', border: '1px solid #6c7b8c', borderRadius: 4, padding: '6px 12px', font: 'inherit' }
          }, slide.get('title') || `Hero ${index + 1}`)))),
      h(PagePreview, {
        src: '/admin/preview-inicio/',
        note: 'As secções e os heros mudam enquanto edita. O cabeçalho, o rodapé e as notícias mostram a última versão publicada.',
        update(body) {
          const container = body.querySelector('.home-sections');
          if (!container) return;
          if (!container._homeTemplates) {
            container._homeTemplates = Object.fromEntries([...container.children].map(element => [element.dataset.homeType, element.cloneNode(true)]));
            const style = body.ownerDocument.createElement('style');
            style.textContent = '.preview-text-image{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(24px,5vw,70px);align-items:center;padding:clamp(44px,6vw,90px) clamp(20px,8vw,130px);background:#fff}.preview-text-image:not(:has(img)){grid-template-columns:minmax(0,1fr)}.preview-text-image img{width:100%;max-height:430px;object-fit:contain;border-radius:12px}.preview-text-image.image-left img{grid-column:1;grid-row:1}.preview-text-image.image-left .home-text-copy{grid-column:2;grid-row:1}@media(max-width:760px){.preview-text-image{grid-template-columns:1fr}.preview-text-image.image-left img,.preview-text-image.image-left .home-text-copy{grid-column:auto;grid-row:auto}}';
            body.appendChild(style);
          }
          const doc = body.ownerDocument;
          const node = (tag, className, value) => { const el = doc.createElement(tag); if (className) el.className = className; if (value) el.textContent = value; return el; };
          const setLink = (element, value) => {
            const href = (value || '').trim();
            const valid = /^(?:\/(?![/\\])\S*|https:\/\/[^/\s]\S*)$/.test(href);
            if (valid) element.setAttribute('href', href); else element.removeAttribute('href');
            return valid;
          };
          const result = [];
          sections.forEach((section, sectionIndex) => {
            if (section.get('visible') === false) return;
            const type = section.get('type');
            let el = container._homeTemplates[type]?.cloneNode(true);
            if (type === 'destaques' && el) {
              const slides = [...(section.get('slides') ?? [])].filter(slide => slide.get('active') !== false);
              if (!slides.length) return;
              const index = selectedHero?.sectionIndex === sectionIndex ? selectedHero.slideIndex : 0;
              const data = resolvePreviewHero(slides[index]);
              const hero = el.querySelector('.hero-slide');
              updateSlide(hero, data, previewImage(data.get('image'), getAsset), previewImage(data.get('image_mobile'), getAsset));
              hero.querySelector('.actions').hidden ||= !setLink(hero.querySelector('.button'), data.get('link'));
              hero.querySelector('.hero-count span').textContent = String(index + 1).padStart(2, '0');
              hero.querySelector('.hero-count b').textContent = ' / ' + String(slides.length).padStart(2, '0');
              const controls = el.querySelector('.hero-controls');
              controls.hidden = slides.length < 2;
              const dots = controls.querySelector('.hero-dots');
              dots.replaceChildren(...slides.map((slide, i) => {
                const dot = node('button', i === index ? 'is-active' : '');
                dot.style.setProperty('--hero-accent', resolveHeroColors(slide.get('button_color')).accent);
                dot.tabIndex = -1;
                return dot;
              }));
            } else if (type === 'texto_imagem') {
              el = node('section', 'preview-text-image' + (section.get('image_position') === 'left' ? ' image-left' : ''));
              el.dataset.homeType = type;
              const copy = node('div', 'home-text-copy');
              copy.append(node('p', 'eyebrow', section.get('eyebrow')), node('h2', '', section.get('title')), node('p', '', section.get('text')));
              if (section.get('button_label')) { const a = node('a', 'button gold', section.get('button_label')); if (setLink(a, section.get('href'))) copy.append(a); }
              el.append(copy);
              const image = previewImage(section.get('image'), getAsset);
              if (image) { const img = node('img'); img.src = image; img.alt = section.get('image_alt') || ''; el.append(img); }
            } else if (type === 'noticias' && el) {
              el.querySelector('h2').textContent = section.get('title') || 'Últimas notícias';
              const subtitle = el.querySelector('[data-preview-home-subtitle]');
              subtitle.textContent = section.get('subtitle') || ''; subtitle.hidden = !subtitle.textContent;
            } else if ((type === 'atividades' || type === 'chamada') && el) {
              el.querySelector('.eyebrow').textContent = section.get('eyebrow') || '';
              el.querySelector('h2').textContent = section.get('title') || '';
              if (type === 'atividades') {
                const links = el.querySelector('.activity-links'); links.replaceChildren();
                for (const [index, item] of [...(section.get('links') ?? [])].entries()) {
                  const a = node('a');
                  if (setLink(a, item.get('href'))) { a.append(node('span', '', String(index + 1).padStart(2, '0')), doc.createTextNode(' ' + (item.get('label') || '') + ' '), node('b', '', '↗')); links.append(a); }
                }
              } else {
                const a = el.querySelector('a'); a.textContent = section.get('button_label') || ''; a.hidden = !a.textContent || !setLink(a, section.get('href'));
              }
            }
            if (el) result.push(el);
          });
          container.replaceChildren(...result);
        },
      })
    );
  },
});

CMS.registerPreviewTemplate('home-seccoes', ({ entry, getAsset }) => h(HomePreview, { entry, getAsset }));

// Chamado pelo ficheiro gerado pelo Astro com os nomes das páginas editoriais.
function updatePageHero(body, data, getAsset) {
  const hero = body.querySelector('.page-hero');
  const picture = hero?.querySelector('.page-hero-picture');
  if (!picture) return;
  const desktop = previewImage(data.get('hero_image'), getAsset);
  const mobile = previewImage(data.get('hero_image_mobile'), getAsset);
  const fallback = desktop || mobile;
  const image = picture.querySelector('img');
  const source = picture.querySelector('source');
  if (fallback) image.setAttribute('src', fallback); else image.removeAttribute('src');
  if (mobile || fallback) source.setAttribute('srcset', mobile || fallback); else source.removeAttribute('srcset');
  picture.hidden = !fallback;
  hero.dataset.heroImage = fallback ? 'true' : 'false';
  const amount = data.get('hero_overlay');
  const opacity = Number.isFinite(amount) ? Math.min(100, Math.max(0, amount)) / 100 : 0.75;
  hero.style.setProperty('--hero-overlay', String(opacity));
  hero.style.setProperty('--hero-fit-desktop', data.get('hero_fit_desktop') === 'contain' ? 'contain' : 'cover');
  hero.style.setProperty('--hero-fit-mobile', data.get('hero_fit_mobile') === 'contain' ? 'contain' : 'cover');
}

function registerEditorialPagePreview(id) {
  CMS.registerPreviewTemplate(id, ({ entry, getAsset }) => h(PagePreview, {
    src: id === 'hero-eventos' ? '/admin/preview-eventos/' : id === 'hero-noticias' ? '/admin/preview-noticias/' : `/admin/preview-paginas/${encodeURIComponent(id)}/`,
    note: 'As secções mudam de ordem e conteúdo enquanto edita. O cabeçalho, o rodapé e as listas automáticas mostram a última versão publicada. Os formulários não enviam dados na pré-visualização.',
    update(body) {
      updateEditorialSections(body, entry.getIn(['data', 'sections']), getAsset);
    },
  }));
}

function updateEditorialSections(body, sections, getAsset) {
  const container = body.querySelector('.page-sections');
  if (!container) return;
  if (!container._pageTemplates) {
    container._pageTemplates = Object.fromEntries([...container.children].map(element => [element.dataset.pageType, element.cloneNode(true)]));
  }
  const doc = body.ownerDocument;
  const validLink = href => typeof href === 'string' && /^(?:\/(?![/\\])\S*|https:\/\/[^/\s]\S*)$/.test(href);
  const setFields = (root, selector, key, data) => {
    for (const element of root.querySelectorAll(selector)) {
      const value = data.get(element.dataset[key]) || '';
      element.textContent = value;
      element.hidden = !value;
    }
  };
  const setText = (element, value) => {
    if (!element) return;
    element.replaceChildren(...String(value || '').split(/\n\s*\n/).map(text => text.trim()).filter(Boolean).map(text => {
      const p = doc.createElement('p'); p.textContent = text; return p;
    }));
  };
  const setLink = (element, label, href) => {
    if (!element) return;
    element.textContent = label || '';
    element.hidden = !label || !validLink(href);
    if (!element.hidden) element.setAttribute('href', href);
    else element.removeAttribute('href');
  };
  const rendered = [];
  const seen = new Set();
  const singleton = ['pre_inscricao', 'zona_caca', 'nova_adesao', 'formulario_contacto', 'lista_eventos', 'lista_noticias', 'saraus'];
  for (const section of sections ?? []) {
    const type = section.get('type');
    if (!Object.hasOwn(container._pageTemplates, type) || section.get('visible') === false) continue;
    const template = container._pageTemplates[type];
    if (singleton.includes(type)) {
      if (seen.has(type)) continue;
      seen.add(type);
    }
    const element = template.cloneNode(true);
    if (type === 'hero') {
      updatePageHero(element, section, getAsset);
      setFields(element, '[data-preview-field]', 'previewField', section);
    } else {
      const block = element.querySelector('section');
      const fallback = block.dataset.tone;
      const tone = section.get('background');
      block.dataset.tone = ['white', 'cream', 'soft', 'navy', 'gold', 'blue', 'teal'].includes(tone) ? tone : fallback;
      setFields(block, '[data-section-field]', 'sectionField', section);
      if (type === 'saraus') {
        const amount = section.get('album_limit');
        const limit = Number.isInteger(amount) ? Math.min(6, Math.max(1, amount)) : 3;
        const cards = [...block.querySelectorAll('.sarau-tile')];
        cards.forEach((card, i) => { card.hidden = i >= limit; });
        block.hidden = !cards.length;
      }
      setText(block.querySelector('[data-section-text]'), section.get('text'));
      setLink(block.querySelector('[data-section-link]'), section.get('button_label'), section.get('href'));
      if (type === 'texto_imagem') {
        const image = block.querySelector('[data-section-image]');
        const url = previewImage(section.get('image'), getAsset);
        if (url) image.setAttribute('src', url);
        else image.removeAttribute('src');
        image.hidden = !url;
        image.alt = section.get('image_alt') || '';
        block.dataset.hasImage = url ? 'true' : 'false';
        block.dataset.imagePosition = section.get('image_position') === 'left' ? 'left' : 'right';
      }
      if (type === 'cartoes' || type === 'orgaos_sociais') {
        const cards = block.querySelector('[data-section-cards]');
        const cardTemplate = cards.firstElementChild.cloneNode(true);
        const numbered = section.get('card_style') === 'numbered';
        cards.classList.toggle('people', !numbered);
        cards.classList.toggle('three-cards', numbered);
        cards.replaceChildren(...[...(section.get('cards') ?? [])].filter(card => card.get('visible') !== false).map(data => {
          const card = cardTemplate.cloneNode(true);
          card.classList.toggle('card', numbered);
          setFields(card, '[data-card-field]', 'cardField', data);
          setText(card.querySelector('[data-card-text]'), data.get('text'));
          setLink(card.querySelector('[data-card-link]'), data.get('button_label'), data.get('href'));
          const members = card.querySelector('[data-board-members]');
          if (members) {
            const memberTemplate = members.firstElementChild.cloneNode(true);
            members.replaceChildren(...[...(data.get('members') ?? [])]
              .filter(member => member.get('visible') !== false && typeof member.get('name') === 'string' && member.get('name').trim())
              .map(member => {
                const row = memberTemplate.cloneNode(true);
                const name = member.get('name');
                const role = member.get('role') || '';
                const photo = previewImage(member.get('photo'), getAsset);
                row.querySelector('[data-member-name]').textContent = name;
                const roleElement = row.querySelector('[data-member-role]');
                roleElement.textContent = role;
                roleElement.hidden = !role;
                const img = row.querySelector('[data-member-photo]');
                const initials = row.querySelector('[data-member-initials]');
                if (photo) img.setAttribute('src', photo);
                else img.removeAttribute('src');
                img.hidden = !photo;
                const words = name.trim().split(/\s+/).filter(Boolean);
                initials.textContent = (words.length > 1 ? words[0][0] + words.at(-1)[0] : words[0]?.[0] || '').toLocaleUpperCase('pt-PT');
                initials.hidden = !!photo;
                return row;
              }));
          }
          return card;
        }));
      }
      if (type === 'atividades') {
        const links = block.querySelector('[data-section-links]');
        const linkTemplate = links.firstElementChild.cloneNode(true);
        links.replaceChildren(...[...(section.get('links') ?? [])].filter(item => validLink(item.get('href'))).map((item, index) => {
          const link = linkTemplate.cloneNode(true);
          link.href = item.get('href');
          link.querySelector('span').textContent = String(index + 1).padStart(2, '0');
          link.querySelector('strong').textContent = item.get('label') || '';
          return link;
        }));
      }
      const rows = block.querySelector('[data-section-rows]');
      if (rows) {
        const rowTemplate = rows.firstElementChild.cloneNode(true);
        rows.replaceChildren(...[...(section.get('rows') ?? [])].filter(row => row.get('visible') !== false).map(data => {
          const row = rowTemplate.cloneNode(true);
          row.querySelector('b').textContent = data.get('label') || '';
          row.querySelector('span').textContent = data.get('value') || '';
          return row;
        }));
      }
      const submit = block.querySelector('[data-submit-label]');
      if (submit && section.get('submit_label')) submit.textContent = section.get('submit_label');
    }
    rendered.push(element);
  }
  container.replaceChildren(...rendered);
}


// Cada sarau tem a sua própria ficha, com pré-visualização do álbum real.
CMS.registerPreviewTemplate('saraus', ({ entry, getAsset }) => h(PagePreview, {
  src: '/admin/preview-sarau/',
  note: 'Pré-visualização do álbum. A capa não altera a ordem das fotografias. A fotografia nova usa o nome até a próxima compilação.',
  update(body) {
    const data = entry.get('data').toJS();
    const root = body.querySelector('#sarau-album');
    if (!root) return;
    const token = {};
    root._sarauPreviewToken = token;
    root.querySelector('[data-album-title]').textContent = data.title || 'Nome do sarau';
    root.querySelector('[data-album-hidden]').hidden = data.visible !== false;
    import('/admin/saraus.js').then(({ sarauAlbums }) => {
      if (!root.isConnected || root._sarauPreviewToken !== token) return;
      const draftName = url => URL.canParse(url) && new URL(url).origin === window.location.origin
        ? getAsset(url)?.fileObj?.name : undefined;
      const album = sarauAlbums([{ ...data, title: data.title || 'Nome do sarau', date: data.date || '2000-01-01', visible: true }], JSON.parse(root.dataset.photoOrder || '{}'), draftName)[0];
      const time = root.querySelector('time');
      time.textContent = data.date && album ? album.day + ' · ' + album.year : data.date || '';
      time.dateTime = data.date || '';
      root.querySelector('[data-album-count]').textContent = album?.count || '0 fotografias';
      const cover = root.querySelector('.album-cover');
      const coverUrl = previewImage(album?.cover || data.cover, getAsset);
      if (coverUrl) cover.src = coverUrl; else cover.removeAttribute('src');
      cover.hidden = !coverUrl;
      const grid = root.querySelector('.album-photos');
      grid.replaceChildren(...(album?.photos || []).map((photo, i) => {
        const link = body.ownerDocument.createElement('a');
        link.setAttribute('aria-label', 'Abrir fotografia ' + (i + 1));
        const img = body.ownerDocument.createElement('img');
        img.alt = '';
        img.src = previewImage(photo, getAsset);
        link.append(img);
        return link;
      }));
    });
  },
}));
CMS.registerPreviewTemplate('noticias', ({ entry, getAsset, widgetFor }) => {
  const data = entry.get('data');
  const image = previewImage(data.get('image'), getAsset);
  const date = data.get('date');
  return h('div', null,
    h(PagePreview, {
      src: '/admin/preview-noticia/',
      note: 'A imagem do hero é independente da imagem da notícia. Sem imagem de hero, mantém-se o fundo azul.',
      update(body) {
        for (const [field, selector] of [['title', 'h1'], ['summary', '.lead']]) {
          const element = body.querySelector(`.page-hero ${selector}`);
          if (element) element.textContent = data.get(field) || '';
        }
        updatePageHero(body, data, getAsset);
      },
    }),
    h('section', { style: { padding: '0 12px' } },
      h('h3', null, 'Conteúdo da notícia'),
      h('p', null, date ? String(date) : ''),
      image ? h('img', { src: image, alt: '', style: { maxWidth: '100%', height: 'auto' } }) : null,
      widgetFor('body')
    )
  );
});
