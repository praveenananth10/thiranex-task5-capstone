import { addToCart, isInWishlist, toggleWishlist } from '../state/store.js';
import { announce, createIcon, formatPrice, h } from '../utils/dom.js';
import { showToast } from './toast.js';

export function createProductCard(product, { eager = false, onWishlistChange = null } = {}) {
  const wishlisted = isInWishlist(product.id);

  const badgeEl = product.badge
    ? h('span', {
        className: `badge product-card__badge ${
          product.badge === 'Low Stock' ? 'badge-warning' : 'badge-solid'
        }`,
        text: product.badge
      })
    : null;

  const wishBtn = h(
    'button',
    {
      type: 'button',
      className: 'product-card__wishlist',
      'aria-pressed': String(wishlisted),
      'aria-label': wishlisted
        ? `Remove ${product.title} from wishlist`
        : `Add ${product.title} to wishlist`,
      onClick: (event) => {
        event.preventDefault();
        event.stopPropagation();
        const added = toggleWishlist(product.id);
        wishBtn.setAttribute('aria-pressed', String(added));
        wishBtn.setAttribute(
          'aria-label',
          added
            ? `Remove ${product.title} from wishlist`
            : `Add ${product.title} to wishlist`
        );
        const iconNode = wishBtn.querySelector('svg');
        if (iconNode) {
          iconNode.setAttribute('fill', added ? 'currentColor' : 'none');
        }
        const msg = added
          ? `Saved ${product.title} to wishlist`
          : `Removed ${product.title} from wishlist`;
        showToast(msg, { variant: 'accent' });
        announce(msg);
        if (onWishlistChange) onWishlistChange(product.id, added);
      }
    },
    [createIcon('heart', { size: 16, filled: wishlisted })]
  );

  const mediaLink = h(
    'a',
    {
      href: `/product/${encodeURIComponent(product.slug)}`,
      className: 'product-card__media',
      tabIndex: '-1',
      'aria-hidden': 'true'
    },
    [
      h('img', {
        src: product.image,
        alt: '',
        width: '480',
        height: '360',
        loading: eager ? 'eager' : 'lazy',
        decoding: 'async'
      })
    ]
  );

  const addBtn = h(
    'button',
    {
      type: 'button',
      className: 'btn btn-primary btn-sm',
      'aria-label': `Add ${product.title} to cart`,
      onClick: () => {
        const result = addToCart(product.id, 1);
        if (!result.ok) return;
        const msg = result.hitStockLimit
          ? `Max stock (${product.stock}) of ${product.title} is in your cart.`
          : `Added ${product.title} to cart.`;
        showToast(msg, { variant: result.hitStockLimit ? 'accent' : 'success' });
        announce(msg);
      }
    },
    [createIcon('cart', { size: 14 }), h('span', { text: 'Add' })]
  );

  return h(
    'article',
    {
      className: 'product-card',
      dataset: { vtCard: product.id }
    },
    [
      badgeEl,
      wishBtn,
      mediaLink,
      h('div', { className: 'product-card__body' }, [
        h('div', { className: 'product-card__meta' }, [
          h('span', { className: 'product-card__cat', text: product.category }),
          h('span', { className: 'product-card__rating' }, [
            createIcon('star', { size: 13, filled: true, className: 'star-icon' }),
            h('span', { text: `${product.rating.toFixed(1)}` }),
            h('span', { className: 'visually-hidden', text: `out of 5 stars (${product.reviews} reviews)` })
          ])
        ]),
        h('h3', { className: 'product-card__title' }, [
          h('a', {
            href: `/product/${encodeURIComponent(product.slug)}`,
            text: product.title
          })
        ]),
        h('p', { className: 'product-card__desc', text: product.shortDesc }),
        h('div', { className: 'product-card__footer' }, [
          h('div', {}, [
            h('span', { className: 'product-card__price', text: formatPrice(product.price) }),
            h('span', {
              className: 'product-card__stock mono',
              text: `${product.stock} in stock`
            })
          ]),
          addBtn
        ])
      ])
    ]
  );
}
