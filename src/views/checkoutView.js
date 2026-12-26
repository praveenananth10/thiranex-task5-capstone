import { openModal } from '../components/modal.js';
import { showToast } from '../components/toast.js';
import { navigate } from '../router.js';
import { getCartTotals, placeOrder } from '../state/store.js';
import { announce, createIcon, formatPrice, h } from '../utils/dom.js';

function createFormField({
  id,
  name,
  label,
  type = 'text',
  required = true,
  autocomplete = 'off',
  placeholder = '',
  hint = '',
  errorMsg = '',
  pattern = null,
  inputmode = null,
  fullWidth = false
}) {
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : null;

  const input = h('input', {
    id,
    name,
    type,
    className: 'input',
    required,
    autocomplete,
    placeholder,
    pattern,
    inputmode,
    'aria-invalid': 'false',
    'aria-describedby': hintId,
    dataset: { error: errorId }
  });

  return h('div', { className: `field${fullWidth ? ' field--full' : ''}` }, [
    h('label', { htmlFor: id, text: label }),
    hint ? h('span', { id: hintId, className: 'hint', text: hint }) : null,
    input,
    h('div', { id: errorId, className: 'error-msg' }, [
      h('span', { role: 'img', 'aria-label': 'Error', text: '⚠ ' }),
      h('span', { text: errorMsg })
    ])
  ]);
}

/**
 * Syncs aria-invalid and aria-describedby with :user-invalid per Modern Web Guidance.
 * Also applies a fallback class for any browser lacking :user-invalid.
 */
function wireAccessibleValidation(form) {
  const supportsUserInvalid =
    typeof CSS !== 'undefined' && typeof CSS.supports === 'function'
      ? CSS.supports('selector(:user-invalid)')
      : false;
  const dirty = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const syncAria = (el, shouldAnnounce = false) => {
    if (!el.matches?.('input, select, textarea')) return;

    let isInvalid = false;
    if (supportsUserInvalid) {
      isInvalid = el.matches(':user-invalid');
    } else {
      const state = dirty.get(el);
      if (state?.hasBlurred) {
        isInvalid = !el.validity.valid;
        el.classList.toggle('user-invalid-fallback', isInvalid);
        el.classList.toggle('user-valid-fallback', !isInvalid);
      }
    }

    if (isInvalid) {
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
      if (shouldAnnounce && !announced.has(el)) {
        const errorEl = document.getElementById(el.dataset.error);
        const fieldLabel = el.labels?.[0]?.textContent?.trim() || el.name;
        if (errorEl) {
          announce(`${fieldLabel}: ${errorEl.textContent.replace('⚠', '').trim()}`);
        }
        announced.add(el);
      }
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
    }
  };

  form.addEventListener(
    'blur',
    (e) => {
      const el = e.target;
      if (!el.matches?.('input, select, textarea')) return;
      const st = dirty.get(el) || { hasInteracted: false, hasBlurred: false };
      st.hasBlurred = true;
      dirty.set(el, st);
      syncAria(el, true);
    },
    true
  );

  form.addEventListener('input', (e) => {
    const el = e.target;
    if (!el.matches?.('input, select, textarea')) return;
    const st = dirty.get(el) || { hasInteracted: false, hasBlurred: false };
    st.hasInteracted = true;
    dirty.set(el, st);
    if (el.hasAttribute('aria-invalid')) syncAria(el, false);
  });

  form.addEventListener(
    'invalid',
    (e) => {
      const el = e.target;
      dirty.set(el, { hasInteracted: true, hasBlurred: true });
      announced.add(el);
      syncAria(el, false);
    },
    true
  );
}

