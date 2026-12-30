export function searchInputLabels(locale = 'fa') {
  return /^fa(?:-|$)/i.test(locale) ? {clear: 'پاک کردن جست‌وجو'} : {clear: 'Clear search'};
}

/** Escape belongs to the input only while it has text and an IME is not composing. */
export function clearSearchOnEscape(event: KeyboardEvent, value: string) {
  if (event.key !== 'Escape' || event.isComposing || event.keyCode === 229 || !value) return false;
  event.preventDefault(); event.stopPropagation();
  return true;
}
