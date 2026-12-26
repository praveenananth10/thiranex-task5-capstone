import { createProductCard } from '../components/productCard.js';
import { CATEGORIES, PRODUCTS } from '../data/products.js';
import { getState, resetFilters, setFilters } from '../state/store.js';
import { announce, clear, createIcon, h } from '../utils/dom.js';

function filterAndSortProducts(filters, wishlist) {
  const query = filters.search.trim().toLowerCase();

  let list = PRODUCTS.filter((product) => {
    if (filters.category !== 'All' && product.category !== filters.category) {
      return false;
    }
    if (filters.wishlistOnly && !wishlist.includes(product.id)) {
      return false;
    }
    if (query) {
      const haystack = `${product.title} ${product.category} ${product.shortDesc} ${product.description}`.toLowerCase();
      return haystack.includes(query);
    }
    return true;
  });

  switch (filters.sort) {
    case 'price-asc':
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case 'rating-desc':
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    case 'name-asc':
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      break;
  }

  return list;
}

export function renderCatalogView({ queryParams }) {
  const urlCategory = queryParams?.get('category');

  if (urlCategory && CATEGORIES.includes(urlCategory)) {
    setFilters({ category: urlCategory, wishlistOnly: false });
  } else if (urlCategory === 'All') {
    setFilters({ category: 'All' });
  }

  const state = getState();
  const activeFilters = { ...state.filters };

  const searchInput = h('input', {
    id: 'catalog-search',
    type: 'search',
    className: 'input',
    placeholder: 'Search boards, scopes, GaN PSUs, keyboards...',
    value: activeFilters.search,
    'aria-label': 'Search products'
  });

  const sortSelect = h(
    'select',
    {
      id: 'catalog-sort',
      className: 'select',
      'aria-label': 'Sort products'
    },
    [
      h('option', { value: 'featured', text: 'Sort: Featured' }),
      h('option', { value: 'price-asc', text: 'Price: Low to High' }),
      h('option', { value: 'price-desc', text: 'Price: High to Low' }),
      h('option', { value: 'rating-desc', text: 'Rating: Highest First' }),
      h('option', { value: 'name-asc', text: 'Name: A to Z' })
    ]
  );
  sortSelect.value = activeFilters.sort;

  const chipRow = h('div', { className: 'chip-row', role: 'group', 'aria-label': 'Category filters' });
  const resultsGrid = h('div', { className: 'product-grid', id: 'catalog-grid' });
  const countText = h('p', { className: 'mono', id: 'catalog-count' });
  const resetBtn = h(
    'button',
    {
      type: 'button',
      className: 'btn btn-ghost btn-sm',
      text: 'Reset filters'
    }
  );
  const wishlistChip = h(
    'button',
    {
      type: 'button',
      className: 'chip',
      'aria-pressed': String(activeFilters.wishlistOnly)
    },
    [
      createIcon('heart', { size: 13, filled: activeFilters.wishlistOnly }),
      h('span', { id: 'wishlist-chip-label', text: `Saved (${state.wishlist.length})` })
    ]
  );

  const renderResults = (shouldAnnounce = false) => {
    const latest = getState();
    const filtered = filterAndSortProducts(latest.filters, latest.wishlist);

    const hasActiveFilter =
      latest.filters.search.trim() !== '' ||
      latest.filters.category !== 'All' ||
      latest.filters.sort !== 'featured' ||
      latest.filters.wishlistOnly;

    resetBtn.hidden = !hasActiveFilter;

    // Update wishlist chip count & state
    const wLabel = wishlistChip.querySelector('#wishlist-chip-label');
    if (wLabel) wLabel.textContent = `Saved (${latest.wishlist.length})`;
    wishlistChip.setAttribute('aria-pressed', String(latest.filters.wishlistOnly));
    const wIcon = wishlistChip.querySelector('svg');
    if (wIcon) wIcon.setAttribute('fill', latest.filters.wishlistOnly ? 'currentColor' : 'none');

    // Sync category chips pressed state
    chipRow.querySelectorAll('[data-category]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.category === latest.filters.category));
    });

    countText.textContent =
      filtered.length === 1
        ? 'Showing 1 product'
        : `Showing ${filtered.length} of ${PRODUCTS.length} products`;

    clear(resultsGrid);

    if (filtered.length === 0) {
      resultsGrid.style.display = 'block';
      resultsGrid.appendChild(
        h('div', { className: 'empty-state' }, [
          h('div', { className: 'empty-state__icon', 'aria-hidden': 'true' }, [
            createIcon(latest.filters.wishlistOnly ? 'heart' : 'search', { size: 24 })
          ]),
          h('h2', {
            text: latest.filters.wishlistOnly ? 'No saved items yet' : 'No matching hardware found'
          }),
          h('p', {
            className: 'empty-state__desc',
            text: latest.filters.wishlistOnly
              ? 'Tap the heart icon on any product card to save hardware here for later.'
              : 'Try clearing your search query or switching to a different category filter.'
          }),
          h(
            'button',
            {
              type: 'button',
              className: 'btn btn-primary',
              text: 'Clear all filters',
              onClick: () => {
                resetFilters();
                searchInput.value = '';
                sortSelect.value = 'featured';
                renderResults(true);
              }
            }
          )
        ])
      );
    } else {
      resultsGrid.style.display = '';
      filtered.forEach((product, idx) => {
        resultsGrid.appendChild(
          createProductCard(product, {
            eager: idx < 4,
            onWishlistChange: () => {
              const updated = getState();
              const label = wishlistChip.querySelector('#wishlist-chip-label');
              if (label) label.textContent = `Saved (${updated.wishlist.length})`;
              if (updated.filters.wishlistOnly) {
                renderResults(false);
              }
            }
          })
        );
      });
    }

    if (shouldAnnounce) {
      announce(
        filtered.length === 0
          ? 'No matching products found.'
          : `${filtered.length} ${filtered.length === 1 ? 'product' : 'products'} displayed.`
      );
    }
  };

  // Build category filter chips
  ['All', ...CATEGORIES].forEach((category) => {
    chipRow.appendChild(
      h('button', {
        type: 'button',
        className: 'chip',
        dataset: { category },
        'aria-pressed': String(activeFilters.category === category),
        text: category,
        onClick: () => {
          setFilters({ category });
          const nextUrl =
            category === 'All' ? '/catalog' : `/catalog?category=${encodeURIComponent(category)}`;
          window.history.replaceState(null, '', nextUrl);
          renderResults(true);
        }
      })
    );
  });

  wishlistChip.addEventListener('click', () => {
    const next = !getState().filters.wishlistOnly;
    setFilters({ wishlistOnly: next });
    renderResults(true);
  });
  chipRow.appendChild(wishlistChip);

  let searchTimer = null;
  searchInput.addEventListener('input', () => {
    setFilters({ search: searchInput.value });
    clearTimeout(searchTimer);
    renderResults(false);
    searchTimer = window.setTimeout(() => {
      const count = filterAndSortProducts(getState().filters, getState().wishlist).length;
      announce(`${count} ${count === 1 ? 'product' : 'products'} match your search.`);
    }, 350);
  });

  sortSelect.addEventListener('change', () => {
    setFilters({ sort: sortSelect.value });
    renderResults(true);
  });

  resetBtn.addEventListener('click', () => {
    resetFilters();
    searchInput.value = '';
    sortSelect.value = 'featured';
    window.history.replaceState(null, '', '/catalog');
    renderResults(true);
  });

  const section = h('section', { className: 'section', 'aria-labelledby': 'catalog-heading' }, [
    h('div', { className: 'container' }, [
      h('div', { className: 'section-header', style: { marginBlockEnd: '1.5rem' } }, [
        h('div', {}, [
          h('div', { className: 'section-eyebrow', text: '// Full Inventory' }),
          h('h1', { id: 'catalog-heading', className: 'section-title', text: 'Hardware Catalog', tabIndex: '-1' }),
          h('p', {
            className: 'section-subtitle',
            text: 'Search, filter by engineering discipline, sort by price or rating, and save favorites.'
          })
        ])
      ]),
      h('div', { className: 'catalog-toolbar' }, [
        h('div', { className: 'catalog-toolbar__top' }, [
          h('div', { className: 'search-field' }, [
            createIcon('search', { size: 17, className: 'search-field__icon' }),
            searchInput
          ]),
          sortSelect,
          resetBtn
        ]),
        chipRow
      ]),
      h('div', { className: 'catalog-status' }, [countText]),
      resultsGrid
    ])
  ]);

  renderResults(false);

  return {
    node: section,
    meta: {
      title: 'Catalog',
      description:
        'Browse 12 curated electronics, microcontrollers, test & debug instruments, GaN power supplies, and developer peripherals.'
    }
  };
}
