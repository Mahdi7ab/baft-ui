import {controlLocale} from '../control-locale';

export type BaftInlineSave = (value: string) => void | Promise<void>;
export interface InlineEditOptions {
  value: string; required?: boolean; disabled?: boolean; locale?: string; errorMessage?: string; save: BaftInlineSave;
}

export function inlineEditLabels(label: string, locale = 'fa') {
  return controlLocale(locale).fa ? {
    edit: 'ویرایش', editName: `ویرایش ${label}`, save: 'ذخیره', cancel: 'انصراف', empty: 'بدون مقدار',
    required: 'واردکردن مقدار الزامی است.', failed: 'ذخیره انجام نشد. دوباره تلاش کنید.', saving: 'در حال ذخیره…',
  } : {
    edit: 'Edit', editName: `Edit ${label}`, save: 'Save', cancel: 'Cancel', empty: 'No value',
    required: 'Enter a value.', failed: 'Could not save. Try again.', saving: 'Saving…',
  };
}

/** Keep the draft in the native input until the host confirms a successful save. */
export function connectInlineEdit(root: HTMLElement, options: () => InlineEditOptions) {
  const trigger = root.querySelector<HTMLButtonElement>('[data-inline-trigger]')!;
  const display = root.querySelector<HTMLElement>('[data-inline-display]')!;
  const editor = root.querySelector<HTMLElement>('[data-inline-editor]')!;
  const input = root.querySelector<HTMLInputElement>('[data-inline-input]')!;
  const save = root.querySelector<HTMLButtonElement>('[data-inline-save]')!;
  const cancel = root.querySelector<HTMLButtonElement>('[data-inline-cancel]')!;
  const error = root.querySelector<HTMLElement>('[data-inline-error]')!;
  const status = root.querySelector<HTMLElement>('[data-inline-status]')!;
  let editing = false, pending = false, connected = true;
  const clearError = () => {error.hidden = true; error.textContent = ''; input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby');};
  const showError = (message: string) => {
    error.hidden = false; error.textContent = message; input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', error.id);
    if (root.contains(root.ownerDocument.activeElement) || root.ownerDocument.activeElement === root.ownerDocument.body) input.focus({preventScroll: true});
  };
  function close(restore: boolean) {
    editing = false; editor.hidden = true; display.hidden = false; clearError();
    if (restore && !trigger.disabled && trigger.isConnected) trigger.focus({preventScroll: true});
  }
  const start = () => {
    const current = options();
    if (editing || current.disabled) return;
    editing = true; input.value = current.value; clearError();
    display.hidden = true; editor.hidden = false; input.focus({preventScroll: true}); input.select();
  };
  const abandon = () => {if (editing && !pending) close(true);};
  async function commit() {
    if (!editing || pending) return;
    const current = options(), labels = inlineEditLabels('', current.locale), value = input.value;
    if (current.disabled) {close(false); return;}
    if (current.required && !value.trim()) {showError(labels.required); return;}
    if (value === current.value) {close(true); return;}
    clearError();
    pending = true; input.readOnly = true; editor.setAttribute('aria-busy', 'true');
    for (const button of [save, cancel]) {button.setAttribute('aria-disabled', 'true'); button.tabIndex = -1;}
    status.textContent = labels.saving;
    try {
      await current.save(value);
      if (!connected) return;
      close(root.contains(root.ownerDocument.activeElement));
    } catch {
      if (connected) {
        if (options().disabled) close(false);
        else showError(current.errorMessage || labels.failed);
      }
    } finally {
      pending = false;
      if (connected) {
        input.readOnly = false; editor.removeAttribute('aria-busy');
        for (const button of [save, cancel]) {button.removeAttribute('aria-disabled'); button.removeAttribute('tabindex');}
        status.textContent = '';
      }
    }
  }
  const submit = () => {void commit();};
  const keydown = (event: KeyboardEvent) => {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Enter' && event.target === input) {event.preventDefault(); event.stopPropagation(); submit();}
    else if (event.key === 'Escape' && editing) {event.preventDefault(); event.stopPropagation(); abandon();}
  };
  const view = root.ownerDocument.defaultView;
  const disabledObserver = view && typeof view.MutationObserver === 'function' ? new view.MutationObserver(() => {
    if (trigger.disabled && editing && !pending) close(false);
  }) : undefined;
  disabledObserver?.observe(trigger, {attributes: true, attributeFilter: ['disabled']});
  trigger.addEventListener('click', start); save.addEventListener('click', submit); cancel.addEventListener('click', abandon);
  editor.addEventListener('keydown', keydown); input.addEventListener('input', clearError);
  return () => {
    connected = false;
    disabledObserver?.disconnect();
    trigger.removeEventListener('click', start); save.removeEventListener('click', submit); cancel.removeEventListener('click', abandon);
    editor.removeEventListener('keydown', keydown); input.removeEventListener('input', clearError);
  };
}
