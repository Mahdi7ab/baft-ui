import {observeAnchoredPanel, type PanelPlacement} from '../anchored-panel';
import {foldSearchText} from '../search-text';

/** IDs must be unique within the menu. */
export interface BaftMenuAction {id: string; label: string; disabled?: boolean; danger?: boolean}

/** Connect a menu button to its action menu using native focus and keyboard events. */
export function connectActionMenu(trigger: HTMLButtonElement, panel: HTMLElement, placement: () => PanelPlacement,
  onAction: (id: string) => void, onChange: (open: boolean) => void) {
  const doc = trigger.ownerDocument, view = doc.defaultView;
  const native = typeof panel.showPopover === 'function';
  if (!native) panel.removeAttribute('popover');
  let open = false, stopPositioning: (() => void) | undefined, typed = '', typedAt = 0;
  const items = () => [...panel.querySelectorAll<HTMLButtonElement>('[role=menuitem]:not(:disabled)')];
  function focus(item?: HTMLButtonElement) {
    if (!item) {panel.focus({preventScroll: true}); return;}
    item.focus({preventScroll: true});
    const box = panel.getBoundingClientRect(), target = item.getBoundingClientRect();
    if (target.top < box.top) panel.scrollTop -= box.top - target.top;
    else if (target.bottom > box.bottom) panel.scrollTop += target.bottom - box.bottom;
  }
  function close(restore: boolean, notify = true) {
    if (!open) return;
    open = false; typed = ''; typedAt = 0;
    if (native && panel.matches(':popover-open')) panel.hidePopover();
    panel.hidden = true; trigger.setAttribute('aria-expanded', 'false');
    stopPositioning?.(); stopPositioning = undefined;
    if (restore && trigger.isConnected && !trigger.disabled) trigger.focus({preventScroll: true});
    if (notify) onChange(false);
  }
  function show(last = false) {
    if (open || trigger.disabled) return;
    open = true; panel.hidden = false;
    if (native) panel.showPopover();
    trigger.setAttribute('aria-expanded', 'true');
    stopPositioning = observeAnchoredPanel(trigger, panel, placement());
    const enabled = items(); focus(last ? enabled.at(-1) : enabled[0]); onChange(true);
  }
  const clickTrigger = () => {if (open) close(true); else show();};
  const triggerKey = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229 ||
      event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (open) {const enabled = items(); focus(event.key === 'ArrowUp' ? enabled.at(-1) : enabled[0]);}
      else show(event.key === 'ArrowUp');
    } else if (event.key === 'Escape' && open) {event.preventDefault(); close(true);}
  };
  const panelKey = (event: KeyboardEvent) => {
    if (!open || event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.shiftKey && ['ArrowDown', 'ArrowUp', 'Home', 'End', 'Escape'].includes(event.key)) return;
    const enabled = items(), index = enabled.indexOf(doc.activeElement as HTMLButtonElement);
    if (event.key === 'Escape') {event.preventDefault(); event.stopPropagation(); close(true); return;}
    // Let the browser move from the trigger to the next or previous tab stop.
    if (event.key === 'Tab') {close(true); return;}
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      if (!enabled.length) {focus(); return;}
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? enabled.length - 1
        : index < 0 ? (event.key === 'ArrowDown' ? 0 : enabled.length - 1)
        : (index + (event.key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length;
      focus(enabled[next]); return;
    }
    if (event.key.length === 1 && event.key !== ' ') {
      const now = Date.now(), key = foldSearchText(event.key);
      typed = now - typedAt > 600 ? key : typed + key; typedAt = now;
      const query = [...typed].every(char => char === key) ? key : typed;
      const ordered = [...enabled.slice(index + 1), ...enabled.slice(0, index + 1)];
      const match = ordered.find(item => foldSearchText(item.textContent).startsWith(query));
      if (match) {event.preventDefault(); focus(match);}
    }
  };
  const clickItem = (event: MouseEvent) => {
    const item = (event.target as Element | null)?.closest<HTMLButtonElement>('[role=menuitem]');
    if (!open || !item || !panel.contains(item) || item.disabled || item.dataset.actionId === undefined) return;
    const id = item.dataset.actionId; close(true); onAction(id);
  };
  const outside = (event: Event) => {
    const target = event.target as Node | null;
    if (open && !trigger.contains(target) && !panel.contains(target)) close(false);
  };
  const nativeToggle = () => {if (open && native && !panel.matches(':popover-open')) close(false);};
  const disabledObserver = view && typeof view.MutationObserver === 'function' ? new view.MutationObserver(() => {
    if (trigger.disabled) close(false);
  }) : undefined;
  disabledObserver?.observe(trigger, {attributes: true, attributeFilter: ['disabled']});
  trigger.addEventListener('click', clickTrigger); trigger.addEventListener('keydown', triggerKey);
  panel.addEventListener('keydown', panelKey); panel.addEventListener('click', clickItem); panel.addEventListener('toggle', nativeToggle);
  doc.addEventListener('pointerdown', outside, true); doc.addEventListener('focusin', outside, true);
  return () => {
    disabledObserver?.disconnect();
    trigger.removeEventListener('click', clickTrigger); trigger.removeEventListener('keydown', triggerKey);
    panel.removeEventListener('keydown', panelKey); panel.removeEventListener('click', clickItem); panel.removeEventListener('toggle', nativeToggle);
    doc.removeEventListener('pointerdown', outside, true); doc.removeEventListener('focusin', outside, true);
    close(false, false);
    if (!native) panel.setAttribute('popover', 'auto');
  };
}
