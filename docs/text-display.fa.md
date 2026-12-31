# زمان نسبی و متن بازشونده

`BaftRelativeTime` زمان رویداد را به شکل نسبی نمایش می‌دهد و تاریخ دقیق را در اختیار فناوری کمکی می‌گذارد. در React و Vue این نام مستقیماً صادر می‌شود. در Angular از `BaftRelativeTimeComponent` و عنصر `baft-relative-time` استفاده کنید.

ورودی `value` می‌تواند `Date`، زمان یونیکس برحسب میلی‌ثانیه یا رشتهٔ ISO با منطقهٔ زمانی صریح باشد. `now` زمان مرجع برحسب میلی‌ثانیه است. زمان مرجع را برای رندر سمت سرور و مرورگر یکسان نگه دارید و برای نمایش زنده در برنامه به‌روز کنید. کامپوننت زمان‌سنج داخلی ندارد. مقدار نامعتبر با پیام «زمان در دسترس نیست» نمایش داده می‌شود. `locale` و `timeZone` به‌ترتیب پیش‌فرض `fa` و `UTC` دارند. منطقهٔ زمانی نامعتبر به UTC برمی‌گردد. با `showAbsolute` تاریخ دقیق را نیز روی صفحه نشان دهید.

`BaftExpandableText` متن سادهٔ `text` را پس از `maxWords` واژه کوتاه می‌کند. مقدار پیش‌فرض ۳۵ است. دکمه فقط برای متن طولانی ظاهر می‌شود. عنوان‌های `moreLabel` و `lessLabel` قابل تنظیم‌اند. در React از `expanded` و `onExpandedChange` برای کنترل وضعیت استفاده کنید. در Angular ورودی `expanded` و خروجی `expandedChange` و در Vue از `v-model:expanded` استفاده کنید. `defaultExpanded` وضعیت آغازین در حالت کنترل‌نشده را مشخص می‌کند.

در React توکن‌ها، `styles/text-display.css` و `styles/accessibility.css` را بارگذاری کنید. در Angular از `styles/angular-controls.css` و در Vue از `styles/vue.css` به‌همراه توکن‌ها استفاده کنید. نمونه‌های زنده در مسیرهای `#/docs/components/relative-time` و `#/docs/components/expandable-text` هستند.
