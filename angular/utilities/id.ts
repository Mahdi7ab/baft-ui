import {APP_ID, DOCUMENT, inject} from '@angular/core';

const counters = new WeakMap<Document, Map<string, number>>();

/** Unique within a document, without carrying counters across server-rendered documents. */
export function injectBaftId(prefix: string): string {
  const document = inject(DOCUMENT);
  const appId = inject(APP_ID);
  const key = `${prefix}${appId === 'ng' ? '' : `${appId}-`}`;
  let counts = counters.get(document);
  if (!counts) counters.set(document, counts = new Map());
  const index = counts.get(key) ?? 0;
  counts.set(key, index + 1);
  return `${key}${index}`;
}
