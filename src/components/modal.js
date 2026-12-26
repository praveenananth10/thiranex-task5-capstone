import { createIcon, h } from '../utils/dom.js';

function enableLightDismissFallback(dialog) {
  if ('closedBy' in HTMLDialogElement.prototype) return;

  const isOutside = (e, targetDialog) => {
    const r = targetDialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e, dialog);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e, dialog)) {
      dialog.close();
    }
  });
}

/**
 * Accessible native <dialog> helper.
 * Follows modern modal dialog pattern: no redundant role/aria-modal,
 * clean returnValue reset, light-dismiss fallback, and Esc handling built in.
 */
export function openModal({
  title,
  bodyNodes = [],
  actions = [],
  closeLabel = 'Close dialog',
  dismissable = true,
  onClose = null
}) {
  const titleId = `modal-title-${Math.random().toString(36).slice(2, 8)}`;

  const closeBtn = h(
    'button',
    {
      type: 'button',
      className: 'btn btn-ghost btn-icon',
      'aria-label': closeLabel,
      onClick: () => dialog.close('dismiss')
    },
    [createIcon('close', { size: 18 })]
  );

  const actionRow = actions.map((action) => {
    const btn = h(
      'button',
      {
        type: 'button',
        className: `btn ${action.variant === 'primary' ? 'btn-primary' : action.variant === 'danger' ? 'btn-danger' : 'btn-secondary'}`,
        autofocus: action.autofocus ? true : undefined,
        onClick: () => {
          if (action.onClick) action.onClick(dialog);
          dialog.close(action.value ?? 'confirm');
        }
      },
      [action.label]
    );
    return btn;
  });

  const dialog = h(
    'dialog',
    {
      className: 'vc-dialog',
      'aria-labelledby': titleId,
      closedby: dismissable ? 'any' : 'closerequest'
    },
    [
      h('div', { className: 'vc-dialog__header' }, [
        h('h1', { id: titleId, className: 'vc-dialog__title', text: title }),
        closeBtn
      ]),
      h('div', { className: 'vc-dialog__body' }, bodyNodes),
      actionRow.length > 0 ? h('div', { className: 'vc-dialog__actions' }, actionRow) : null
    ]
  );

  if (dismissable) {
    enableLightDismissFallback(dialog);
  }

  dialog.addEventListener('close', () => {
    const result = dialog.returnValue;
    dialog.returnValue = '';
    dialog.remove();
    if (onClose) onClose(result);
  });

  document.body.appendChild(dialog);
  dialog.showModal();
  return dialog;
}

export function confirmModal({
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger'
}) {
  return new Promise((resolve) => {
    let resolved = false;
    openModal({
      title,
      bodyNodes: [h('p', { text: message })],
      actions: [
        { label: cancelLabel, value: 'cancel', variant: 'secondary', autofocus: true },
        { label: confirmLabel, value: 'confirm', variant }
      ],
      onClose: (value) => {
        if (!resolved) {
          resolved = true;
          resolve(value === 'confirm');
        }
      }
    });
  });
}
