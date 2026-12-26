import { createIcon, h } from '../utils/dom.js';

let containerEl = null;

function ensureContainer() {
  if (!containerEl) {
    containerEl = h('div', {
      className: 'toast-container',
      id: 'toast-container',
      role: 'status',
      'aria-live': 'polite',
      'aria-atomic': 'false'
    });
    document.body.appendChild(containerEl);
  }
  return containerEl;
}

export function showToast(message, { variant = 'accent', duration = 3200 } = {}) {
  const host = ensureContainer();

  // Keep stack compact (max 3 visible)
  while (host.children.length >= 3) {
    host.firstElementChild?.remove();
  }

  const iconName =
    variant === 'success' ? 'check' : variant === 'error' ? 'alert' : 'bolt';

  const dismiss = () => {
    toast.remove();
  };

  const toast = h('div', { className: `toast toast--${variant}` }, [
    createIcon(iconName, { size: 16 }),
    h('span', { text: message }),
    h(
      'button',
      {
        type: 'button',
        className: 'toast__close',
        'aria-label': 'Dismiss notification',
        onClick: dismiss
      },
      [createIcon('close', { size: 14 })]
    )
  ]);

  host.appendChild(toast);

  if (duration > 0) {
    const timer = window.setTimeout(dismiss, duration);
    toast.addEventListener(
      'pointerenter',
      () => window.clearTimeout(timer),
      { once: true }
    );
  }

  return dismiss;
}
