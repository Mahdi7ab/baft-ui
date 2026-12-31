import type { ToastQueue } from './toast';

const notices = new WeakMap<HTMLElement, {id: number; queue: ToastQueue}>();
const previousFocus = new WeakMap<HTMLElement, HTMLElement>();

/** Each rendered copy owns its holds, even if several outlets share a queue. */
export function bindToastInteractions(element: HTMLElement, queue: ToastQueue, id: number) {
  const hover = Symbol('hover'), focus = Symbol('focus'), visibility = Symbol('visibility');
  const document = element.ownerDocument;
  const outlet = element.closest<HTMLElement>('.bf-notice-outlet') ?? element;
  notices.set(element, {id, queue});
  const enter = () => queue.pause(id, hover);
  const leave = () => queue.resume(id, hover);
  const visibilityChange = () => document.hidden ? queue.pause(id, visibility) : queue.resume(id, visibility);
  const focusIn = (event: FocusEvent) => {
    queue.pause(id, focus);
    if (event.relatedTarget instanceof HTMLElement && !outlet.contains(event.relatedTarget)) {
      previousFocus.set(outlet, event.relatedTarget);
    }
  };
  const focusOut = (event: FocusEvent) => {
    if (!(event.relatedTarget instanceof Node && element.contains(event.relatedTarget))) queue.resume(id, focus);
  };
  const unsubscribe = queue.onRemove(id, () => {
    const remaining = new Set(queue.snapshot().map(item => item.id));
    if (!element.contains(element.ownerDocument.activeElement)) return;
    const rendered = [...outlet.querySelectorAll<HTMLElement>('.bf-notice')];
    const index = rendered.indexOf(element);
    const neighbors = [...rendered.slice(index + 1), ...rendered.slice(0, index).reverse()];
    const next = neighbors.find(notice => {
      const entry = notices.get(notice);
      return entry?.queue === queue && remaining.has(entry.id);
    });
    const target = next?.querySelector<HTMLElement>('button:not(:disabled)');
    if (target) { target.focus(); return; }
    const previous = previousFocus.get(outlet);
    const previousNotice = previous?.closest<HTMLElement>('.bf-notice');
    const entry = previousNotice && notices.get(previousNotice);
    if (previous?.isConnected && !previous.matches(':disabled') && !previous.closest('[inert], [hidden]') &&
        previous.getClientRects().length && (!entry || entry.queue !== queue || remaining.has(entry.id))) previous.focus();
  });
  element.addEventListener('mouseenter', enter);
  element.addEventListener('mouseleave', leave);
  element.addEventListener('focusin', focusIn);
  element.addEventListener('focusout', focusOut);
  document.addEventListener('visibilitychange', visibilityChange);
  visibilityChange();
  // A queue change can reuse a DOM node that is already focused or hovered.
  if (element.matches(':hover')) enter();
  if (element.matches(':focus-within')) queue.pause(id, focus);
  return () => {
    unsubscribe();
    notices.delete(element);
    element.removeEventListener('mouseenter', enter);
    element.removeEventListener('mouseleave', leave);
    element.removeEventListener('focusin', focusIn);
    element.removeEventListener('focusout', focusOut);
    document.removeEventListener('visibilitychange', visibilityChange);
    leave();
    queue.resume(id, focus);
    queue.resume(id, visibility);
  };
}
