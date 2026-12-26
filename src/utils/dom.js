const SVG_NS = 'http://www.w3.org/2000/svg';

const ICON_PATHS = {
  bolt: [
    ['polygon', { points: '13 2 3 14 12 14 11 22 21 10 12 10 13 2' }]
  ],
  search: [
    ['circle', { cx: '11', cy: '11', r: '8' }],
    ['line', { x1: '21', y1: '21', x2: '16.65', y2: '16.65' }]
  ],
  cart: [
    ['circle', { cx: '9', cy: '21', r: '1' }],
    ['circle', { cx: '20', cy: '21', r: '1' }],
    ['path', { d: 'M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6' }]
  ],
  heart: [
    [
      'path',
      {
        d: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'
      }
    ]
  ],
  sun: [
    ['circle', { cx: '12', cy: '12', r: '5' }],
    ['line', { x1: '12', y1: '1', x2: '12', y2: '3' }],
    ['line', { x1: '12', y1: '21', x2: '12', y2: '23' }],
    ['line', { x1: '4.22', y1: '4.22', x2: '5.64', y2: '5.64' }],
    ['line', { x1: '18.36', y1: '18.36', x2: '19.78', y2: '19.78' }],
    ['line', { x1: '1', y1: '12', x2: '3', y2: '12' }],
    ['line', { x1: '21', y1: '12', x2: '23', y2: '12' }],
    ['line', { x1: '4.22', y1: '19.78', x2: '5.64', y2: '18.36' }],
    ['line', { x1: '18.36', y1: '5.64', x2: '19.78', y2: '4.22' }]
  ],
  moon: [
    ['path', { d: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' }]
  ],
  menu: [
    ['line', { x1: '3', y1: '6', x2: '21', y2: '6' }],
    ['line', { x1: '3', y1: '12', x2: '21', y2: '12' }],
    ['line', { x1: '3', y1: '18', x2: '21', y2: '18' }]
  ],
  close: [
    ['line', { x1: '18', y1: '6', x2: '6', y2: '18' }],
    ['line', { x1: '6', y1: '6', x2: '18', y2: '18' }]
  ],
  star: [
    [
      'polygon',
      {
        points:
          '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'
      }
    ]
  ],
  arrowRight: [
    ['line', { x1: '5', y1: '12', x2: '19', y2: '12' }],
    ['polyline', { points: '12 5 19 12 12 19' }]
  ],
  arrowLeft: [
    ['line', { x1: '19', y1: '12', x2: '5', y2: '12' }],
    ['polyline', { points: '12 19 5 12 12 5' }]
  ],
  cpu: [
    ['rect', { x: '4', y: '4', width: '16', height: '16', rx: '2', ry: '2' }],
    ['rect', { x: '9', y: '9', width: '6', height: '6' }],
    ['line', { x1: '9', y1: '1', x2: '9', y2: '4' }],
    ['line', { x1: '15', y1: '1', x2: '15', y2: '4' }],
    ['line', { x1: '9', y1: '20', x2: '9', y2: '23' }],
    ['line', { x1: '15', y1: '20', x2: '15', y2: '23' }],
    ['line', { x1: '20', y1: '9', x2: '23', y2: '9' }],
    ['line', { x1: '20', y1: '14', x2: '23', y2: '14' }],
    ['line', { x1: '1', y1: '9', x2: '4', y2: '9' }],
    ['line', { x1: '1', y1: '14', x2: '4', y2: '14' }]
  ],
  activity: [
    ['polyline', { points: '22 12 18 12 15 21 9 3 6 12 2 12' }]
  ],
  zap: [
    ['polygon', { points: '13 2 3 14 12 14 11 22 21 10 12 10 13 2' }]
  ],
  keyboard: [
    ['rect', { x: '2', y: '4', width: '20', height: '16', rx: '2', ry: '2' }],
    ['line', { x1: '6', y1: '8', x2: '6.01', y2: '8' }],
    ['line', { x1: '10', y1: '8', x2: '10.01', y2: '8' }],
    ['line', { x1: '14', y1: '8', x2: '14.01', y2: '8' }],
    ['line', { x1: '18', y1: '8', x2: '18.01', y2: '8' }],
    ['line', { x1: '8', y1: '12', x2: '8.01', y2: '12' }],
    ['line', { x1: '12', y1: '12', x2: '12.01', y2: '12' }],
    ['line', { x1: '16', y1: '12', x2: '16.01', y2: '12' }],
    ['line', { x1: '7', y1: '16', x2: '17', y2: '16' }]
  ],
  trash: [
    ['polyline', { points: '3 6 5 6 21 6' }],
    ['path', { d: 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' }],
    ['path', { d: 'M10 11v6' }],
    ['path', { d: 'M14 11v6' }],
    ['path', { d: 'M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' }]
  ],
  plus: [
    ['line', { x1: '12', y1: '5', x2: '12', y2: '19' }],
    ['line', { x1: '5', y1: '12', x2: '19', y2: '12' }]
  ],
  minus: [
    ['line', { x1: '5', y1: '12', x2: '19', y2: '12' }]
  ],
  check: [
    ['polyline', { points: '20 6 9 17 4 12' }]
  ],
  shield: [
    ['path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }],
    ['polyline', { points: '9 12 11 14 15 10' }]
  ],
  truck: [
    ['rect', { x: '1', y: '3', width: '15', height: '13' }],
    ['polygon', { points: '16 8 20 8 23 11 23 16 16 16 16 8' }],
    ['circle', { cx: '5.5', cy: '18.5', r: '2.5' }],
    ['circle', { cx: '18.5', cy: '18.5', r: '2.5' }]
  ],
  package: [
    ['line', { x1: '16.5', y1: '9.4', x2: '7.5', y2: '4.21' }],
    ['path', { d: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' }],
    ['polyline', { points: '3.27 6.96 12 12.01 20.73 6.96' }],
    ['line', { x1: '12', y1: '22.08', x2: '12', y2: '12' }]
  ],
  tag: [
    ['path', { d: 'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z' }],
    ['line', { x1: '7', y1: '7', x2: '7.01', y2: '7' }]
  ],
  alert: [
    ['circle', { cx: '12', cy: '12', r: '10' }],
    ['line', { x1: '12', y1: '8', x2: '12', y2: '12' }],
    ['line', { x1: '12', y1: '16', x2: '12.01', y2: '16' }]
  ]
};

/**
 * Safe DOM element builder — never uses innerHTML.
 */
export function h(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);

  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === null || value === undefined || value === false) continue;

    if (key === 'className') {
      el.className = value;
    } else if (key === 'htmlFor') {
      el.setAttribute('for', String(value));
    } else if (key === 'tabIndex') {
      el.setAttribute('tabindex', String(value));
    } else if (key === 'text') {
      el.textContent = String(value);
    } else if (key === 'dataset' && typeof value === 'object') {
      for (const [dataKey, dataVal] of Object.entries(value)) {
        if (dataVal !== null && dataVal !== undefined) {
          el.dataset[dataKey] = String(dataVal);
        }
      }
    } else if (key === 'style' && typeof value === 'object') {
      for (const [prop, propVal] of Object.entries(value)) {
        if (prop.startsWith('--')) {
          el.style.setProperty(prop, String(propVal));
        } else {
          el.style[prop] = String(propVal);
        }
      }
    } else if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (value === true) {
      el.setAttribute(key, '');
    } else {
      el.setAttribute(key, String(value));
    }
  }

  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child === null || child === undefined || child === false) continue;
    if (child instanceof Node) {
      el.appendChild(child);
    } else {
      el.appendChild(document.createTextNode(String(child)));
    }
  }

  return el;
}

export function clear(el) {
  if (el) {
    el.replaceChildren();
  }
}

export function createIcon(name, { size = 18, className = '', filled = false } = {}) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', filled ? 'currentColor' : 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.classList.add('icon');
  if (className) {
    for (const cls of className.split(/\s+/).filter(Boolean)) {
      svg.classList.add(cls);
    }
  }

  const defs = ICON_PATHS[name] ?? ICON_PATHS.bolt;
  for (const [shape, attrs] of defs) {
    const node = document.createElementNS(SVG_NS, shape);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    svg.appendChild(node);
  }

  return svg;
}

export function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

let liveAnnounceTimer = null;

export function announce(message) {
  const region = document.getElementById('live-announcer');
  if (!region) return;
  clearTimeout(liveAnnounceTimer);
  region.textContent = '';
  liveAnnounceTimer = setTimeout(() => {
    region.textContent = message;
  }, 60);
}
