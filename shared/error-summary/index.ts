export interface BaftErrorSummaryItem {
  message: string;
  /** Exact id of the focusable field in the same document or shadow root. */
  fieldId?: string;
}

export const defaultErrorSummaryHeading = 'لطفاً خطاهای فرم را برطرف کنید';

export function errorSummaryAnnouncement(heading: string, errors: readonly BaftErrorSummaryItem[]): string {
  return errors.length ? [heading, ...errors.map(error => error.message)].join('\n') : '';
}

export function focusErrorField(trigger: HTMLElement, fieldId: string | undefined): void {
  if (!fieldId?.trim() || !trigger.isConnected) return;

  // Use the id literally, not as a selector, and stay in the trigger's DOM tree.
  const root = trigger.getRootNode() as Document | ShadowRoot;
  const field = root.getElementById(fieldId);
  if (typeof field?.focus !== 'function' || field.matches(':disabled') || field.closest('[hidden], [inert], [aria-hidden="true"]')) return;
  field.focus();
}
