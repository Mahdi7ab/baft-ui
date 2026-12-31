import {observeAnchoredPanel, type PanelPlacement} from './anchored-panel';
export type TooltipPlacement = PanelPlacement;

/** Keep a visible tooltip in the viewport while its anchor moves or resizes. */
export function observeTooltip(anchor: HTMLElement, tooltip: HTMLElement, preferred: TooltipPlacement) {
  return observeAnchoredPanel(anchor, tooltip, preferred, {x: '--bf-tooltip-x', y: '--bf-tooltip-y'});
}

/** Dismiss hovered help without intercepting Escape for a different control. */
export function handleTooltipEscape(event: KeyboardEvent, trigger: HTMLElement | null, open: boolean, dismiss: () => void) {
  if (!open || event.key !== 'Escape' || event.isComposing || event.keyCode === 229 ||
    event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  dismiss();
  const target = event.target as Node | null;
  if (trigger && target && typeof target.nodeType === 'number' && trigger.contains(target)) {
    event.preventDefault();
    event.stopPropagation();
  }
}

/** Listen in capture so a hovered tooltip also closes when another control handles Escape. */
export function observeTooltipEscape(trigger: HTMLElement, open: () => boolean, dismiss: () => void) {
  const doc = trigger.ownerDocument;
  if (!doc?.defaultView) return () => {};
  const keydown = (event: KeyboardEvent) => handleTooltipEscape(event, trigger, open(), dismiss);
  doc.addEventListener('keydown', keydown, true);
  return () => doc.removeEventListener('keydown', keydown, true);
}
