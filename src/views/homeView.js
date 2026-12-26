import { createProductCard } from '../components/productCard.js';
import { CATEGORY_META, PRODUCTS } from '../data/products.js';
import { createIcon, formatPrice, h } from '../utils/dom.js';

export function renderHomeView() {
  const featuredHeroProduct = PRODUCTS.find((p) => p.slug === 'logicsweep-16ch-analyzer') ?? PRODUCTS[0];
  const topPicks = [...PRODUCTS]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, 4);

  const heroSection = h('section', { className: 'hero', 'aria-labelledby': 'hero-heading' }, [
    h('div', { className: 'container hero-grid' }, [
      h('div', {}, [
        h('span', { className: 'badge badge-accent' }, [
          createIcon('bolt', { size: 12, filled: true }),
          h('span', { text: 'VoltCraft Lab · Drop 2026' })
        ]),
        h('h1', { id: 'hero-heading', className: 'hero-title', tabIndex: '-1' }, [
          'Precision hardware built for ',
          h('span', { className: 'hero-title__highlight', text: 'builders.' })
        ]),
        h('p', {
          className: 'hero-lead',
          text: 'Curated microcontrollers, high-speed logic analyzers, programmable GaN bench power, and open-firmware developer gear — stocked and ready to ship.'
        }),
        h('div', { className: 'hero-actions' }, [
          h('a', { href: '/catalog', className: 'btn btn-primary btn-lg' }, [
            h('span', { text: 'Explore Catalog' }),
            createIcon('arrowRight', { size: 18 })
          ]),
          h('a', { href: '/product/logicsweep-16ch-analyzer', className: 'btn btn-secondary btn-lg', text: 'View Flagship' })
        ]),
        h('div', { className: 'hero-stats' }, [
          h('div', {}, [
            h('div', { className: 'hero-stat__value', text: '12' }),
            h('div', { className: 'hero-stat__label', text: 'Curated SKUs in stock' })
          ]),
          h('div', {}, [
            h('div', { className: 'hero-stat__value', text: '4.8★' }),
            h('div', { className: 'hero-stat__label', text: 'Avg. engineer rating' })
          ]),
          h('div', {}, [
            h('div', { className: 'hero-stat__value', text: '2-Yr' }),
            h('div', { className: 'hero-stat__label', text: 'Lab hardware warranty' })
          ])
        ])
      ]),
      h('div', { className: 'hero-showcase' }, [
        h('a', {
          href: `/product/${encodeURIComponent(featuredHeroProduct.slug)}`,
          className: 'hero-card',
          dataset: { vtCard: featuredHeroProduct.id }
        }, [
          h('img', {
            src: featuredHeroProduct.image,
            alt: featuredHeroProduct.imageAlt,
            width: '480',
            height: '360',
            fetchpriority: 'high',
            decoding: 'async'
          }),
          h('div', { className: 'hero-card__caption' }, [
            h('div', {}, [
              h('div', { className: 'hero-card__title', text: featuredHeroProduct.title }),
              h('div', { className: 'hero-card__sub', text: '500 MS/s · USB 3.2 · Anodized Alloy' })
            ]),
            h('span', { className: 'hero-card__price', text: formatPrice(featuredHeroProduct.price) })
          ])
        ])
      ])
    ])
  ]);

  const trustStrip = h('section', { className: 'trust-strip', 'aria-label': 'Store guarantees' }, [
    h('div', { className: 'container trust-grid' }, [
      h('div', { className: 'trust-item' }, [
        h('span', { className: 'trust-item__icon', 'aria-hidden': 'true' }, [createIcon('truck', { size: 18 })]),
        h('div', {}, [
          h('div', { className: 'trust-item__title', text: 'Free Express Shipping' }),
          h('div', { className: 'trust-item__desc', text: 'On orders over $150 or with code FREESHIP.' })
        ])
      ]),
      h('div', { className: 'trust-item' }, [
        h('span', { className: 'trust-item__icon', 'aria-hidden': 'true' }, [createIcon('shield', { size: 18 })]),
        h('div', {}, [
          h('div', { className: 'trust-item__title', text: 'ESD-Safe Packaging' }),
          h('div', { className: 'trust-item__desc', text: 'Every board ships in shielded anti-static mailers.' })
        ])
      ]),
      h('div', { className: 'trust-item' }, [
        h('span', { className: 'trust-item__icon', 'aria-hidden': 'true' }, [createIcon('package', { size: 18 })]),
        h('div', {}, [
          h('div', { className: 'trust-item__title', text: 'Open Firmware Ready' }),
          h('div', { className: 'trust-item__desc', text: 'Documented pinouts, IronOS, QMK & Sigrok support.' })
        ])
      ]),
      h('div', { className: 'trust-item' }, [
        h('span', { className: 'trust-item__icon', 'aria-hidden': 'true' }, [createIcon('tag', { size: 18 })]),
        h('div', {}, [
          h('div', { className: 'trust-item__title', text: 'Builder Discount Codes' }),
          h('div', { className: 'trust-item__desc', text: 'Use VOLT10 (10% off) or DEV15 (15% off) in cart.' })
        ])
      ])
    ])
  ]);

  const categoriesSection = h('section', { className: 'section', 'aria-labelledby': 'categories-heading' }, [
    h('div', { className: 'container' }, [
      h('div', { className: 'section-header' }, [
        h('div', {}, [
          h('div', { className: 'section-eyebrow', text: '// Browse by Discipline' }),
          h('h2', { id: 'categories-heading', className: 'section-title', text: 'Featured Categories' }),
          h('p', {
            className: 'section-subtitle',
            text: 'Filter directly into microcontrollers, lab test instruments, RF power gear, or daily-driver peripherals.'
          })
        ]),
        h('a', { href: '/catalog', className: 'btn btn-secondary btn-sm' }, [
          h('span', { text: 'View all 12 items' }),
          createIcon('arrowRight', { size: 15 })
        ])
      ]),
      h(
        'div',
        { className: 'category-grid' },
        CATEGORY_META.map((cat) =>
          h(
            'a',
            {
              href: `/catalog?category=${encodeURIComponent(cat.name)}`,
              className: 'category-card'
            },
            [
              h('span', { className: 'category-card__icon', 'aria-hidden': 'true' }, [
                createIcon(cat.icon, { size: 22 })
              ]),
              h('h3', { className: 'category-card__title', text: cat.name }),
              h('p', { className: 'category-card__desc', text: cat.tagline }),
              h('span', { className: 'category-card__meta' }, [
                h('span', { text: `${cat.count} products` }),
                createIcon('arrowRight', { size: 13 })
              ])
            ]
          )
        )
      )
    ])
  ]);

  const topPicksSection = h('section', { className: 'section', 'aria-labelledby': 'top-picks-heading' }, [
    h('div', { className: 'container' }, [
      h('div', { className: 'section-header' }, [
        h('div', {}, [
          h('div', { className: 'section-eyebrow', text: '// Bench Favorites' }),
          h('h2', { id: 'top-picks-heading', className: 'section-title', text: 'Top Picks' }),
          h('p', {
            className: 'section-subtitle',
            text: 'Highest-rated tools from embedded teams, hardware hackers, and firmware engineers.'
          })
        ]),
        h('a', { href: '/catalog', className: 'btn btn-secondary btn-sm' }, [
          h('span', { text: 'Open Full Catalog' }),
          createIcon('arrowRight', { size: 15 })
        ])
      ]),
      h(
        'div',
        { className: 'product-grid' },
        topPicks.map((product) => createProductCard(product, { eager: false }))
      )
    ])
  ]);

  const ctaSection = h('section', { className: 'section', 'aria-label': 'Promo offer' }, [
    h('div', { className: 'container' }, [
      h('div', { className: 'cta-banner' }, [
        h('div', {}, [
          h('span', { className: 'badge badge-solid', text: 'Limited Builder Perk' }),
          h('h2', {
            className: 'section-title',
            style: { marginBlockStart: '0.75rem' },
            text: 'Save 15% on your next lab upgrade'
          }),
          h('p', {
            className: 'section-subtitle',
            text: 'Apply promo code DEV15 inside your shopping cart for instant 15% savings on any hardware kit or instrument.'
          })
        ]),
        h('a', { href: '/catalog', className: 'btn btn-primary btn-lg' }, [
          h('span', { text: 'Shop Hardware' }),
          createIcon('arrowRight', { size: 18 })
        ])
      ])
    ])
  ]);

  const fragment = document.createDocumentFragment();
  fragment.append(heroSection, trustStrip, categoriesSection, topPicksSection, ctaSection);

  return {
    node: fragment,
    meta: {
      title: 'Home',
      description:
        'VoltCraft is a curated electronics store for embedded hardware, microcontrollers, logic analyzers, GaN power supplies, and developer peripherals.'
    }
  };
}
