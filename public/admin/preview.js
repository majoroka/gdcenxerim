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
