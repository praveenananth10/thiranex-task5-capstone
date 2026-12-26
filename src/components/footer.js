import { CATEGORIES } from '../data/products.js';
import { createIcon, h } from '../utils/dom.js';

export function createFooter() {
  const year = new Date().getFullYear();

  const categoryLinks = CATEGORIES.map((cat) =>
    h('li', {}, [
      h('a', {
        href: `/catalog?category=${encodeURIComponent(cat)}`,
        text: cat
      })
    ])
  );

  return h('footer', { className: 'site-footer' }, [
    h('div', { className: 'container' }, [
      h('div', { className: 'footer-grid' }, [
        h('div', {}, [
          h('a', { href: '/', className: 'site-logo', 'aria-label': 'VoltCraft home' }, [
            h('span', { className: 'site-logo__mark', 'aria-hidden': 'true' }, [
              createIcon('bolt', { size: 18, filled: true })
            ]),
            h('span', {}, ['Volt', h('span', { className: 'site-logo__accent', text: 'Craft' })])
          ]),
          h('p', {
            className: 'footer-brand-desc',
            text: 'Precision microcontrollers, test & debug instruments, GaN bench power, and programmable developer gear built for engineers who ship real hardware.'
          }),
          h('p', {
            className: 'footer-brand-desc mono',
            text: 'Promo codes: VOLT10 · DEV15 · FREESHIP'
          })
        ]),
        h('div', {}, [
          h('h2', { className: 'footer-heading', text: 'Catalog' }),
          h('ul', { className: 'footer-links' }, categoryLinks)
        ]),
        h('div', {}, [
          h('h2', { className: 'footer-heading', text: 'Storefront' }),
          h('ul', { className: 'footer-links' }, [
            h('li', {}, [h('a', { href: '/', text: 'Home' })]),
            h('li', {}, [h('a', { href: '/catalog', text: 'All Hardware' })]),
            h('li', {}, [h('a', { href: '/cart', text: 'Shopping Cart' })]),
            h('li', {}, [h('a', { href: '/checkout', text: 'Checkout' })])
          ])
        ])
      ]),
      h('div', { className: 'footer-bottom' }, [
        h('p', { text: `© ${year} VoltCraft Hardware Lab. Capstone demo storefront.` }),
        h('p', { className: 'mono', text: 'Built with Vite + Vanilla ES Modules' })
      ])
    ])
  ]);
}
