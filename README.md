# Baft UI · بافت

An RTL-first design system for **React, Angular, and Vue 3**, extracted from Colony’s dashboard UI. **Baft** means *weave* in Persian: the three source adapters share design tokens and behavior, with framework-native APIs.

[دموی عمومی بافت](https://mahdi7ab.github.io/baft-ui/) · [راهنمای سیستم طراحی](docs/design-system.fa.md) · [نقشهٔ سایت](docs/site-map.fa.md) · [چک‌لیست دسترس‌پذیری](docs/accessibility-checklist.fa.md) · [نقشهٔ راه](docs/roadmap.fa.md)

نشانی بدون هش صفحهٔ خانه را باز می‌کند. از آنجا می‌توانید به دمو (`#/demo`)، «شروع کار» (`#/get-started`) یا مستندات (`#/docs`) بروید. «شروع کار» اجرای دمو از روی سورس و انتخاب ورودی React، Angular یا Vue را توضیح می‌دهد. در مستندات می‌توانید دسته‌ها را مرور کنید، کامپوننت‌ها را به فارسی یا انگلیسی جست‌وجو کنید و پیش‌نمایش زنده و کد قابل‌کپی آن‌ها را ببینید. شش پیوند قبلی (`#/overview`، `#/orders`، `#/dispatch`، `#/settings`، `#/editor` و `#/gallery`) همچنان کار می‌کنند؛ `#/overview` همان نمای کلی دمو را باز می‌کند. پوسته و منوی برنامه از `BaftAppShell` استفاده می‌کنند. روی موبایل، منوی دمو یا مستندات با دکمهٔ همان بخش باز می‌شود؛ Escape آن را می‌بندد. اولین پیوند صفحه‌کلید اجازه می‌دهد مستقیم به محتوای صفحه بروید.

زبان پیش‌فرض برنامهٔ مرجع انگلیسی است و با رفتن به صفحه‌ای دیگر عوض نمی‌شود. از **Settings → Language** می‌توانید فارسی را انتخاب کنید؛ انتخاب در همان مرورگر ذخیره می‌شود. برای پیوند مستقیم، `?lang=fa` یا `?lang=en` را پیش از هش قرار دهید. پیش‌نمایش‌های گالری و مستندات کامپوننت‌ها، و نمونه‌کدهای قابل‌کپی React، Angular و Vue، با زبان انتخاب‌شده تغییر می‌کنند. راهنمای کاربرد، نکات دسترس‌پذیری و توضیح ردیف‌های API در هر ۱۴۲ صفحهٔ کامپوننت هم دو‌زبانه‌اند. زبان متن‌های سفارشی برنامه، داده‌ها و پنجره‌های بومی مرورگر مستقل است.

از سربرگ هر صفحه، «تنظیمات ظاهر» را بزنید تا پنجرهٔ تنظیمات بدون خروج از صفحه باز شود. در آن می‌توانید پالت رنگی، حالت روشن/تیره یا مطابق سیستم، جهت چیدمان، فونت فارسی، اندازهٔ متن و تراکم محتوا را تغییر دهید. تغییرات همان لحظه در همهٔ صفحات اعمال می‌شوند و در همان مرورگر می‌مانند. برای ظاهر الهام‌گرفته از Google Drive، پالت «دِرایو» را در کنار حالت روشن انتخاب کنید؛ این پالت در حالت تیره هم کار می‌کند. «بازنشانی پیش‌فرض‌ها» فقط تنظیمات ظاهر را برمی‌گرداند. برای بستن پنجره «تمام» یا Escape را بزنید.

کنترل سه‌حالتهٔ هدر (روشن، تیره یا مطابق سیستم) با «تنظیمات ظاهر» همگام است و انتخاب را در مرورگر نگه می‌دارد. برای استفادهٔ مستقل، `BaftThemeToggle` در React و Vue و `BaftThemeToggleComponent` در Angular را ببینید: `#/docs/components/theme-toggle`. همراه توکن‌ها، `styles/theme-toggle.css` را بارگذاری کنید؛ `styles/shell.css` آن را از قبل وارد می‌کند.

## دموهای تعاملی

| دمو | مسیر | چه چیزی را می‌توانید امتحان کنید؟ |
| --- | --- | --- |
| میز عملیات سفارش | [`#/demo`](https://mahdi7ab.github.io/baft-ui/#/demo) | ثبت سفارش، فرایند ارسال و حالت‌های بارگذاری، خطا و بازنشانی |
| فضای کار Drive | [`#/drive`](https://mahdi7ab.github.io/baft-ui/?lang=en#/drive) | ۹ نمای فایل شامل My Drive، Computers، Shared، Recent، Starred، Spam، Trash و Storage در کنار Home؛ جابه‌جایی بین نمای فهرست و شبکه، مرور پوشه‌ها و بازیابی از زباله‌دان |
| BaftAdmin | [`#/baft-admin`](https://mahdi7ab.github.io/baft-ui/?lang=fa#/baft-admin) | نمونهٔ Angular-first پنل مالی: ثبت مشتری و استعلام نمایشی، ثبت حواله، پیگیری و رسید نمونه، مغایرت‌گیری، گزارش و میز اعتبارسنجی ایران |

Drive با فایل‌های ساختگی کار می‌کند و به حساب Google وصل نمی‌شود. BaftAdmin هم فقط شبیه‌ساز است: مبلغ ریالی را دقیق نگه می‌دارد ولی انتقال وجه یا احراز هویت واقعی انجام نمی‌دهد. برای امتحان آن، از [مشتریان](https://mahdi7ab.github.io/baft-ui/?lang=fa#/baft-admin/customers) شروع کنید و سپس به «ثبت حواله» و «تراکنش‌ها» بروید. در جزئیات [تراکنش‌ها](https://mahdi7ab.github.io/baft-ui/?lang=fa#/baft-admin/transactions) می‌توانید **فقط شناسهٔ پیگیری ساختگی** را کپی کنید یا رسید آزمایشی را با مقصد پوشانده‌شده چاپ کنید. اگر مرورگر اجازهٔ کپی ندهد، شناسه برای کپی دستی نمایش داده می‌شود. [راهنمای اجرا، مرزهای داده و جایگزینی سرویس نمونه](docs/baft-admin.fa.md).

برای اجرای همین مسیرها از سورس، `npm ci` و `npm run dev` را با Node 24 اجرا کنید و مسیر هش را به نشانی Vite اضافه کنید. برای اجرای مستقل BaftAdmin بدون پوستهٔ سایت، `npm run dev:baft-admin` را بزنید؛ `npm run build:baft-admin` خروجی مستقل را در `dist/baft-admin/` می‌سازد. روی Pages فقط دموی یکپارچهٔ `dist/demo/` منتشر می‌شود.

## Baft UI for coding agents · بافت برای عامل‌های کدنویسی

Use the `$baft-ui` skill to build or refactor React, Angular, and Vue 3 interfaces, or extend Baft itself. No MCP server is required. [English installation guide and example prompts](docs/agent-skill.en.md).

با Skill به نام `$baft-ui` می‌توانید از عامل بخواهید یک صفحهٔ React، Angular یا Vue 3 را با بافت بسازد، رابط موجود را مرحله‌ای ریفکتور کند یا خود کامپوننت‌های بافت را توسعه دهد. MCP لازم نیست. [نصب Skill، اتصال سورس و پرامپت‌های نمونه](docs/agent-skill.fa.md).

## گالری: ۱۴۲ کامپوننت مستقل

[![تصویر گالری کامل بافت با ۱۴۲ کامپوننت](docs/components.png)](docs/components.png)

در گالری (`#/gallery`) می‌توانید [کاتالوگ کامپوننت‌ها](examples/component-catalog.ts) را به فارسی یا انگلیسی جست‌وجو کنید، دسته را فیلتر کنید و بین نمای فهرست و شبکه جابه‌جا شوید. هر ورودی پیوند مستندات و پیش‌نمایش تعاملی React دارد. نام‌های مستعار (مثل `DataGrid` و `BaftDataGrid`)، سرویس‌ها، توابع و معادل‌های Angular و Vue جداگانه شمرده نمی‌شوند. نمونهٔ کامل ویرایشگر متن در `#/editor` در دسترس است.

برای بازسازی پوستر، دمو را با `npm run dev` اجرا کنید و در ترمینال دیگری دستور زیر را با نشانی چاپ‌شدهٔ Vite بزنید:

```sh
node scripts/gallery-image.mjs http://localhost:5173
```

اسکریپت گالری را در حالت پوستر (`?poster=1&lang=fa#/gallery`) باز می‌کند و پس از تطبیق عنوان و نمونه‌ها با کاتالوگ، `docs/components.png` را جایگزین می‌کند. در صورت نیاز مسیر Chromium را با `CHROME_BIN` مشخص کنید. اگر تعداد کاتالوگ عوض شد، عدد عنوان گالری و متن جایگزین تصویر در همین README را هم به‌روز کنید.

## Run the reference app
With Node 24 and npm:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Switch between light/dark, change text direction, or preview loading, empty and recoverable error states. The dashboard uses fictional order data and makes no API requests. Run `npm run build` in a separate terminal to produce the static site in `dist/demo`.

در میز عملیات سفارش (`#/demo`)، از «سناریوی دمو» نتیجهٔ اجرا را انتخاب کنید و «اجرای سناریو» را بزنید. هر اجرا ابتدا بارگذاری را نشان می‌دهد؛ حالت خالی یا خطا داده‌های ثبت‌شده را پاک نمی‌کند. «تلاش مجدد» سفارش‌های همین جلسه را برمی‌گرداند. «بازنشانی دمو» سفارش‌ها، ارسال‌ها، فیلترهای سفارش و یادداشت را به حالت اولیه برمی‌گرداند، بدون تغییر تنظیمات ظاهر.

برای تغییر فریم‌ورک در مستندات، از فهرست کنار **Settings** در هدر استفاده کنید. پیش‌فرض Angular است. زبانه‌های پیش‌نمایش و کد فقط نمونهٔ فریم‌ورک انتخاب‌شده را نشان می‌دهند و انتخاب در همان مرورگر ذخیره می‌شود. راهنمای API نیز در صورت وجود برای فریم‌ورک انتخاب‌شده نمایش داده می‌شود. این انتخاب فریم‌ورک پیاده‌سازی گالری یا گردش‌کارهای صفحهٔ `#/demo` را تغییر نمی‌دهد. در هر سه آداپتور، فرم و ویزارد CRUD با `crudFormMessagesFa` و ورودی `messages` پیام‌های فارسی می‌گیرند؛ بدون این گزینه، پیام‌های پیش‌فرض انگلیسی‌اند.

### تقویم و کنترل‌های دوزبانه

- **Angular:** در [تاریخ](https://mahdi7ab.github.io/baft-ui/?lang=fa#/docs/components/date-picker)، [ساعت](https://mahdi7ab.github.io/baft-ui/?lang=fa#/docs/components/time-picker)، [تاریخ و ساعت](https://mahdi7ab.github.io/baft-ui/?lang=fa#/docs/components/date-time-picker) و [بازهٔ تاریخ](https://mahdi7ab.github.io/baft-ui/?lang=fa#/docs/components/date-range-picker) حالت `responsive` تا عرض ۶۰۰ پیکسل CSS پنجرهٔ مودال و در عرض بیشتر پنل کنار فیلد باز می‌کند. با `presentation` یکی از حالت‌های ثابت `dropdown`، `modal` یا `inline` را انتخاب کنید.
- کنترل‌های [بازهٔ ساعت](https://mahdi7ab.github.io/baft-ui/?lang=fa#/docs/components/time-range-picker) و [بازهٔ تاریخ و ساعت](https://mahdi7ab.github.io/baft-ui/?lang=fa#/docs/components/date-time-range-picker) هر دو سر بازه را با `from` و `to` برمی‌گردانند. ساعت‌ها در قالب `HH:mm` و تاریخ‌وساعت‌ها در قالب `YYYY-MM-DDTHH:mm` و بدون منطقهٔ زمانی هستند. پایان باید برابر یا پس از آغاز باشد. برای بازهٔ عبوری از نیمه‌شب از بازهٔ تاریخ و ساعت استفاده کنید.
- در React و Vue، ورودی `showCalendar` برای انتخاب‌گرهای تاریخ، تاریخ و ساعت و بازه‌های دارای تاریخ، تقویم بازشوندهٔ داخل صفحه را فعال می‌کند. فهرست‌های بومی همچنان حالت پیش‌فرض‌اند. در Angular تقویم برای تاریخ و تاریخ‌وساعت پیش‌فرض است و برای بازهٔ تاریخ با `showCalendar` فعال می‌شود.
- در نمونهٔ بازه، `showCalendar` دو تقویم برای آغاز و پایان فعال می‌کند. بدون این ورودی، فرم‌های قبلی همان فهرست‌های سال، ماه و روز را دارند. هر دو تقویم به یک `FormControl<BaftDateRange | null>` وصل‌اند. فقط پس از تکمیل هر دو تاریخ، بازهٔ جدید ثبت می‌شود. مدل تاریخ‌ها میلادی (`YYYY-MM-DD`) است؛ تقویم نمایشی و زبان آن را تغییر نمی‌دهند. [قرارداد و نمونهٔ Angular](docs/angular-date-range.md)
- **هر سه آداپتور:** با `locale="en"` متن داخلی انتخاب‌گرها، [جست‌وجو](https://mahdi7ab.github.io/baft-ui/?lang=en#/docs/components/lookup)، انتخاب چندتایی، [بارگذاری فایل](https://mahdi7ab.github.io/baft-ui/?lang=en#/docs/components/file-upload)، حذف برچسب، قیمت پلکانی و جدول ممیزی انگلیسی می‌شود. پیش‌فرض این کنترل‌ها فارسی است.
- در [گرید داده](https://mahdi7ab.github.io/baft-ui/?lang=en#/docs/components/data-grid) زبان داخلی ابزارها، وضعیت انتخاب، صفحه‌بندی و نام‌های دسترس‌پذیر را در Angular و Vue با `locale="en"` و در React با `language="en"` انتخاب کنید. عنوان ستون، داده و پیام سفارشی را خود برنامه تأمین می‌کند. در Angular، `variant="list"` حالت فهرستی با انتخاب ردیف و عملیات مجزا را فعال می‌کند.

### الگوی کامل ثبت سفارش

[گردش‌کار ثبت سفارش](docs/order-workflow.fa.md) یک نمونهٔ مستقل و بدون اتصال به سرویس واقعی برای React، Angular و Vue است. بعد از رد سفارش به‌دلیل موجودی ناکافی، پیش‌نویس حفظ می‌شود و کاربر تعداد را اصلاح می‌کند. ارسال سفارش اصلاح‌شده شناسهٔ تازه دارد؛ تلاش دوباره بعد از خطای موقت همان شناسه و داده‌ها را حفظ می‌کند. با صفحه‌کلید می‌توانید از اعتبارسنجی فرم خالی تا مشاهدهٔ رسید پیش بروید، فرم را بازنشانی کنید و بدون بارگذاری دوبارهٔ صفحه سفارش دیگری ثبت کنید. آزمون Firefox و WebKit برای هر سه آداپتور، رسید دوم را با شمارهٔ تازه و اطلاعات سفارش دوم بررسی می‌کند.

راهنما دستور اجرای `/workflows/react/`، `/workflows/angular/` و `/workflows/vue/` را توضیح می‌دهد. این مسیرها بخشی از دموی عمومی GitHub Pages نیستند.

## استفاده در پروژهٔ میزبان

بافت از سورس مصرف می‌شود و بستهٔ npm جداگانه ندارد. سورس پین‌شده را در مسیری در دسترس ابزار ساخت میزبان قرار دهید و ساختار پوشه‌هایی مانند `shared/`، `grid/` و `styles/fonts/` را حفظ کنید.

| آداپتور | ورودی عمومی | استایل‌های پایه، به‌ترتیب ورود | شروع سریع |
| --- | --- | --- | --- |
| React | `react/index.tsx` | `styles/tokens.css`، سپس `styles/react.css` | `#/get-started/react` · [فرم نمونه](examples/first-order-form.tsx) |
| Angular | `angular/index.ts` | `styles/tokens.css`، سپس `styles/angular-controls.css` | `#/get-started/angular` · [نمونهٔ مستقل](examples/angular-order-alerts.component.ts) |
| Vue 3 | `vue/index.ts` | `styles/vue.css` (شامل توکن‌ها و استایل‌های مشترک) | `#/get-started/vue` · [نمونهٔ Vue](examples/vue-order-search.vue) |

در React و Angular برای خانواده‌های مربوط، `styles/components.css` یا `styles/colony.css` را هم اضافه کنید. API آداپتورها از الگوی بومی هر فریم‌ورک پیروی می‌کند؛ نام ورودی‌ها و رویدادها لزوماً یکی نیست.

### نسخه‌بندی و مهاجرت سورس

بافت را با SHA کامل پین کنید، نه با شاخهٔ متحرک یا نسخهٔ دموی Pages. [سیاست نسخه و چک‌لیست انتشار](docs/source-release-policy.fa.md) و [یادداشت نامزد آزمایشی، مهاجرت و بازگشت](docs/source-release-candidate.fa.md) قرارداد سورس را توضیح می‌دهند.

### سازگاری آداپتورها و نسخهٔ دموی مرجع

| آداپتور سورس | نسخه‌های آزموده‌شده در این مخزن |
|---|---|
| Vue | همهٔ شاخه‌های پایدار ۳٫۰ تا ۳٫۵ (آغاز و یک نسخهٔ اصلاحی از هر شاخه). نسخهٔ آزمایشی `Vue 3.6.0-rc.17` هم آزموده شده است. |
| React | React و React DOM `19.3.1` در تست‌های مخزن؛ برای نسخه‌های دیگر هنوز ماتریس جداگانه نداریم. |
| Angular | Angular `21.2.13` در ساخت و تست‌های مخزن؛ برای نسخه‌های دیگر هنوز ماتریس جداگانه نداریم. |

این جدول مربوط به مصرف **سورس آداپتورها** است؛ برای اجرا و ساخت **خود دموی مرجع** از Node 24 و `npm ci` استفاده کنید تا نسخه‌های lockfile نصب شوند. نسخه‌های قدیمیِ آزموده‌شده لزوماً به‌روزرسانی امنیتی دریافت نمی‌کنند؛ برای پروژهٔ جدید یک نسخهٔ پایدار و نگه‌داری‌شده انتخاب کنید. Vue 2 و `@vue/compat` پشتیبانی نمی‌شوند.

برای بررسی مصرف مستقل روی Node 24، پس از `npm ci` دستور `npm run test:hosts` را اجرا کنید. این دستور سه پروژهٔ موقت، بدون سورس `examples/`، می‌سازد و فرم CRUD و پنجرهٔ تأیید را از ورودی عمومی هر آداپتور با استایل‌های آن بسته‌بندی می‌کند: React و React DOM `19.3.1` و Vue `3.5.46` با `tsc`، و Angular `21.2.13` با `ngc` و بررسی سخت‌گیرانهٔ قالب‌ها. هر سه خروجی با Vite ساخته می‌شوند. اگر Chrome در دسترس باشد، در هر سه خروجی تولیدی ثبت نامعتبر و معتبر فرم، توضیح دسترس‌پذیر پنجرهٔ تأیید، و برگشت فوکوس پس از لغو یا تأیید با صفحه‌کلید آزموده می‌شوند. برای اجباری‌کردن این مرحله، `BAFT_REQUIRE_BROWSER=1` را فعال کنید و `CHROME_BIN` را روی مسیر مطلق Chrome بگذارید. این آزمون فقط نسخه‌های پین‌شده در lockfile را پوشش می‌دهد؛ برای پوشش نسخه‌های دیگر Vue، `npm run test:vue-compat` را جداگانه اجرا کنید.

کامپوننت‌های بافت به کتابخانهٔ رابط کاربری دیگری نیاز ندارند. آداپتور Angular بدون `@angular/material` و `@angular/cdk` ساخته می‌شود؛ React، Angular و Vue فریم‌ورک میزبان‌اند. انتخابگرهای تاریخ و ساعت هم از کنترل‌های بومی و منطق مشترک بافت استفاده می‌کنند. [سازگاری اختیاری با Angular Material](docs/material-components.md#optional-angular-material-integration).

### Exact amounts in Angular · مبلغ دقیق در Angular

برای ثبت مبلغ بدون گردکردن، از `ExactAmountDirective` در Reactive Forms استفاده کنید. مدل، رشتهٔ صحیح در کوچک‌ترین واحد (`minorUnits`) را همراه با `unit` و `scale` صریح نگه می‌دارد. این دایرکتیو اختیاری است و قرارداد قبلی `PriceInputDirective` را تغییر نمی‌دهد. [راهنمای مصرف و اعتبارسنجی](docs/angular-exact-amount.md) · [شواهد FIN-01 و محدودهٔ آزمون](docs/angular-fintech-readiness.fa.md#fin-01-نتیجه)

### Charts · نمودارها

BaftChart renders nine chart types with native SVG and no charting dependency: column, horizontal bar, stacked column, stacked bar, line, step line, area, pie, and donut. The same data model works in React, Angular, and Vue 3. [Usage and examples / راهنمای نمودار](docs/chart.md).

`BaftHistogramChart` توزیع نمونه‌های عددی را در بازه‌های هم‌عرض نشان می‌دهد و جدول فراوانی قابل بازکردن دارد. `BaftBoxPlot` حدها، چارک‌ها، میانه و داده‌های پرت را همراه با مقدارهای متنی نمایش می‌دهد. هر دو در سه آداپتور و در مسیرهای `#/docs/components/histogram-chart` و `#/docs/components/box-plot` در دسترس‌اند.

`BaftScatterPlot` رابطهٔ دو متغیر عددی را همراه جدول مختصات نمایش می‌دهد. `BaftComparisonTable` ویژگی‌های گزینه‌ها را با سرستون و سرردیف قابل‌خواندن و پیمایش صفحه‌کلیدی مقایسه می‌کند. نمونه‌های هر دو در گالری و مستندات هر سه آداپتور موجود است.

`BaftParetoChart` مقدار دسته‌ها را به‌ترتیب نزولی و همراه سهم تجمعی نمایش می‌دهد. جدول داده‌ها با صفحه‌کلید باز می‌شود. `BaftGanttChart` زمان‌بندی و پیشرفت کارها را با تاریخ‌های میلادی `YYYY-MM-DD` نمایش می‌دهد. روز پایان نیز در بازه حساب می‌شود. هر دو نمودار برای React، Angular و Vue نمونه دارند.

`BaftGaugeChart` مقدار و هدف اختیاری را روی مقیاس مشخص نمایش می‌دهد. مقدار، هدف و محدوده به‌صورت متن هم در دسترس هستند. `BaftChecklist` انتخاب چند مورد و انتخاب گروهی را با حفظ وضعیت موارد غیرفعال فراهم می‌کند. نمونه‌های هر دو در گالری و مستندات سه فریم‌ورک قرار دارند.

`BaftTreemap` سهم داده‌های سلسله‌مراتبی را همراه جدول بازشونده نمایش می‌دهد. `BaftAgenda` رویدادها را بر اساس تاریخ و ساعت محلی گروه‌بندی می‌کند و انتخاب رویداد را به‌صورت اختیاری فراهم می‌کند.

`BaftScheduleCalendar` نمای ماهانهٔ برنامه را با شمار رویدادهای هر روز و فهرست رویدادهای روز انتخاب‌شده ارائه می‌کند. تقویم نمایشی می‌تواند جلالی، میلادی یا هجری قمری مدنی باشد و تاریخ ورودی همیشه ISO میلادی است. `BaftCommandPalette` جست‌وجوی فرمان‌ها را در یک پنجرهٔ قابل‌کنترل با پشتیبانی از صفحه‌کلید و جست‌وجوی فارسی فراهم می‌کند.

`BaftTreeSelect` گزینه‌های نهایی یک درخت را با مسیر انتخاب و جست‌وجوی فارسی نمایش می‌دهد. شناسه‌های یکتا را در `nodes` بدهید و انتخاب را با `onSelect` در React، `selectChange` در Angular یا `@select` در Vue مدیریت کنید. شاخهٔ غیرفعال فرزندانش را نیز غیرفعال می‌کند.

`BaftFilterBuilder` شرط‌های متنی، عددی، تاریخ و انتخابی را می‌سازد. `fields` و `value` را بدهید و عبارت را با رویداد تغییر در برنامه نگه دارید. رویداد اعمال، عبارت معتبر را تحویل می‌دهد. ورودی عددی رقم‌های فارسی و عربی را به رقم‌های لاتین تبدیل می‌کند.

`BaftPivotTable` رکوردها را با کلیدهای `row` و `column` گروه‌بندی می‌کند. روش `sum`، `average` یا `count` را انتخاب کنید. جمع‌بندی‌ها از رکوردهای اصلی محاسبه می‌شوند و جدول تا ۱۰٬۰۰۰ خانهٔ داده را نمایش می‌دهد.

`BaftDivergingBarChart` مقدارهای مثبت و منفی را روی مقیاس متقارن حول صفر نمایش می‌دهد. مقدار صفر و دادهٔ ناموجود جداگانه مشخص می‌شوند.

`BaftCohortTable` درصد و تعداد نگهداشت هر گروه را با اندازهٔ اولیهٔ آن محاسبه می‌کند. مقدار `null` نشان می‌دهد که دوره هنوز مشاهده نشده است.

`BaftBumpChart` تغییر رتبهٔ مجموعه‌ها را در دوره‌های پی‌درپی نمایش می‌دهد. رتبهٔ ۱ بالاترین رتبه است و جدول بازشونده مقدارهای دقیق و دوره‌های بدون داده را نشان می‌دهد.

`BaftCandlestickChart` قیمت‌های روزانهٔ بازشدن، بیشترین، کمترین و بسته‌شدن را با جدول داده نمایش می‌دهد. `BaftOrgChart` ساختار تیم را با شاخه‌های بازشونده و امکان انتخاب عضو نشان می‌دهد.

`BaftRadarChart` تا چهار مجموعه را روی ۳ تا ۱۲ شاخص با مقیاس مشترک مقایسه می‌کند. `BaftSankeyChart` جریان‌های وزن‌دار بین مبدأها و مقصدها را همراه جدول داده نمایش می‌دهد.

`BaftCalendarHeatmap` فعالیت روزانه را در یک سال میلادی نشان می‌دهد. مقدار صفر و روز بدون داده نشانه‌های جدا دارند و جدول بازشونده تاریخ و مقدار را نمایش می‌دهد. با `weekStartsOn` می‌توان آغاز هفته را تنظیم کرد. `BaftKanbanBoard` کارت‌ها را در ستون‌ها گروه‌بندی می‌کند. با فعال کردن `movable`، کاربر می‌تواند کارت را بکشد یا از فهرست انتقال استفاده کند. برنامه با دریافت `onCardMove` در React، رویداد `cardMove` در Angular یا `@card-move` در Vue، داده‌های کارت را به‌روز می‌کند.

`BaftSearchInput` ورودی جست‌وجو با پاک‌کردن صفحه‌کلیدی و دکمهٔ پاک‌کردن است. `BaftRatingDistribution` میانگین و تعداد امتیازها را نشان می‌دهد و در حالت انتخابی می‌تواند فیلتر امتیاز را کنترل کند. هر دو در مستندات سه آداپتور نمونه دارند.

کامپوننت‌های `BaftSwitch`، `BaftSlider`، `BaftPagination` و `BaftProgressRing` در هر سه ورودی موجودند. نمونه‌های زنده و API آن‌ها در بخش مستندات قابل مشاهده‌اند. سوییچ و اسلایدر از فرم‌های واکنشی Angular و `v-model` در Vue پشتیبانی می‌کنند. استایل مشترک آن‌ها در `styles/controls-extra.css` قرار دارد و در `styles/components.css` و `styles/vue.css` وارد شده است.

کامپوننت‌های `BaftAlert`، `BaftSegmentedControl`، `BaftTagInput` و `BaftTooltip` نیز در هر سه ورودی موجودند. کنترل قطعه‌ای و ورودی برچسب از فرم‌های واکنشی Angular و `v-model` در Vue پشتیبانی می‌کنند. استایل‌های آن‌ها در `styles/extra-components.css` قرار دارند و در ورودی‌های مشترک استایل وارد شده‌اند.

در دموی محلی، مسیر `#/docs/components/chart` را باز کنید تا نوع نمودار را عوض کنید یا کد هر سه فریم‌ورک را ببینید.

### Vue 3

برای استفاده در یک پروژهٔ Vue 3، سورس بافت را کنار برنامه قرار دهید و از ورودی `vue/index.ts` و استایل `styles/vue.css` استفاده کنید. آداپتور Vue برای هر ۱۴۲ کامپوننت کاتالوگ یک پیاده‌سازی دارد و در اجرا به React یا Angular وابسته نیست. این ورودی از سورس استفاده می‌شود؛ بستهٔ npm مجزا منتشر نشده است. برای Vue 3.0 و 3.1، اگر ابزار ساخت پروژه `<script setup>` را پشتیبانی نمی‌کند، از `<script>` معمولی با `defineComponent` و `setup()` استفاده کنید. [جزئیات سازگاری، SSR و اجرای مجدد تست‌ها](docs/vue-compatibility.fa.md).

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button, FormField, Input } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'

const order = ref('')
</script>

<template>
  <div lang="fa" dir="rtl" data-theme="dark">
    <FormField v-slot="field" label="شمارهٔ سفارش">
      <Input v-bind="field" v-model="order" inputmode="numeric" />
    </FormField>
    <Button :disabled="!order">ادامه</Button>
  </div>
</template>
```

راهنمای تعاملی: `#/get-started/vue`. در صفحهٔ کامپوننت، Vue را از فهرست کنار تنظیمات انتخاب کنید؛ زبانهٔ «پیش‌نمایش» نمونهٔ Vue را اجرا می‌کند و زبانهٔ «کد» سورس قابل‌کپی همان نمونه را نشان می‌دهد. قراردادهای Vue از props، رویدادها، `v-model` و slot استفاده می‌کنند و لزوماً یکسان با آداپتورهای دیگر نیستند.

## آزمون‌ها و انتشار دمو

پس از `npm ci`، دستورهای زیر را از ریشهٔ مخزن اجرا کنید:

```sh
npm run tokens:check
npm test
npm run build
npm run build:baft-admin
npm run test:hosts
npm run test:vue-compat
npm run smoke:pages
npm run smoke:catalog
npx playwright install firefox webkit
npm run smoke:browsers
```

- `npm test` به بیلد قبلی دمو نیاز ندارد. برای اینکه نبود Chrome به‌جای رد شدن تست‌های مرورگر خطا بدهد، `BAFT_REQUIRE_BROWSER=1` را فعال کنید و `CHROME_BIN` را روی مسیر مطلق فایل اجرایی Chrome بگذارید.
- `npm run smoke:catalog` بعد از بیلد، ۱۴۲ پیش‌نمایش × ۳ فریم‌ورک × ۲ حالت (انگلیسی روشن LTR و فارسی تیره RTL) را در عرض ۳۲۰ پیکسل با Chrome باز می‌کند. بارگذاری واقعی، زبان، سرریز افقی، خطاهای اجرا و اسکن خودکار axe را در حالت اولیهٔ پیش‌نمایش‌ها بررسی می‌کند. نتیجه‌های نیازمند بازبینی جداگانه گزارش می‌شوند. نبود مرورگر خطاست. این بررسی در CI و پیش از انتشار هم اجرا می‌شود و جای تست مسیرهای تعاملی یا صفحه‌خوان را نمی‌گیرد.
- `npm run smoke:pages` خروجی `dist/demo` را با Chrome روی نشانی محلی `/baft-ui/` بررسی می‌کند. `npm run smoke:browsers` در Firefox و WebKit دموی تولیدی (از جمله Drive و BaftAdmin) و نمونهٔ مستقل ثبت سفارش را می‌آزماید. برای اجرای فقط نمونهٔ ثبت سفارش، `npm run smoke:browsers -- order-workflow` به بیلد قبلی Pages نیاز ندارد.
- سه مسیر دسترس‌پذیریِ اصلاح فرم، تأیید و لغو حذف، و اعلان تغییر داده‌های گرید با صفحه‌کلید در نمای باریک RTL بررسی می‌شوند. Chromium همچنین درخت دسترس‌پذیری، اسکن axe و حالت `forced-colors` را در مسیرهای مربوط بررسی می‌کند. پیام اصلی پنجرهٔ تأیید در هر سه آداپتور به‌عنوان توضیح دسترس‌پذیر ارائه می‌شود. WebKit جای آزمون Safari را نمی‌گیرد و ترتیب گفتار با صفحه‌خوان واقعی هنوز به‌صورت دستی تأیید نشده است. [چک‌لیست و روش اجرا](docs/accessibility-checklist.fa.md).

### ردیابی نسخهٔ دموی Pages

- **آزمون محلی:** از checkout تمیز، `npm run build` و سپس `node scripts/stamp-pages-build.mjs` را اجرا کنید. با `BAFT_REQUIRE_PAGES_REVISION=1`، آزمون‌های Pages فقط خروجیِ منطبق با `HEAD` فعلی را می‌پذیرند؛ پس از تغییر کامیت، دوباره بسازید و مهر بزنید.
- **تمرین در CI:** Firefox و WebKit همان artifact آزموده‌شده در Chrome را با شناسهٔ دقیق دانلود می‌کنند. حتی در اجرای مجدد فقط یک job مرورگر، بررسی نسخه بر پایهٔ شمارهٔ تلاشِ تولید بیلد است. این گردش‌کار چیزی منتشر نمی‌کند.
- **انتشار:** در حالت انتشار از شاخهٔ `gh-pages`، [نسخهٔ زنده](https://mahdi7ab.github.io/baft-ui/revision.json) و متای `baft-source-sha` در HTML باید به کامیت یکسان سورس اشاره کنند. گردش‌کار GitHub Actions برای `main` در صورت فعال بودن، شمارهٔ اجرای انتشار و تلاش را هم ثبت می‌کند. [راهنمای فعال‌سازی، بررسی نسخه و بازگشت Pages](docs/pages-release.fa.md).

## Components

| Pattern | Angular | React |
| --- | --- | --- |
| Actions | `UiButtonComponent`, `UiActionCardComponent` | `Button`, `ActionCard` |
| Native controls | `UiInputComponent`, `UiSelectDirective`, `UiChoiceDirective` | `Input`, `Textarea`, `Select`, `Choice` |
| Labels and validation | `UiFormFieldComponent` | `FormField` |
| Dashboard widgets | `UiWidgetShellComponent`, `UiStatCardComponent` | `WidgetShell`, `StatCard` |
| Status and feedback | `UiStatusBadgeComponent`, `UiDataStateComponent` | `StatusBadge`, `DataState` |
| Password entry | `BaftPasswordInputComponent` | `BaftPasswordInput` |
| Text comparison | `BaftDiffViewerComponent` | `BaftDiffViewer` |
| File status | `BaftFileListComponent` | `BaftFileList` |
| Avatar group | `BaftAvatarGroupComponent` | `BaftAvatarGroup` |

### Baft component library

[Component inventory and integration guide](docs/material-components.md): shell, tabs, feedback, Jalali date and time fields, rich text, uploads, lookups and formatting for both frameworks. Load the shared `styles/components.css` for these families. Try the dispatch scheduling section in the workbench.

[اجزای فرم و پرونده](docs/record-workflows.fa.md): error summaries, read-only record details, event timelines, accordions and loading skeletons for Angular and React.

[راهنمای ورودی رمز و مقایسهٔ متن](docs/password-diff.fa.md) شامل قرارداد سه آداپتور، استایل‌ها و محدودیت‌های مقایسه است.

[راهنمای شرط‌های رمز و انتخاب زمان آزاد](docs/availability-password.fa.md) قرارداد داده و اتصال به فرم را توضیح می‌دهد.

[راهنمای بازه‌های پیشنهادی و منطقهٔ زمانی](docs/date-presets-zone.fa.md) محاسبهٔ تاریخ و نمایش اختلاف ساعت را توضیح می‌دهد.

[راهنمای گالری تصویر و نمای بدون محتوا](docs/media.fa.md) و [راهنمای زمان نسبی و متن بازشونده](docs/text-display.fa.md) و [راهنمای روزهای تکرار و مدت](docs/scheduling-inputs.fa.md) قرارداد فرم و مقدارهای `BaftWeekdayPicker` و `BaftDurationPicker` را توضیح می‌دهد.
[راهنمای مقایسهٔ تصویر و فیلد کپی](docs/interaction-fields.fa.md) نیز روش کنترل و رفتار هنگام خطا را شرح می‌دهد.

[راهنمای فهرست وضعیت فایل و گروه آواتار](docs/file-list-avatar-group.fa.md) قرارداد رویدادها، پیشرفت و نمایش اعضای بیشتر را توضیح می‌دهد.

### Material Icons

The **آیکن‌ها** section of Docs (`#/docs/icons`) lists the classic filled Google Material Icons with search, copyable names, and React/Angular/Vue snippets. Load `styles/material-icons.css` in your app to use the bundled font; there is no CDN request. This is an opt-in icon set, not an addition to the component count.

```tsx
<span className="material-icons" aria-hidden="true">search</span>
```

In Angular and Vue templates, use `class="material-icons"` instead of `className`. No icon component or Angular module is required. For icon-only buttons, put the accessible name on the button. See the [font source and license](styles/fonts/material-icons/README.md).

### Colony component families

All three entry points expose the reusable views from the panel’s `src/app/components` tree. Load `styles/colony.css` after the tokens and your framework’s base stylesheet.

| Pattern | Angular exports | React exports |
| --- | --- | --- |
| Grid and detail rows | `UiDataGridComponent`, `UiGridColumnDirective`, `UiGridDetailRowDirective` | `DataGrid` (`render` on columns, `renderDetail(row, {close})` on the grid) |
| Cart and notifications | `UiCartMenuComponent`, `UiNotificationMenuComponent`, `UiNotificationDetailsDialogComponent` | `CartMenu`, `NotificationMenu`, `NotificationDetailsDialog` |
| Navigation and guidance | `UiQuickAccessMenuComponent`, `UiGlobalSearchComponent`, `UiSmartGuideAssistantComponent`, `UiWorkspaceMenuDirective` | `QuickAccessMenu`, `GlobalSearch`, `SmartGuideAssistant`, `WorkspaceMenu` |
| CRUD editors | `GenericCrudTableComponent`, `CrudSimpleFormComponent`, `CrudWizardComponent` | `GenericCrudTable`, `CrudSimpleForm`, `CrudWizard` |
| Localized numbers | `GroupedNumberInputDirective`, `PriceInputDirective` | `GroupedNumberInput`, `PriceInput` |
| Dialogs | `ConfirmDialogComponent`, `SetupPrerequisiteDialogComponent`, `SelectPublicProductDialogComponent` | `ConfirmDialog`, `SetupPrerequisiteDialog`, `SelectPublicProductDialog` |
| Administration and pricing | `PlatformAdminPageShellComponent`, `AuditLogTableComponent`, `PriceTierDisplayComponent` | `PlatformAdminPageShell`, `AuditLogTable`, `PriceTierDisplay` |

Use **Baft Data Grid** for custom cells, sorting, column filters, selection, paging, trees and windowed rendering. The existing `DataGrid` and `UiDataGridComponent` names remain available. See the [grid guide](docs/data-grid.md) for the Angular, React and Vue contracts, export scopes and virtualization limits. `GenericCrudTable` remains the simpler editor-oriented option.

Menus and dialogs report intents through Angular outputs, React callbacks, or Vue event listeners. The application owns permissions, fetching, navigation and mutations. Mount a result-bearing dialog when requested and remove it after handling its result. The simple and wizard editors are forms: supply your own modal container if needed.

**Angular**: import standalone components from `angular/index.ts` into a consumer component. Load `styles/tokens.css` and `styles/angular-controls.css` globally. Load `styles/material-icons.css` if using the optional Material Icons ligatures in widgets. `app-select` and `app-choice` preserve native forms behavior. **React**: import from `react/index.tsx` and load `styles/tokens.css` and `styles/react.css`. These are source entry points; no npm package is published. Framework APIs intentionally follow native conventions rather than matching prop for prop. Angular uses RouterLink; React action cards accept a standard `href`.

```tsx
<FormField label="Order number" hint="Enter the number on your receipt">
  {attrs => <Input {...attrs} name="order" />}
</FormField>
```

```html
<app-form-field label="Order number" controlId="order" hint="Enter the number on your receipt">
  <input app-input id="order" name="order" aria-describedby="order-hint" />
</app-form-field>
```

## تم رنگی

در تنظیمات صفحهٔ اصلی، «تم رنگی» را روی آبی (پیش‌فرض)، یشمی، آلویی یا سفالی بگذارید. انتخاب رنگ در همین مرورگر ذخیره می‌شود و مستقل از کلید حالت تاریک است. رنگ‌های معنایی خطا، هشدار و موفقیت تغییر نمی‌کنند.

در Angular، React و Vue کافی است `styles/tokens.css` را بارگیری و `data-palette` را روی ظرف برنامه تنظیم کنید (`blue`، `jade`، `plum` یا `clay`). برای حالت تاریک، `data-theme="dark"` یا کلاس `dark` را روی **همان عنصر** بگذارید:

```html
<main lang="fa" dir="rtl" data-palette="jade" data-theme="dark">…</main>
```

## Printable reports

Add `bf-print-table` to a native report table to apply print-only cell borders, wrapping and pagination rules without restyling the screen view. Keep column headers in `<thead>` and give the table a visible `<caption>`. The shared `styles/components.css` entry includes these rules; you can also load `styles/print.css` after the tokens. See the [Persian print guide](docs/design-system.fa.md#چاپ-گزارش-نه-تصویر-صفحه) and the [orders report](examples/order-print.tsx).

## Persian typography

Persian surfaces (`lang="fa"`) use the bundled Vazir variable font. Override `--ui-font-fa` to change it for Angular, React and Vue, or try the font selector in the workbench. [راهنمای تغییر فونت فارسی](docs/persian-font.fa.md)

For reusable text roles, load [typography.css](styles/typography.css) after the tokens, or use the shared `styles/components.css` entry. Apply `.bf-type-title`, `.bf-type-heading`, `.bf-type-body` and `.bf-type-caption` to semantic HTML; the classes do not choose heading levels. Use `.bf-reading-measure` for long prose and `.bf-type-numeric` for comparable figures. See the [Persian examples](docs/design-system.fa.md#جهت-و-تایپوگرافی).

## Design decisions

Set `dir="rtl"` or `dir="ltr"` on the surrounding surface. Use `data-theme="dark"` or `.dark` with the shared tokens. Color, spacing, radii, control heights, typography and shadows are CSS custom properties. For semantic colors override `--ui-primary` **with** `--ui-on-primary`. Status badges always include a label. Controls preserve native keyboard semantics; loading buttons suppress duplicate activation. Format amounts in the caller so that zero stays distinct from missing data. React status messages default to Persian; pass `stateTitle` and `retryLabel` to localize them.

## Scope

Includes reusable components and supporting UI directives. Business pages, application services, proprietary integrations, identity and backend code stay in Colony. These adapters preserve UI patterns, not every application workflow or service contract. The reference workbench uses React, with live Vue examples on component pages. The build checks the three source adapters and compiles Angular example templates; the standalone order workflow runs in all three frameworks.