export function renderCheckoutView() {
  const totals = getCartTotals();

  if (totals.items.length === 0) {
    const emptySection = h('section', { className: 'section', 'aria-labelledby': 'checkout-heading' }, [
      h('div', { className: 'container' }, [
        h('div', { className: 'section-header', style: { marginBlockEnd: '1.5rem' } }, [
          h('div', {}, [
            h('div', { className: 'section-eyebrow', text: '// Checkout' }),
            h('h1', { id: 'checkout-heading', className: 'section-title', text: 'Checkout', tabIndex: '-1' })
          ])
        ]),
        h('div', { className: 'empty-state' }, [
          h('div', { className: 'empty-state__icon', 'aria-hidden': 'true' }, [
            createIcon('package', { size: 26 })
          ]),
          h('h2', { text: 'Your cart is empty' }),
          h('p', {
            className: 'empty-state__desc',
            text: 'Add hardware items to your shopping cart before proceeding to checkout.'
          }),
          h('a', { href: '/catalog', className: 'btn btn-primary btn-lg' }, [
            h('span', { text: 'Browse Catalog' }),
            createIcon('arrowRight', { size: 18 })
          ])
        ])
      ])
    ]);

    return {
      node: emptySection,
      meta: {
        title: 'Checkout',
        description: 'Complete your VoltCraft hardware order.'
      }
    };
  }

  const countrySelect = h(
    'select',
    {
      id: 'checkout-country',
      name: 'country',
      className: 'select',
      required: true,
      autocomplete: 'country-name',
      'aria-invalid': 'false'
    },
    [
      h('option', { value: 'United States', text: 'United States' }),
      h('option', { value: 'Canada', text: 'Canada' }),
      h('option', { value: 'United Kingdom', text: 'United Kingdom' }),
      h('option', { value: 'Germany', text: 'Germany' }),
      h('option', { value: 'India', text: 'India' }),
      h('option', { value: 'Japan', text: 'Japan' })
    ]
  );

  const form = h('form', { id: 'checkout-form', className: 'checkout-stack' }, [
    h('fieldset', { className: 'fieldset-card' }, [
      h('legend', { text: 'Contact & Shipping' }),
      h('div', { className: 'form-grid' }, [
        createFormField({
          id: 'checkout-name',
          name: 'fullName',
          label: 'Full Name',
          autocomplete: 'name',
          placeholder: 'Ada Lovelace',
          errorMsg: 'Enter your full name to receive shipping updates.',
          fullWidth: true
        }),
        createFormField({
          id: 'checkout-email',
          name: 'email',
          label: 'Email Address',
          type: 'email',
          autocomplete: 'email',
          hint: 'Format: you@example.com',
          placeholder: 'ada@voltcraft.dev',
          errorMsg: 'Enter a valid email address in the format you@example.com.',
          fullWidth: true
        }),
        createFormField({
          id: 'checkout-address',
          name: 'address',
          label: 'Street Address',
          autocomplete: 'street-address',
          placeholder: '42 Silicon Way, Suite B',
          errorMsg: 'Enter your street delivery address.',
          fullWidth: true
        }),
        createFormField({
          id: 'checkout-city',
          name: 'city',
          label: 'City',
          autocomplete: 'address-level2',
          placeholder: 'San Jose',
          errorMsg: 'Enter your city.'
        }),
        createFormField({
          id: 'checkout-postal',
          name: 'postalCode',
          label: 'Postal / ZIP Code',
          autocomplete: 'postal-code',
          placeholder: '95110',
          pattern: '[A-Za-z0-9\\s-]{3,12}',
          errorMsg: 'Enter a valid postal code (3–12 characters).'
        }),
        h('div', { className: 'field field--full' }, [
          h('label', { htmlFor: 'checkout-country', text: 'Country / Region' }),
          countrySelect
        ])
      ])
    ]),
    h('fieldset', { className: 'fieldset-card' }, [
      h('legend', { text: 'Payment (Demo — No Real Charge)' }),
      h('p', {
        className: 'section-subtitle',
        style: { marginBlockStart: '0', marginBlockEnd: '1rem', fontSize: 'var(--text-xs)' },
        text: 'This is a capstone simulation. Do not enter real payment credentials.'
      }),
      h('div', { className: 'form-grid' }, [
        createFormField({
          id: 'checkout-card-name',
          name: 'cardName',
          label: 'Name on Mock Card',
          autocomplete: 'off',
          placeholder: 'Ada Lovelace',
          errorMsg: 'Enter a cardholder name (mock).',
          fullWidth: true
        }),
        createFormField({
          id: 'checkout-card-last4',
          name: 'cardMock',
          label: 'Test Card Suffix (4 digits)',
          hint: 'Example: 4242',
          placeholder: '4242',
          inputmode: 'numeric',
          pattern: '[0-9]{4}',
          errorMsg: 'Enter exactly 4 digits for the mock card suffix.'
        }),
        createFormField({
          id: 'checkout-exp',
          name: 'cardExp',
          label: 'Mock Expiry (MM/YY)',
          hint: 'Example: 12/28',
          placeholder: '12/28',
          pattern: '(0[1-9]|1[0-2])\\/[0-9]{2}',
          errorMsg: 'Enter a valid MM/YY expiry date.'
        })
      ])
    ]),
    h('button', { type: 'submit', className: 'btn btn-primary btn-lg btn-full' }, [
      createIcon('shield', { size: 18 }),
      h('span', { text: `Place Order · ${formatPrice(totals.total)}` })
    ])
  ]);

  wireAccessibleValidation(form);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      announce('Please fix the highlighted checkout fields.');
      return;
    }

    const fd = new FormData(form);
    const order = placeOrder({
      fullName: String(fd.get('fullName') || ''),
      email: String(fd.get('email') || ''),
      address: String(fd.get('address') || ''),
      city: String(fd.get('city') || ''),
      postalCode: String(fd.get('postalCode') || ''),
      country: String(fd.get('country') || '')
    });

    if (!order) return;

    announce(`Order ${order.orderNumber} confirmed for ${formatPrice(order.total)}.`);
    showToast(`Order ${order.orderNumber} confirmed!`, { variant: 'success' });

    openModal({
      title: 'Order Confirmed',
      closeLabel: 'Close confirmation',
      bodyNodes: [
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--success-text)', fontWeight: '700' } }, [
          createIcon('check', { size: 22 }),
          h('span', { text: `Thank you, ${order.customer.name}!` })
        ]),
        h('p', {
          style: { color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' },
          text: `Your mock order confirmation has been generated for ${order.customer.email}. No payment was charged.`
        }),
        h('div', { className: 'order-summary-box' }, [
          h('div', { className: 'summary-row' }, [
            h('span', { text: 'Order Reference' }),
            h('strong', { className: 'mono', style: { color: 'var(--text-accent)' }, text: order.orderNumber })
          ]),
          h('div', { className: 'summary-row' }, [
            h('span', { text: 'Ship To' }),
            h('span', { text: `${order.customer.city}, ${order.customer.country}` })
          ]),
          h('div', { className: 'summary-row' }, [
            h('span', { text: 'Items Ordered' }),
            h('span', { className: 'mono', text: String(order.items.reduce((s, i) => s + i.qty, 0)) })
          ]),
          order.discount > 0
            ? h('div', { className: 'summary-row is-discount' }, [
                h('span', { text: `Discount (${order.promoCode})` }),
                h('span', { className: 'mono', text: `-${formatPrice(order.discount)}` })
              ])
            : null,
          h('div', { className: 'summary-row is-total' }, [
            h('span', { text: 'Total Paid (Mock)' }),
            h('span', { className: 'mono', text: formatPrice(order.total) })
          ])
        ])
      ],
      actions: [
        { label: 'Back to Home', value: 'home', variant: 'secondary' },
        { label: 'Continue Shopping', value: 'catalog', variant: 'primary', autofocus: true }
      ],
      onClose: (value) => {
        navigate(value === 'home' ? '/' : '/catalog');
      }
    });
  });

  const summaryPanel = h('aside', { className: 'panel', 'aria-labelledby': 'checkout-summary-heading' }, [
    h('h2', { id: 'checkout-summary-heading', className: 'panel-title', text: 'In Your Order' }),
    h(
      'ul',
      { className: 'summary-mini-list' },
      totals.items.map(({ product, qty, lineTotal }) =>
        h('li', { className: 'summary-mini-item' }, [
          h('span', { text: `${qty} × ${product.title}` }),
          h('span', { className: 'mono', text: formatPrice(lineTotal) })
        ])
      )
    ),
    h('div', { className: 'summary-rows' }, [
      h('div', { className: 'summary-row' }, [
        h('span', { text: 'Subtotal' }),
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
        h('span', { className: 'mono', text: totals.shipping === 0 ? 'FREE' : formatPrice(totals.shipping) })
      ]),
      h('div', { className: 'summary-row' }, [
        h('span', { text: 'Tax (8%)' }),
        h('span', { className: 'mono', text: formatPrice(totals.tax) })
      ]),
      h('div', { className: 'summary-row is-total' }, [
        h('span', { text: 'Total' }),
        h('span', { className: 'mono', text: formatPrice(totals.total) })
      ])
    ]),
    h('a', { href: '/cart', className: 'btn btn-ghost btn-sm btn-full' }, [
      createIcon('arrowLeft', { size: 14 }),
      h('span', { text: 'Edit Cart' })
    ])
  ]);

  const section = h('section', { className: 'section', 'aria-labelledby': 'checkout-heading' }, [
    h('div', { className: 'container' }, [
      h('div', { className: 'section-header', style: { marginBlockEnd: '1.5rem' } }, [
        h('div', {}, [
          h('div', { className: 'section-eyebrow', text: '// Final Step' }),
          h('h1', { id: 'checkout-heading', className: 'section-title', text: 'Checkout', tabIndex: '-1' }),
          h('p', {
            className: 'section-subtitle',
            text: 'Enter shipping details below to complete your simulated VoltCraft order.'
          })
        ])
      ]),
      h('div', { className: 'split-layout' }, [form, summaryPanel])
    ])
  ]);

  return {
    node: section,
    meta: {
      title: 'Checkout',
      description: 'Complete your VoltCraft hardware order securely.'
    }
  };
}
