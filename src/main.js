import './styles/variables.css';
import './styles/base.css';
import './styles/components.css';

import { createFooter } from './components/footer.js';
import { createHeader } from './components/header.js';
import { registerRoutes, startRouter } from './router.js';
import { initTheme, subscribe } from './state/store.js';
import { clear, h } from './utils/dom.js';
import { renderCartView } from './views/cartView.js';
import { renderCatalogView } from './views/catalogView.js';
import { renderCheckoutView } from './views/checkoutView.js';
import { renderHomeView } from './views/homeView.js';
import { renderNotFoundView } from './views/notFoundView.js';
import { renderProductDetailView } from './views/productDetailView.js';

function bootstrap() {
  initTheme();

  const appRoot = document.getElementById('app');
  if (!appRoot) return;

  const header = createHeader();
  const main = h('main', { id: 'main-content', tabIndex: '-1' });
  const footer = createFooter();

  appRoot.append(header.element, main, footer);

  subscribe((_state, reason) => {
    header.syncCartBadge();
    if (reason === 'theme') {
      header.syncThemeButton();
    }
  });

  registerRoutes(
    [
      { path: '/', render: renderHomeView },
      { path: '/catalog', render: renderCatalogView },
      { path: '/product/:slug', render: renderProductDetailView },
      { path: '/cart', render: renderCartView },
      { path: '/checkout', render: renderCheckoutView },
      { path: '*', render: renderNotFoundView }
    ],
    (route, params, queryParams, path) => {
      const view = route.render({ params, queryParams, path });
      clear(main);
      main.appendChild(view.node);
      return view.meta;
    }
  );

  startRouter();
}

bootstrap();
