import React from 'react';

// Keep the foreground and background together: neither role is a standalone color recipe.
const pairs = [
  ['اقدام اصلی', 'برای دکمهٔ اقدام اصلی صفحه', 'on-primary', 'primary'],
  ['اطلاع', 'برای خبری که نیاز به اقدام ندارد', 'info', 'info-surface'],
  ['موفقیت', 'برای تأیید انجام یک کار', 'success', 'success-surface'],
  ['هشدار', 'برای وضعیتی که نیاز به توجه دارد', 'warning', 'warning-surface'],
  ['خطا', 'برای مشکلی که کاربر باید برطرف کند', 'danger', 'danger-surface'],
] as const;

export function SemanticColors() {
  return <section aria-labelledby="quickstart-colors">
    <h2 id="quickstart-colors">رنگ را بر اساس نقش انتخاب کنید</h2>
    <p>در هر نمونه، توکن اول برای متن و دومی برای پس‌زمینه است. از «تنظیمات ظاهر» تم یا پالت را تغییر دهید تا همین نمونه‌ها را با ظاهر پروژهٔ خود ببینید.</p>
    <dl className="ref-token-pairs">{pairs.map(([label, use, ink, surface]) => (
      <div key={ink}>
        <dt><span style={{color: `var(--ui-${ink})`, backgroundColor: `var(--ui-${surface})`}}>{label}</span></dt>
        <dd>{use}<small dir="ltr"><code>--ui-{ink}</code> / <code>--ui-{surface}</code></small></dd>
      </div>
    ))}</dl>
  </section>;
}
