export interface BaftSegmentOption { value: string; label: string; disabled?: boolean }

/** Ignore duplicate values so each native radio has one unambiguous identity. */
export function segmentOptions(options: readonly BaftSegmentOption[]) {
  const seen = new Set<string>();
  return options.filter(option => {
    if (seen.has(option.value)) return false;
    seen.add(option.value);
    return true;
  });
}

/** Match radio navigation across browsers, including the visual order in RTL. */
export function navigateSegments(event: Pick<KeyboardEvent, 'key' | 'target' | 'preventDefault' | 'altKey' | 'ctrlKey' | 'metaKey' | 'shiftKey'>,
  group: HTMLFieldSetElement) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const radios = [...group.querySelectorAll<HTMLInputElement>('input[type=radio]')].filter(radio => !radio.matches(':disabled'));
  const index = radios.indexOf(event.target as HTMLInputElement);
  if (index < 0 || !radios.length) return;
  const rtl = group.ownerDocument.defaultView?.getComputedStyle(group).direction === 'rtl';
  let next: number;
  switch (event.key) {
    case 'ArrowRight': next = index + (rtl ? -1 : 1); break;
    case 'ArrowLeft': next = index + (rtl ? 1 : -1); break;
    case 'ArrowDown': next = index + 1; break;
    case 'ArrowUp': next = index - 1; break;
    case 'Home': next = 0; break;
    case 'End': next = radios.length - 1; break;
    default: return;
  }
  event.preventDefault();
  const radio = radios[(next + radios.length) % radios.length];
  radio.focus(); radio.click();
}
