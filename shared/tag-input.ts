export type TagIssue = 'duplicate' | 'limit' | null;

export function addTags(current: readonly string[], draft: string, maxTags = 20) {
  const limit = Number.isFinite(maxTags) ? Math.max(0, Math.floor(maxTags)) : 20;
  const tags = [...current], rejected: string[] = [];
  let issue: TagIssue = null;
  const key = (value: string) => value.normalize('NFC').toLowerCase();
  for (const raw of draft.split(/[,،\n]+/)) {
    const tag = raw.trim().normalize('NFC');
    if (!tag) continue;
    if (tags.some(existing => key(existing) === key(tag))) { issue = 'duplicate'; rejected.push(tag); }
    else if (tags.length >= limit) { issue = 'limit'; rejected.push(tag); }
    else tags.push(tag);
  }
  return {tags, remainder: rejected.join(', '), issue};
}

export function tagLabels(locale = 'fa', commitOnBlur = true) {
  return /^fa(?:-|$)/i.test(locale)
    ? {add: 'افزودن', remove: 'حذف', hint: commitOnBlur ? 'برای افزودن برچسب Enter را بزنید یا از فیلد خارج شوید.' : 'برای افزودن برچسب Enter را بزنید.', duplicate: 'این برچسب قبلاً اضافه شده است.', limit: 'تعداد برچسب‌ها به سقف مجاز رسیده است.'}
    : {add: 'Add', remove: 'Remove', hint: commitOnBlur ? 'Press Enter or leave the field to add a tag.' : 'Press Enter to add a tag.', duplicate: 'This tag has already been added.', limit: 'The tag limit has been reached.'};
}

/** Move to the adjacent remove button after a focused tag is removed. */
export function focusAfterTagRemoval(button: HTMLButtonElement | null, index: number) {
  const root = button?.closest<HTMLElement>('.bf-tag-input'), doc = button?.ownerDocument;
  if (!button || !root || !doc || doc.activeElement !== button) return;
  const count = root.querySelectorAll('[data-tag-remove]').length;
  doc.defaultView?.requestAnimationFrame(() => {
    if (!root.isConnected || (doc.activeElement !== button && doc.activeElement !== doc.body)) return;
    const remaining = [...root.querySelectorAll<HTMLButtonElement>('[data-tag-remove]')];
    if (remaining.length >= count) return;
    const next = remaining[Math.min(index, remaining.length - 1)] ?? root.querySelector<HTMLInputElement>('input');
    if (next && !next.disabled) next.focus({preventScroll: true});
  });
}

export function leavesTagInput(event: {currentTarget: EventTarget | null; relatedTarget: EventTarget | null}) {
  const root = event.currentTarget as HTMLElement | null, next = event.relatedTarget as Node | null;
  return !root || !next || typeof next.nodeType !== 'number' || !root.contains(next);
}

/** Defer a pointer-driven departure until click so new tags cannot move the click target mid-gesture. */
export function observeTagInputDeparture(root: HTMLElement, leave: (beforeClick?: boolean) => void) {
  const doc = root.ownerDocument, view = doc.defaultView;
  if (!view) return () => {};
  let pointer = false, pending = false, timer: number | undefined;
  const finish = (beforeClick = false) => {
    pointer = false;
    if (timer !== undefined) view.clearTimeout(timer);
    timer = undefined;
    if (!pending) return;
    pending = false;
    if (root.isConnected && !root.contains(doc.activeElement)) leave(beforeClick);
  };
  const down = () => {if (timer !== undefined) view.clearTimeout(timer); timer = undefined; pointer = true;};
  // Touch browsers can move focus after pointerup, during the compatibility mouse events.
  const up = () => {if (timer !== undefined) view.clearTimeout(timer); timer = view.setTimeout(() => finish(), 0);};
  const keyboard = () => {finish();};
  const click = () => finish(true);
  // Touch browsers and requestSubmit() can submit while the input still has focus.
  const submit = (event: Event) => {
    if (event.target !== root.closest('form')) return;
    finish(true);
    if (root.contains(doc.activeElement)) leave(true);
  };
  const out = (event: FocusEvent) => {
    if (!leavesTagInput(event)) return;
    if (pointer) pending = true;
    else leave();
  };
  root.addEventListener('focusout', out);
  doc.addEventListener('pointerdown', down, true); doc.addEventListener('pointerup', up, true);
  doc.addEventListener('mousedown', down, true); doc.addEventListener('mouseup', up, true);
  doc.addEventListener('pointercancel', up, true); doc.addEventListener('click', click, true);
  doc.addEventListener('submit', submit, true);
  doc.addEventListener('keydown', keyboard, true); view.addEventListener('blur', up);
  return () => {
    if (timer !== undefined) view.clearTimeout(timer);
    root.removeEventListener('focusout', out);
    doc.removeEventListener('pointerdown', down, true); doc.removeEventListener('pointerup', up, true);
    doc.removeEventListener('mousedown', down, true); doc.removeEventListener('mouseup', up, true);
    doc.removeEventListener('pointercancel', up, true); doc.removeEventListener('click', click, true);
    doc.removeEventListener('submit', submit, true);
    doc.removeEventListener('keydown', keyboard, true); view.removeEventListener('blur', up);
  };
}
