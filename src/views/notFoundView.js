import { createIcon, h } from '../utils/dom.js';

export function renderNotFoundView({
  title = 'Page Not Found',
  message = 'The route you requested does not exist or may have moved.'
} = {}) {
  const section = h('section', { className: 'section', 'aria-labelledby': 'notfound-heading' }, [
    h('div', { className: 'container' }, [
      h('div', { className: 'empty-state' }, [
        h('span', { className: 'badge badge-accent mono', text: 'ERROR 404' }),
        h('h1', { id: 'notfound-heading', className: 'section-title', text: title, tabIndex: '-1' }),
        h('p', { className: 'empty-state__desc', text: message }),
        h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' } }, [
          h('a', { href: '/', className: 'btn btn-primary' }, [
            createIcon('arrowLeft', { size: 16 }),
            h('span', { text: 'Back to Home' })
          ]),
          h('a', { href: '/catalog', className: 'btn btn-secondary', text: 'Browse Catalog' })
        ])
      ])
    ])
  ]);

  return {
    node: section,
    meta: {
      title,
      description: message
    }
  };
}
