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

export function tagLabels(locale = 'fa') {
  return /^fa(?:-|$)/i.test(locale)
    ? {add: 'افزودن', remove: 'حذف', hint: 'برای افزودن برچسب Enter را بزنید.', duplicate: 'این برچسب قبلاً اضافه شده است.', limit: 'تعداد برچسب‌ها به سقف مجاز رسیده است.'}
    : {add: 'Add', remove: 'Remove', hint: 'Press Enter to add a tag.', duplicate: 'This tag has already been added.', limit: 'The tag limit has been reached.'};
}
