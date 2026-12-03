/* global CMS, createClass, h */
const DestaqueHomePreview = createClass({
  render() {
    const entry = this.props.entry;
    const image = entry.getIn(['data', 'image']) || '/images/hero-enxerim.png';
    const title = entry.getIn(['data', 'title']) || 'Título do destaque';
    const summary = entry.getIn(['data', 'summary']) || 'O texto de apresentação do slide aparece aqui.';
    const buttonLabel = entry.getIn(['data', 'button_label']) || 'Saber mais';

    return h('section', { className: 'gdc-slide-preview', style: { backgroundImage: `linear-gradient(90deg, rgba(3,15,32,.94) 0%, rgba(3,15,32,.73) 48%, rgba(3,15,32,.12) 100%), url("${image}")` } },
      h('div', { className: 'gdc-slide-content' },
        h('p', { className: 'gdc-slide-eyebrow' }, 'DESTAQUE'),
        h('h1', null, title),
        h('p', { className: 'gdc-slide-summary' }, summary),
        h('span', { className: 'gdc-slide-button' }, buttonLabel)
      ),
      h('span', { className: 'gdc-slide-count' }, '01 / 03')
    );
  }
});

CMS.registerPreviewStyle('/admin/preview.css');
CMS.registerPreviewTemplate('destaques-home', DestaqueHomePreview);

const HeaderFrame = createClass({
  componentDidMount() {
    this.observer = new ResizeObserver(() => this.fit());
    this.observer.observe(this.container);
  },
  componentWillUnmount() {
    this.observer.disconnect();
  },
  componentDidUpdate() {
    this.updateHeader();
  },
  fit() {
    const scale = Math.min(1, this.container.clientWidth / this.props.width);
    const header = this.frame.contentDocument?.querySelector('.site-header');
    const height = header?.offsetHeight || this.props.height;
    this.frame.style.height = height + 'px';
    this.frame.style.transform = 'scale(' + scale + ')';
    this.container.style.height = height * scale + 'px';
  },
  updateHeader() {
    const header = this.frame?.contentDocument?.querySelector('.site-header');
    if (!header) return;
    const { data, logo } = this.props;
    const image = header.querySelector('.club-logo');
    image.hidden = !logo;
    if (logo && image.getAttribute('src') !== logo) image.src = logo;
    const sizeFields = [
      ['logo_size', '--club-logo-size'],
      ['logo_size_mobile', '--club-logo-size-mobile'],
    ];
    for (const [field, property] of sizeFields) {
      const size = data.get(field);
      if (Number.isFinite(size)) {
        image.style.setProperty(property, `${size}px`);
      } else {
        image.style.removeProperty(property);
      }
    }
    header.querySelector('.brand-mark').hidden = Boolean(logo);
    header.querySelector('.club-name').textContent = data.get('title') || '';
    header.querySelector('.brand-text').classList.toggle('regular', data.get('weight') === 'Normal');
    const tagline = header.querySelector('small');
    tagline.textContent = data.get('tagline') || '';
    tagline.hidden = !tagline.textContent;
    tagline.classList.toggle('uppercase', Boolean(data.get('uppercase')));
    this.fit();
  },
  render() {
    const { label, width, height } = this.props;
    return h('section', null,
      h('h3', null, label),
      h('div', { ref: el => { this.container = el; }, style: { overflow: 'hidden' } },
        h('iframe', {
          ref: el => { this.frame = el; }, title: label, tabIndex: -1,
          src: '/admin/preview-cabecalho/', onLoad: this.updateHeader,
          style: { display: 'block', width, height, maxWidth: 'none', border: 0, transformOrigin: 'top left', pointerEvents: 'none' }
        })
      )
    );
  }
});

CMS.registerPreviewTemplate('cabecalho', ({ entry, getAsset }) => {
  const data = entry.get('data');
  const path = data.get('logo');
  const logo = path ? String(getAsset(path) || path) : '';
  return h('div', { style: { padding: '0 12px', fontFamily: 'sans-serif' } },
    h(HeaderFrame, { label: 'Computador', width: 1280, height: 82, data, logo }),
    h(HeaderFrame, { label: 'Telemóvel', width: 375, height: 70, data, logo })
  );
});
