import { confirmModal } from '../components/modal.js';
import { showToast } from '../components/toast.js';
import {
  applyPromoCode,
  clearCart,
  clearPromoCode,
  getCartTotals,
  removeFromCart,
  updateCartQty
} from '../state/store.js';
import { announce, clear, createIcon, formatPrice, h } from '../utils/dom.js';

export function renderCartView() {
  const container = h('div', { className: 'container' });
  const section = h('section', { className: 'section', 'aria-labelledby': 'cart-heading' }, [container]);

  let promoFeedbackText = '';
  let promoFeedbackKind = '';

  const renderContent = () => {
    const totals = getCartTotals();
    clear(container);

    const header = h('div', { className: 'section-header', style: { marginBlockEnd: '1.5rem' } }, [
      h('div', {}, [
        h('div', { className: 'section-eyebrow', text: '// Order Bag' }),
        h('h1', { id: 'cart-heading', className: 'section-title', text: 'Shopping Cart', tabIndex: '-1' }),
        h('p', {
          className: 'section-subtitle',
          text:
            totals.itemCount === 0
              ? 'Your cart is currently empty.'
              : `${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'} ready for checkout.`
        })
      ]),
      totals.items.length > 0
        ? h(
            'button',
            {
              type: 'button',
              className: 'btn btn-ghost btn-sm',
              text: 'Clear cart',
              onClick: async () => {
                const confirmed = await confirmModal({
                  title: 'Clear shopping cart?',
                  message: 'This will remove all items and any applied promo code from your cart.',
                  confirmLabel: 'Clear Cart',
                  cancelLabel: 'Keep Items'
                });
                if (confirmed) {
                  clearCart();
                  promoFeedbackText = '';
                  promoFeedbackKind = '';
                  showToast('Cart cleared.', { variant: 'accent' });
                  announce('Shopping cart cleared.');
                  renderContent();
                }
              }
            }
          )
        : null
    ]);

    container.appendChild(header);

    if (totals.items.length === 0) {
      container.appendChild(
        h('div', { className: 'empty-state' }, [
          h('div', { className: 'empty-state__icon', 'aria-hidden': 'true' }, [
            createIcon('cart', { size: 26 })
          ]),
          h('h2', { text: 'No hardware in your cart yet' }),
          h('p', {
            className: 'empty-state__desc',
            text: 'Explore our microcontrollers, logic analyzers, GaN power supplies, and programmable keyboards.'
          }),
          h('a', { href: '/catalog', className: 'btn btn-primary btn-lg' }, [
            h('span', { text: 'Browse Catalog' }),
            createIcon('arrowRight', { size: 18 })
          ])
        ])
      );
      return;
    }

    const itemsList = h(
      'div',
      { className: 'cart-list', role: 'list', 'aria-label': 'Cart items' },
      totals.items.map(({ product, qty, lineTotal }) =>
        h('article', { className: 'cart-item', role: 'listitem' }, [
          h('a', { href: `/product/${encodeURIComponent(product.slug)}`, tabIndex: '-1', 'aria-hidden': 'true' }, [
            h('img', {
              src: product.image,
              alt: '',
              width: '96',
              height: '72',
              className: 'cart-item__thumb',
              loading: 'lazy',
              decoding: 'async'
            })
          ]),
          h('div', { className: 'cart-item__info' }, [
            h('div', { className: 'product-card__cat', text: product.category }),
            h('h2', { className: 'cart-item__title' }, [
              h('a', { href: `/product/${encodeURIComponent(product.slug)}`, text: product.title })
            ]),
            h('div', {
              className: 'cart-item__unit',
              text: `${formatPrice(product.price)} each · ${product.stock} available`
            }),
            h('div', { className: 'cart-item__controls' }, [
              h('div', { className: 'qty-control', role: 'group', 'aria-label': `Quantity for ${product.title}` }, [
                h(
                  'button',
                  {
                    type: 'button',
                    'aria-label': `Decrease quantity of ${product.title}`,
                    onClick: () => {
                      updateCartQty(product.id, qty - 1);
                      announce(`Updated ${product.title} quantity to ${Math.max(0, qty - 1)}.`);
                      renderContent();
                    }
                  },
                  [createIcon('minus', { size: 14 })]
                ),
                h('span', { className: 'qty-control__value', text: String(qty) }),
                h(
                  'button',
                  {
                    type: 'button',
                    'aria-label': `Increase quantity of ${product.title}`,
                    disabled: qty >= product.stock,
                    onClick: () => {
                      updateCartQty(product.id, qty + 1);
                      announce(`Updated ${product.title} quantity to ${qty + 1}.`);
                      renderContent();
                    }
                  },
                  [createIcon('plus', { size: 14 })]
                )
              ]),
              h(
                'button',
                {
                  type: 'button',
                  className: 'btn btn-danger btn-sm',
                  'aria-label': `Remove ${product.title} from cart`,
                  onClick: () => {
                    removeFromCart(product.id);
                    showToast(`Removed ${product.title} from cart.`, { variant: 'accent' });
                    announce(`Removed ${product.title} from cart.`);
                    renderContent();
                  }
                },
                [createIcon('trash', { size: 14 }), h('span', { text: 'Remove' })]
              )
            ])
          ]),
          h('div', { className: 'cart-item__total' }, [
            h('span', {
              className: 'visually-hidden',
              text: 'Line total: '
            }),
            h('span', { text: formatPrice(lineTotal) })
          ])
        ])
      )
    );

    const shippingProgressPct = Math.min(
      100,
      Math.round((totals.subtotal / totals.freeShippingThreshold) * 100)
    );

    const shippingMeter = h('div', { className: 'shipping-meter' }, [
      h('p', {
        text:
          totals.shipping === 0
            ? totals.promo?.type === 'shipping'
              ? 'Free express shipping unlocked via FREESHIP.'
              : 'You unlocked free express shipping!'
            : `Add ${formatPrice(totals.freeShippingRemaining)} more for free express shipping.`
      }),
      h('div', { className: 'shipping-meter__track', 'aria-hidden': 'true' }, [
        h('div', {
          className: 'shipping-meter__fill',
          style: { inlineSize: `${totals.shipping === 0 ? 100 : shippingProgressPct}%` }
        })
      ])
    ]);

    const promoInput = h('input', {
      type: 'text',
      id: 'promo-code-input',
      className: 'input mono',
      placeholder: 'VOLT10, DEV15, or FREESHIP',
      value: totals.promo?.code ?? '',
      'aria-label': 'Promo code'
    });

    const promoForm = h(
      'form',
      {
        className: 'promo-form',
        onSubmit: (event) => {
          event.preventDefault();
          const result = applyPromoCode(promoInput.value);
          promoFeedbackText = result.message;
          promoFeedbackKind = result.ok ? 'is-success' : 'is-error';
          announce(result.message);
          if (result.ok) {
            showToast(result.message, { variant: 'success' });
          }
          renderContent();
        }
      },
      [
        promoInput,
        h('button', { type: 'submit', className: 'btn btn-secondary', text: 'Apply' })
      ]
    );

    const activePromoChip = totals.promo
      ? h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBlockStart: '0.6rem', gap: '0.5rem' } }, [
          h('span', { className: 'badge badge-success', text: `${totals.promo.code} · ${totals.promo.label}` }),
          h('button', {
            type: 'button',
            className: 'btn btn-ghost btn-sm',
            text: 'Remove',
            onClick: () => {
              clearPromoCode();
              promoFeedbackText = 'Promo code removed.';
              promoFeedbackKind = '';
              announce('Promo code removed.');
              renderContent();
            }
          })
        ])
      : null;

    const summaryPanel = h('aside', { className: 'panel', 'aria-labelledby': 'summary-heading' }, [
      h('h2', { id: 'summary-heading', className: 'panel-title', text: 'Order Summary' }),
      shippingMeter,
      h('div', {}, [
        h('label', {
          htmlFor: 'promo-code-input',
          style: { fontSize: 'var(--text-sm)', fontWeight: '600' },
          text: 'Promo Code'
        }),
        promoForm,
        activePromoChip,
        promoFeedbackText
          ? h('p', {
              className: `promo-feedback ${promoFeedbackKind}`,
              role: 'status',
              text: promoFeedbackText
            })
          : null
      ]),
      h('div', { className: 'summary-rows' }, [
        h('div', { className: 'summary-row' }, [
          h('span', { text: `Subtotal (${totals.itemCount})` }),
          h('span', { className: 'mono', text: formatPrice(totals.subtotal) })
        ]),
        totals.discount > 0
          ? h('div', { className: 'summary-row is-discount' }, [
              h('span', { text: `Discount (${totals.promo.code})` }),
              h('span', { className: 'mono', text: `-${formatPrice(totals.discount)}` })
            ])
          : null,
        h('div', { className: 'summary-row' }, [
          h('span', { text: 'Shipping' }),
          h('span', {
            className: 'mono',
            text: totals.shipping === 0 ? 'FREE' : formatPrice(totals.shipping)
          })
        ]),
        h('div', { className: 'summary-row' }, [
          h('span', { text: 'Estimated Tax (8%)' }),
          h('span', { className: 'mono', text: formatPrice(totals.tax) })
        ]),
        h('div', { className: 'summary-row is-total' }, [
          h('span', { text: 'Total' }),
          h('span', { className: 'mono', text: formatPrice(totals.total) })
        ])
      ]),
      h('a', { href: '/checkout', className: 'btn btn-primary btn-lg btn-full' }, [
        h('span', { text: 'Proceed to Checkout' }),
        createIcon('arrowRight', { size: 18 })
      ]),
      h('a', {
        href: '/catalog',
        className: 'btn btn-ghost btn-sm btn-full',
        style: { marginBlockStart: '0.5rem' },
        text: 'Continue Shopping'
      })
    ]);

    container.appendChild(h('div', { className: 'split-layout' }, [itemsList, summaryPanel]));
  };

  renderContent();

  return {
    node: section,
    meta: {
      title: 'Shopping Cart',
      description: 'Review your VoltCraft hardware order, apply promo codes, and proceed to checkout.'
    }
  };
}
