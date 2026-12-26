import { announce } from './utils/dom.js';

let routeTable = [];
let onRender = null;
let lastRenderedPath = null;
let activeTransitionName = null;

export function registerRoutes(routes, renderCallback) {
  routeTable = routes;
  onRender = renderCallback;
}

export function parseRoute(pathname) {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') || '/';

  for (const route of routeTable) {
    if (route.path === '*') continue;
    const paramNames = [];
    const patternStr = route.path
      .split('/')
      .map((segment) => {
        if (segment.startsWith(':')) {
          paramNames.push(segment.slice(1));
          return '([^/]+)';
        }
        return segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      })
      .join('/');

    const regex = new RegExp(`^${patternStr}$`);
    const match = normalized.match(regex);
    if (match) {
      const params = {};
      paramNames.forEach((name, idx) => {
        params[name] = decodeURIComponent(match[idx + 1]);
      });
      return { route, params, path: normalized };
    }
  }

  const fallback = routeTable.find((r) => r.path === '*');
  return { route: fallback, params: {}, path: normalized };
}

function updateActiveNavLinks(path) {
  const navLinks = document.querySelectorAll('a[data-nav-link]');
  for (const link of navLinks) {
    const target = link.getAttribute('href') || '/';
    const isActive =
      target === '/'
        ? path === '/'
        : path === target || (target === '/catalog' && path.startsWith('/product/'));
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

function updateDocumentMeta(meta = {}) {
  document.title = meta.title
    ? `${meta.title} — VoltCraft`
    : 'VoltCraft — Electronics, Embedded Hardware & Developer Gear';

  const descTag = document.querySelector('meta[name="description"]');
  if (descTag && meta.description) {
    descTag.setAttribute('content', meta.description);
  }
}

function focusMainHeading() {
  const main = document.getElementById('main-content');
  if (!main) return;
  const heading = main.querySelector('h1');
  if (heading) {
    if (!heading.hasAttribute('tabindex')) {
      heading.setAttribute('tabindex', '-1');
    }
    heading.focus({ preventScroll: true });
    return heading.textContent?.trim() || '';
  }
  main.focus({ preventScroll: true });
  return '';
}

function closeMobileNavIfOpen() {
  const menu = document.getElementById('site-menu');
  if (menu && menu.hasAttribute('popover') && typeof menu.matches === 'function') {
    try {
      if (menu.matches(':popover-open')) {
        menu.hidePopover();
      }
    } catch {
      // Ignore if popover API not active.
    }
  }
}

export function setPendingTransitionName(name) {
  activeTransitionName = name;
}

export function consumePendingTransitionName() {
  const val = activeTransitionName;
  activeTransitionName = null;
  return val;
}

export function navigate(to, { replace = false, skipTransition = false, scroll = true } = {}) {
  const url = new URL(to, window.location.origin);
  if (url.origin !== window.location.origin) {
    window.location.assign(url.href);
    return;
  }

  const targetFull = `${url.pathname}${url.search}${url.hash}`;
  const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;

  closeMobileNavIfOpen();

  if (targetFull !== currentFull) {
    if (replace) {
      window.history.replaceState(null, '', targetFull);
    } else {
      window.history.pushState(null, '', targetFull);
    }
  }

  renderCurrentRoute({ skipTransition, scroll, query: url.searchParams });
}

export function renderCurrentRoute({
  skipTransition = false,
  scroll = true,
  query = new URLSearchParams(window.location.search)
} = {}) {
  if (!onRender) return;

  const { route, params, path } = parseRoute(window.location.pathname);
  const isInitial = lastRenderedPath === null;
  const shouldTransition =
    !isInitial &&
    !skipTransition &&
    typeof document.startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const commit = () => {
    const meta = onRender(route, params, query, path) || {};
    updateActiveNavLinks(path);
    updateDocumentMeta(meta);
    if (scroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const afterCommit = () => {
    lastRenderedPath = path;
    // Remove any leftover shared-element transition names
    document.querySelectorAll('.vt-selected').forEach((el) => {
      el.classList.remove('vt-selected');
      el.style.removeProperty('view-transition-name');
    });
    if (!isInitial) {
      const headingText = focusMainHeading();
      if (headingText) {
        announce(`Navigated to ${headingText}`);
      }
    }
  };

  if (shouldTransition) {
    const transition = document.startViewTransition(() => {
      commit();
    });
    transition.finished.finally(afterCommit);
  } else {
    commit();
    afterCommit();
  }
}

export function startRouter() {
  document.addEventListener('click', (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const link = event.target.closest('a[href]');
    if (!link) return;
    if (link.hasAttribute('download') || link.getAttribute('target') === '_blank') return;

    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return;
    }

    const url = new URL(link.href, window.location.origin);
    if (url.origin !== window.location.origin) return;

    event.preventDefault();
    const cardImg = link.closest('[data-vt-card]')?.querySelector('.product-card__media img');
    if (cardImg && url.pathname.startsWith('/product/')) {
      document.querySelectorAll('.vt-selected').forEach((el) => {
        el.classList.remove('vt-selected');
        el.style.removeProperty('view-transition-name');
      });
      cardImg.classList.add('vt-selected');
      cardImg.style.viewTransitionName = 'product-hero';
      setPendingTransitionName('product-hero');
    }

    navigate(`${url.pathname}${url.search}${url.hash}`);
  });

  window.addEventListener('popstate', () => {
    renderCurrentRoute({ scroll: false });
  });

  renderCurrentRoute({ skipTransition: true, scroll: false });
}
