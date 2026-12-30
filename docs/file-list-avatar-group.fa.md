# فهرست وضعیت فایل و گروه آواتار

`BaftFileList` و `BaftFileListComponent` وضعیت فایل‌های تحت مدیریت برنامه را نمایش می‌دهند. هر آیتم به `id` یکتا، `name` و `status` نیاز دارد. وضعیت می‌تواند `queued`، `uploading`، `complete` یا `error` باشد. `size` بر حسب بایت و `progress` درصدی بین ۰ تا ۱۰۰ است. با حذف `progress`، پیشرفت نامعین نمایش داده می‌شود. برای خطا می‌توانید `error` را هم بدهید.

با `removable` و `retryable` دکمه‌های عملیات را فعال کنید. در React از `onRemove` و `onRetry`، در Vue از رویدادهای `remove` و `retry` و در Angular از خروجی‌های هم‌نام استفاده کنید. هر رویداد شناسهٔ فایل را می‌فرستد. بارگذاری، لغو و تلاش دوباره را برنامهٔ میزبان انجام می‌دهد. `disabled` عملیات را غیرفعال می‌کند.

`BaftAvatarGroup` و `BaftAvatarGroupComponent` فهرست `members` با `id`، `name` و `imageUrl` اختیاری می‌گیرند. مقدار `maxVisible` پیش‌فرض ۴ و در بازهٔ ۱ تا ۱۲ است. اعضای باقی‌مانده در یک فهرست بازشونده با صفحه‌کلید قابل مشاهده‌اند. تصاویر ناموفق به حروف اول نام برمی‌گردند.

برای React، پس از `styles/tokens.css` استایل‌های `styles/file-list.css` و `styles/avatar-group.css` را وارد کنید. در Angular از `styles/angular-controls.css` و در Vue از `styles/vue.css` استفاده کنید. برای متن‌های داخلی `locale="fa"` یا `locale="en"` را تنظیم کنید و جهت صفحه را با `dir` مشخص کنید. نمونه‌های زنده و کد هر سه فریم‌ورک در مستندات کامپوننت‌ها موجودند.
