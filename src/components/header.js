import { getCartCount, getState, toggleTheme } from '../state/store.js';
import { announce, createIcon, h } from '../utils/dom.js';
import { showToast } from './toast.js';

export function createHeader() {
  const menuList = h('ul', { id: 'site-menu', className: 'site-menu', popover: 'auto' }, [
    h('li', {}, [h('a', { href: '/', 'data-nav-link': 'true', text: 'Home' })]),
    h('li', {}, [h('a', { href: '/catalog', 'data-nav-link': 'true', text: 'Catalog' })]),
    h('li', {}, [h('a', { href: '/cart', 'data-nav-link': 'true', text: 'Cart' })]),
    h('li', {}, [h('a', { href: '/checkout', 'data-nav-link': 'true', text: 'Checkout' })])
  ]);

  const menuButton = h(
    'button',
    {
      className: 'menu-button',
      type: 'button',
      popovertarget: 'site-menu',
      popovertargetaction: 'toggle',
      'aria-controls': 'site-menu',
      'aria-label': 'Toggle navigation menu'
    },
    [createIcon('menu', { size: 18 }), h('span', { text: 'Menu' })]
  );

  const nav = h('nav', { className: 'site-nav', 'aria-label': 'Primary' }, [menuButton, menuList]);

  const themeToggleLabel = () => {
    const current = getState().theme;
    return current === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  };

  const themeBtn = h(
    'button',
    {
      type: 'button',
      className: 'icon-btn theme-toggle',
      'aria-label': themeToggleLabel(),
      title: themeToggleLabel(),
      onClick: () => {
        const next = toggleTheme();
        const label = next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
        themeBtn.setAttribute('aria-label', label);
        themeBtn.setAttribute('title', label);
        announce(`Switched to ${next} theme`);
        showToast(`${next === 'dark' ? 'Dark' : 'Light'} mode enabled`, { variant: 'accent' });
      }
    },
    [
      createIcon('sun', { size: 18, className: 'icon-sun' }),
      createIcon('moon', { size: 18, className: 'icon-moon' })
    ]
  );

  const cartBadge = h('span', {
    className: 'cart-badge',
    id: 'header-cart-badge',
    'aria-hidden': 'true'
  });

  const cartLink = h(
    'a',
    {
      href: '/cart',
      className: 'icon-btn',
      id: 'header-cart-link',
      'aria-label': 'Shopping cart'
    },
    [createIcon('cart', { size: 18 }), cartBadge]
  );

  const actions = h('div', { className: 'header-actions' }, [themeBtn, cartLink]);

  const inner = h('div', { className: 'container header-inner' }, [
    h('a', { href: '/', className: 'site-logo', 'aria-label': 'VoltCraft home' }, [
      h('span', { className: 'site-logo__mark', 'aria-hidden': 'true' }, [
        createIcon('bolt', { size: 18, filled: true })
      ]),
      h('span', {}, ['Volt', h('span', { className: 'site-logo__accent', text: 'Craft' })])
    ]),
    h('div', { className: 'header-right' }, [nav, actions])
  ]);

  const header = h('header', { className: 'site-header' }, [inner]);

  const syncCartBadge = () => {
    const count = getCartCount();
    cartBadge.textContent = count > 99 ? '99+' : String(count);
    cartBadge.hidden = count === 0;
    cartLink.setAttribute(
      'aria-label',
      count === 0 ? 'Shopping cart (empty)' : `Shopping cart (${count} ${count === 1 ? 'item' : 'items'})`
    );
  };

  const syncThemeButton = () => {
    const label = themeToggleLabel();
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('title', label);
  };

  // Responsive inline/popover measurement per Modern Web Guidance navbar pattern
  let lastCollapsedWidth = 0;
  let rafId = null;

  const updateNavLayout = () => {
    const wasOpen =
      menuList.hasAttribute('popover') &&
      typeof menuList.matches === 'function' &&
      menuList.matches(':popover-open');

    const headerWidth = header.clientWidth;
    if (!header.classList.contains('is-wide') && headerWidth <= lastCollapsedWidth) {
      return;
    }

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    menuList.removeAttribute('popover');

    const fits = inner.scrollWidth <= inner.clientWidth + 1;

    if (!fits) {
      header.classList.remove('is-wide');
      menuList.setAttribute('popover', 'auto');
      lastCollapsedWidth = headerWidth;
      if (wasOpen && typeof menuList.showPopover === 'function') {
        try {
          menuList.showPopover();
        } catch {
          // Ignore popover restore failure.
        }
      }
    } else {
      lastCollapsedWidth = 0;
    }

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
      rafId = null;
    });
  };

  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(() => {
      updateNavLayout();
    });
    ro.observe(header);
    ro.observe(menuList);
  } else {
    window.addEventListener('resize', updateNavLayout);
  }

  requestAnimationFrame(updateNavLayout);
  syncCartBadge();
  syncThemeButton();

  return {
    element: header,
    syncCartBadge,
    syncThemeButton,
    updateNavLayout
  };
}
