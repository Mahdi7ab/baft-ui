import {observeAnchoredPanel, type PanelPlacement} from '../anchored-panel';
import {controlLocale} from '../control-locale';

export type BaftPopoverPlacement = PanelPlacement;
export const popoverCloseLabel = (locale = 'fa') => controlLocale(locale).fa ? 'بستن' : 'Close';

/** Connect a nonmodal dialog to its trigger, using the browser's top layer when available. */
export function connectPopover(trigger: HTMLButtonElement, panel: HTMLElement,
  placement: () => PanelPlacement, onChange: (open: boolean) => void) {
  const doc = trigger.ownerDocument;
  let open = false, stopPositioning: (() => void) | undefined;
  const native = typeof panel.showPopover === 'function';
  if (!native) panel.removeAttribute('popover');
  function close(restoreFocus: boolean, notify = true) {
    if (!open) return;
    open = false;
    if (native && panel.matches(':popover-open')) panel.hidePopover();
    panel.hidden = true; trigger.setAttribute('aria-expanded', 'false');
    stopPositioning?.(); stopPositioning = undefined;
    if (restoreFocus && trigger.isConnected) trigger.focus({preventScroll: true});
    if (notify) onChange(false);
  }
  function show() {
    if (open || trigger.disabled) return;
    open = true; panel.hidden = false;
    if (native) panel.showPopover();
    trigger.setAttribute('aria-expanded', 'true');
    stopPositioning = observeAnchoredPanel(trigger, panel, placement());
    panel.focus({preventScroll: true}); onChange(true);
  }
  const toggle = () => {if (open) close(true); else show();};
  const outside = (event: Event) => {
    const target = event.target as Node | null;
    if (open && !trigger.contains(target) && !panel.contains(target)) close(false);
  };
  const keydown = (event: KeyboardEvent) => {
    if (open && event.key === 'Escape' && (trigger.contains(event.target as Node) || panel.contains(event.target as Node))) {
      event.preventDefault(); event.stopPropagation(); close(true);
    }
  };
  const nativeToggle = () => {
    if (open && native && !panel.matches(':popover-open')) close(false);
  };
  const closeButton = () => close(true);
  const dismiss = panel.querySelector<HTMLButtonElement>('.bf-popover__close')!;
  trigger.addEventListener('click', toggle); dismiss.addEventListener('click', closeButton);
  doc.addEventListener('pointerdown', outside, true); doc.addEventListener('focusin', outside, true);
  trigger.addEventListener('keydown', keydown); panel.addEventListener('keydown', keydown); panel.addEventListener('toggle', nativeToggle);
  return () => {
    trigger.removeEventListener('click', toggle); dismiss.removeEventListener('click', closeButton);
    doc.removeEventListener('pointerdown', outside, true); doc.removeEventListener('focusin', outside, true);
    trigger.removeEventListener('keydown', keydown); panel.removeEventListener('keydown', keydown); panel.removeEventListener('toggle', nativeToggle);
    close(false, false);
    if (!native) panel.setAttribute('popover', 'auto');
  };
}
