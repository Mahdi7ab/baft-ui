# مقایسهٔ تصویر و فیلد کپی

`BaftImageCompare` در React و Vue و `BaftImageCompareComponent` در Angular دو تصویر هم‌قاب را نمایش می‌دهند. برای `before` و `after` مقدارهای `src`، `alt` و `label` را بدهید. `label` نام مقایسه است. مرز را روی تصویر بکشید یا از کنترل بازهٔ دارای برچسب استفاده کنید. مقدار صفر تصویر دوم و مقدار صد تصویر اول را نشان می‌دهد. جهت حرکت با جهت نوشتار هماهنگ است.

در React از `value` و `onValueChange`، در Angular از `value` و `valueChange` و در Vue از `v-model:value` استفاده کنید. `defaultValue` مقدار آغازین حالت کنترل‌نشده است و `disabled` حرکت را غیرفعال می‌کند. خطای بارگیری هر تصویر با متن جایگزین اعلام می‌شود.

`BaftCopyField` و `BaftCopyFieldComponent` مقدار `value` را در ورودی فقط‌خواندنی با `label` نمایش می‌دهند. `copyLabel` عنوان دکمه را تغییر می‌دهد و `locale` زبان پیام را مشخص می‌کند. در صورت شکست دسترسی به کلیپ‌بورد، متن برای کپی دستی انتخاب می‌شود. اگر کاربر در این فاصله تمرکز را جابه‌جا کرده باشد، پیام راهنمای کپی دستی نمایش داده می‌شود و تمرکز جابه‌جا نمی‌شود. با تغییر مقدار، پیام کپی قبلی پاک می‌شود.

در React توکن‌ها و فایل‌های `styles/image-compare.css` و `styles/copy-field.css` را بارگذاری کنید. در Angular از `styles/angular-controls.css` و در Vue از `styles/vue.css` استفاده کنید. نمونه‌های زنده در `#/docs/components/image-compare` و `#/docs/components/copy-field` قرار دارند.
