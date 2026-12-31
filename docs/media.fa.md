# گالری تصویر و نمای بدون محتوا

`BaftImageGallery` در React و Vue و `BaftImageGalleryComponent` در Angular تصویرها را با `id` یکتا، `src`، `alt` و `caption` اختیاری دریافت می‌کند. دکمه‌های قبلی و بعدی و بندانگشتی‌ها تصویر کنونی را تغییر می‌دهند. با `zoomable=false` پیش‌نمایش بزرگ غیرفعال می‌شود. خطای بارگیری هر تصویر با متن جایگزین نمایش داده می‌شود.

در React از `index` و `onIndexChange`، در Angular از `index` و `indexChange` و در Vue از `v-model:index` برای کنترل اندیس استفاده کنید. `defaultIndex` اندیس آغازین حالت کنترل‌نشده را تعیین می‌کند. کلیدهای جهت‌دار روی بندانگشتی‌ها با جهت نوشتار هماهنگ‌اند. Escape پیش‌نمایش را می‌بندد و تمرکز را به دکمهٔ بازکننده برمی‌گرداند.

`BaftEmptyState` و `BaftEmptyStateComponent` برای توضیح نبود محتوا هستند. با `title`، `description` و `headingLevel` عنوان را با ساختار صفحه هماهنگ کنید. `primary` و `secondary` هرکدام `label` و `href` اختیاری دارند. در صورت وجود نشانی، پیوند و در غیر این صورت دکمه نمایش داده می‌شود. رویداد دکمه‌ها در React با `onPrimaryAction` و `onSecondaryAction`، در Angular با `primaryAction` و `secondaryAction` و در Vue با `primary-action` و `secondary-action` دریافت می‌شود.

در React توکن‌ها و `styles/media.css` را بارگذاری کنید. در Angular از `styles/angular-controls.css` و در Vue از `styles/vue.css` به‌همراه توکن‌ها استفاده کنید. نمونه‌های زنده در مسیرهای `#/docs/components/image-gallery` و `#/docs/components/empty-state` هستند. تصویرهای نمونه در `examples/public/assets/gallery-art/` قرار دارند.
