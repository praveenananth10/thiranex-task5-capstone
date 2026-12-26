import { createProductCard } from '../components/productCard.js';
import { showToast } from '../components/toast.js';
import { getProductBySlug, PRODUCTS } from '../data/products.js';
import { consumePendingTransitionName } from '../router.js';
import { addToCart, isInWishlist, toggleWishlist } from '../state/store.js';
import { announce, createIcon, formatPrice, h } from '../utils/dom.js';
import { renderNotFoundView } from './notFoundView.js';

export function renderProductDetailView({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return renderNotFoundView({
      title: 'Product Not Found',
      message: 'We could not find that hardware item in the VoltCraft catalog.'
    });
  }

  let quantity = 1;
  const vtName = consumePendingTransitionName();

  const qtyValueEl = h('span', {
    className: 'qty-control__value',
    'aria-live': 'polite',
    text: String(quantity)
  });

  const decBtn = h(
    'button',
    {
      type: 'button',
      'aria-label': 'Decrease quantity',
      disabled: true,
      onClick: () => {
        if (quantity > 1) {
          quantity -= 1;
          qtyValueEl.textContent = String(quantity);
          decBtn.disabled = quantity <= 1;
          incBtn.disabled = quantity >= product.stock;
        }
      }
    },
    [createIcon('minus', { size: 15 })]
  );

  const incBtn = h(
    'button',
    {
      type: 'button',
      'aria-label': 'Increase quantity',
      disabled: product.stock <= 1,
      onClick: () => {
        if (quantity < product.stock) {
          quantity += 1;
          qtyValueEl.textContent = String(quantity);
          decBtn.disabled = quantity <= 1;
          incBtn.disabled = quantity >= product.stock;
        }
      }
    },
    [createIcon('plus', { size: 15 })]
  );

  const wishlisted = isInWishlist(product.id);
  const wishBtn = h(
    'button',
    {
      type: 'button',
      className: 'btn btn-secondary btn-lg',
      'aria-pressed': String(wishlisted),
      onClick: () => {
        const added = toggleWishlist(product.id);
        wishBtn.setAttribute('aria-pressed', String(added));
        const icon = wishBtn.querySelector('svg');
        if (icon) icon.setAttribute('fill', added ? 'currentColor' : 'none');
        const label = wishBtn.querySelector('span');
        if (label) label.textContent = added ? 'Saved' : 'Save';
        const msg = added
          ? `Saved ${product.title} to wishlist`
          : `Removed ${product.title} from wishlist`;
        showToast(msg, { variant: 'accent' });
        announce(msg);
      }
    },
    [
      createIcon('heart', { size: 18, filled: wishlisted }),
      h('span', { text: wishlisted ? 'Saved' : 'Save' })
    ]
  );

  const addToCartBtn = h(
    'button',
    {
      type: 'button',
      className: 'btn btn-primary btn-lg',
      style: { flex: '1' },
      onClick: () => {
        const res = addToCart(product.id, quantity);
        if (!res.ok) return;
        const msg = res.hitStockLimit
          ? `Updated ${product.title} to max available stock (${product.stock}) in cart.`
          : `Added ${quantity} × ${product.title} to cart.`;
        showToast(msg, { variant: 'success' });
        announce(msg);
      }
    },
    [createIcon('cart', { size: 18 }), h('span', { text: 'Add to Cart' })]
  );

  const heroImg = h('img', {
    src: product.image,
    alt: product.imageAlt,
    width: '480',
    height: '360',
    fetchpriority: 'high',
    decoding: 'async'
  });
  if (vtName) {
    heroImg.style.viewTransitionName = vtName;
  }

  const specRows = Object.entries(product.specs).map(([key, value]) =>
    h('tr', {}, [
      h('th', { scope: 'row', text: key }),
      h('td', { style: { '--spec-label': `"${key}"` }, text: value })
    ])
  );

  const specsTable = h(
    'div',
    {
      tabIndex: '0',
      role: 'region',
      'aria-labelledby': 'specs-caption',
      className: 'table-wrapper'
    },
    [
      h('table', { className: 'specs-table' }, [
        h('caption', { id: 'specs-caption', text: 'Technical Specifications' }),
        h('thead', {}, [
          h('tr', {}, [
            h('th', { scope: 'col', text: 'Parameter' }),
            h('th', { scope: 'col', text: 'Value' })
          ])
        ]),
        h('tbody', {}, specRows)
      ])
    ]
  );

  const related = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3);

  const stockBadge =
    product.stock <= 10
      ? h('span', { className: 'badge badge-warning', text: `Only ${product.stock} left` })
      : h('span', { className: 'badge badge-success', text: `In stock (${product.stock})` });

  const section = h('section', { className: 'section' }, [
    h('div', { className: 'container' }, [
      h('nav', { className: 'breadcrumb', 'aria-label': 'Breadcrumb' }, [
        h('a', { href: '/', text: 'Home' }),
        h('span', { 'aria-hidden': 'true', text: '/' }),
        h('a', { href: '/catalog', text: 'Catalog' }),
        h('span', { 'aria-hidden': 'true', text: '/' }),
        h('a', {
          href: `/catalog?category=${encodeURIComponent(product.category)}`,
          text: product.category
        }),
        h('span', { 'aria-hidden': 'true', text: '/' }),
        h('span', { 'aria-current': 'page', text: product.title })
      ]),
      h('div', { className: 'detail-grid' }, [
        h('figure', { className: 'detail-media' }, [heroImg]),
        h('div', { className: 'detail-info' }, [
          h('div', { className: 'detail-badges' }, [
            h('span', { className: 'badge badge-accent', text: product.category }),
            product.badge
              ? h('span', { className: 'badge badge-solid', text: product.badge })
              : null,
            stockBadge
          ]),
          h('h1', { className: 'detail-title', text: product.title, tabIndex: '-1' }),
          h('div', { className: 'detail-rating' }, [
            createIcon('star', { size: 16, filled: true, className: 'star-icon' }),
            h('strong', { className: 'mono', text: product.rating.toFixed(1) }),
            h('span', { text: `(${product.reviews} verified reviews)` }),
            h('span', { className: 'mono', style: { color: 'var(--text-muted)' }, text: `· SKU ${product.id.toUpperCase()}` })
          ]),
          h('div', { className: 'detail-price', text: formatPrice(product.price) }),
          h('p', { className: 'detail-desc', text: product.description }),
          h('div', { className: 'detail-purchase-box' }, [
            h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' } }, [
              h('span', { style: { fontWeight: '600', fontSize: 'var(--text-sm)' }, text: 'Quantity' }),
              h('div', { className: 'qty-control', role: 'group', 'aria-label': 'Select quantity' }, [
                decBtn,
                qtyValueEl,
                incBtn
              ])
            ]),
            h('div', { className: 'detail-actions' }, [addToCartBtn, wishBtn])
          ]),
          h('a', { href: '/catalog', className: 'btn btn-ghost btn-sm', style: { alignSelf: 'start' } }, [
            createIcon('arrowLeft', { size: 15 }),
            h('span', { text: 'Back to catalog' })
          ])
        ])
      ]),
      h('div', { className: 'specs-section' }, [specsTable]),
      h('div', { className: 'specs-section' }, [
        h('div', { className: 'section-header' }, [
          h('div', {}, [
            h('div', { className: 'section-eyebrow', text: '// Pair With' }),
            h('h2', { className: 'section-title', text: 'Related Hardware' })
          ])
        ]),
        h(
          'div',
          { className: 'product-grid' },
          related.map((item) => createProductCard(item))
        )
      ])
    ])
  ]);

  return {
    node: section,
    meta: {
      title: product.title,
      description: product.shortDesc
    }
  };
}
