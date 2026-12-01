import type { ToastQueue } from './toast';

/** Each rendered copy owns its holds, even if several outlets share a queue. */
export function bindToastInteractions(element: HTMLElement, queue: ToastQueue, id: number) {
  const hover = Symbol('hover'), focus = Symbol('focus');
  const enter = () => queue.pause(id, hover);
  const leave = () => queue.resume(id, hover);
  const focusIn = () => queue.pause(id, focus);
  const focusOut = (event: FocusEvent) => {
    if (!(event.relatedTarget instanceof Node && element.contains(event.relatedTarget))) queue.resume(id, focus);
  };
  element.addEventListener('mouseenter', enter);
  element.addEventListener('mouseleave', leave);
  element.addEventListener('focusin', focusIn);
  element.addEventListener('focusout', focusOut);
  // A queue change can reuse a DOM node that is already focused or hovered.
  if (element.matches(':hover')) enter();
  if (element.matches(':focus-within')) focusIn();
  return () => {
    element.removeEventListener('mouseenter', enter);
    element.removeEventListener('mouseleave', leave);
    element.removeEventListener('focusin', focusIn);
    element.removeEventListener('focusout', focusOut);
    leave();
    queue.resume(id, focus);
  };
}
