# تغییرات نامزد سورس `v0.2.0-rc.1` و نمونهٔ مهاجرت

**وضعیت: تمرین انتشار؛ نام پیشنهادی است، نه tag، GitHub Release، بستهٔ npm یا انتشار دمو.**

| مرجع | SHA کامل commit | وضعیت هنگام بررسی |
| --- | --- | --- |
| tag محلی `v0.1.0` و `main` محلی | `cc479c0698b8cc23f630405810092c8e66300dae` | tag (پس از peel) و شاخه دقیقاً برابرند؛ این baseline مقایسه و بازگشت است. |
| `origin/main` و `refs/heads/main` روی `origin` | `8c02856c9d513d203587f35b5ea0c621305c60d1` | قدیمی‌تر از baseline محلی است؛ جای baseline استفاده نشود. |
| snapshot نامزد از `development` | `e9f2ba83e0b63b4f14df486191a5d36e699272b8` | فرزند baseline در تاریخچه است؛ این یادداشت به حرکت بعدی شاخه وابسته نیست. |

در زمان بررسی، `git ls-remote` نه ref تگ `v0.1.0` و نه ref شاخه‌ای با SHA نامزد را روی `origin` نشان داد. صرف داشتن این SHAها به معنی امکان checkout از یک clone عمومی نیست. برای تمرین، هر دو commit را از یک mirror مجاز و در دسترس تیم یا یک منبع Git داخلی که واقعاً آن‌ها را دارد بگیرید؛ قبل از ثبت پین، checkout هر دو را در یک clone تمیز تأیید کنید. این راهنما مجوز push یا انتشار refها نیست.

## چه عوض شده است؟

- **ناسازگار — Angular Material:** در baseline، `UiInputComponent` و `UiSelectDirective` فیلد `materialInput` داشتند و خطای `MatInput` را در تعیین `aria-invalid` دخیل می‌کردند. فیلد حذف شده است؛ خواندن آن از کد میزبان می‌شکند. کنترل بومی از `[invalid]` استفاده می‌کند. اگر هنوز `matInput` یا `matNativeControl` دارید، تنظیم خطا را به Material و فرم میزبان بسپارید؛ بافت برای این عناصر `aria-invalid` نمی‌نویسد.
- **ناسازگار برای مصرف‌کنندهٔ وابسته به هویت کلاس — paginator:** `createBaftPaginatorIntl()` قبلاً نمونهٔ `MatPaginatorIntl` می‌ساخت؛ اکنون شیء سازگار با برچسب‌ها، `getRangeLabel` و `changes` می‌دهد. تزریق با توکن Material میزبان همچنان ممکن است، ولی `instanceof MatPaginatorIntl` دیگر معیار معتبری نیست. اگر هویت کلاس برای میزبان لازم است، خود میزبان نمونه را بسازد و مقادیر بافت را روی آن اعمال کند.
- **قابلیت جدید:** baseline ورودی عمومی React و Angular دارد ولی شاخهٔ `vue/` ندارد. نامزد `vue/index.ts` و `styles/vue.css` را اضافه می‌کند (CSS خودش `tokens.css`، `react.css`، `components.css` و `colony.css` را وارد می‌کند)؛ Vue 2 و `@vue/compat` هدف نیستند. نسخه‌های دقیق و محدودیت SSR/کامپایلر در [راهنمای Vue](./vue-compatibility.fa.md) آمده‌اند. نمودار و تنظیم اختیاری پیام‌های فارسی فرم/ویزارد نیز به API آداپتورها اضافه شده‌اند؛ پیش‌فرض پیام‌ها انگلیسی است.
- **اصلاح رفتار و ظاهر:** مرحلهٔ فعال ویزارد با شناسه حفظ می‌شود، از جمله هنگام تغییر مراحل قابل‌نمایش. تغییرات فوکوس و `forced-colors` و CSS تازه را با کنترل‌های اصلی در RTL/LTR و تم‌های میزبان بررسی کنید؛ گذر از build به‌تنهایی این‌ها را تأیید نمی‌کند.

**محدودیت کپی سورس در این SHA:** حتی میزبان React یا Vue نباید فقط پوشهٔ آداپتور را کپی کند. `react/crud.tsx` و `vue/data/crud.ts` فایل‌های `angular/crud/{form-model,table-model,numeric-format}.ts` را مستقیم وارد می‌کنند؛ `vue/forms.ts` هم `numeric-format.ts` را مصرف می‌کند. خود مدل فرم فقط یک type از `shared/crud-form-messages.ts` و مدل جدول از `grid/core` می‌گیرد؛ این وابستگی به مسیر فایل‌های مشترک است، نه الزام نصب Angular برای React/Vue. این مسیرها داخلی‌اند؛ مصرف‌کننده از ورودی عمومی import کند و کل درخت را در پین نگه دارد.

## نمونه: ارتقای میزبان Angular بدون جابه‌جایی ناخواستهٔ وابستگی‌ها

فرض کنید میزبان از قبل Baft را به‌شکل submodule در `vendor/baft-ui` دارد و `.gitmodules` به منبعی اشاره می‌کند که هر دو SHA بالا را دارد. اگر تازه submodule اضافه می‌کنید، اول پین baseline را در یک تغییر جدا ثبت کنید تا بازگشت واقعاً همان baseline را برگرداند. فرمان‌ها از ریشهٔ میزبان‌اند؛ با worktree تمیز (از جمله داخل submodule) شروع کنید:

```sh
git submodule update --init --checkout -- vendor/baft-ui
git -C vendor/baft-ui rev-parse HEAD
# Expected before upgrade: cc479c0698b8cc23f630405810092c8e66300dae
# Stop if it does not match; use the actual pinned revision as your baseline.
git -C vendor/baft-ui fetch origin
git -C vendor/baft-ui switch --detach e9f2ba83e0b63b4f14df486191a5d36e699272b8
git -C vendor/baft-ui rev-parse HEAD
# Expected after upgrade: e9f2ba83e0b63b4f14df486191a5d36e699272b8
```

از ورودی عمومی Angular و `styles/tokens.css` سپس `styles/angular-controls.css` استفاده کنید؛ برای خانوادهٔ مورد استفاده CSS همان خانواده را هم وارد کنید. برای مثال، در یک فیلد بومی Angular که قبلاً `materialInput` را می‌خواند، `UiInputComponent` و `ReactiveFormsModule` را در `imports` میزبان نگه دارید، `control` را به `FormControl` موجود وصل کنید و وضعیت خطا را از همان فرم بگیرید:

```html
<label for="order-number">شمارهٔ سفارش</label>
<input id="order-number" app-input [formControl]="control"
       [invalid]="control.touched && control.invalid">
```

برای فیلدی که Material می‌ماند، همان form control و تنظیم خطای Material را نگه دارید. اگر paginator از قبل با `{ provide: MatPaginatorIntl, useFactory: createBaftPaginatorIntl }` تزریق می‌شد، provider را نگه دارید و به‌جای آزمون هویت کلاس، برچسب‌ها/تعامل را بیازمایید. فقط اگر هیچ مصرف دیگری در میزبان نیست، وابستگی‌های مستقیم `@angular/material` و `@angular/cdk` را حذف و lockfile میزبان را با ابزار خودش به‌روز کنید. manifest یا `node_modules` برنامهٔ مرجع را به میزبان کپی نکنید.

build تولید و تست‌های میزبان را اجرا کنید: اتصال label، ورود نامعتبر و معتبر، ارسال بدون تکرار و (در صورت استفاده) برچسب‌ها و تغییر صفحهٔ paginator. سپس `git add -- vendor/baft-ui` و stage فایل‌های تغییرکردهٔ میزبان، از جمله manifest/lockfile در صورت تغییر؛ `git diff --cached --submodule=short` باید تغییر پین را در کنار مهاجرت نشان دهد. آن‌ها را در **یک commit ارتقای میزبان** ثبت کنید.

### بازگشت

در میزبانِ تمیز، commit ارتقا را revert کنید، نه branch یا tag بافت را. در `git revert` زیر، `HOST_UPGRADE_SHA` را با SHA واقعی commit ارتقای میزبان جایگزین کنید. اگر تغییرهای بعدی با آن تداخل دارند، ابتدا تعارض را بازبینی کنید؛ دستور اجباری اجرا نکنید.

```sh
git revert HOST_UPGRADE_SHA
git submodule update --init --checkout -- vendor/baft-ui
git -C vendor/baft-ui rev-parse HEAD
# Expected: cc479c0698b8cc23f630405810092c8e66300dae
```

وابستگی‌های میزبان را از lockfile بازگردانده‌شده نصب کنید (`npm ci` برای میزبان npm)، و همان build و smoke میزبان را تکرار کنید. فقط برگرداندن پوشهٔ سورس کافی نیست: baseline Angular دوباره به Material/CDK و کد سازگار با قرارداد قدیم نیاز دارد. برای سورس vendored بدون submodule نیز کل درخت و تغییرهای میزبان را در یک commit ارتقا نگه دارید تا همان revert هر دو را برگرداند.

## شواهد آزمون نامزد

این گزارش اجرای محلی مربوط به `e9f2ba83e0b63b4f14df486191a5d36e699272b8` است، نه تغییرات بعدی روی `development`. نتایج زیر از دور آزمون ثبت‌شدهٔ همین نامزد هستند:

| بررسی | نتیجهٔ گزارش‌شده |
| --- | --- |
| `npm test` در Windows، Node `24.22.3`، با Chrome اجباری | ۳۷۳ پاس، ۰ شکست، ۱ آزمون اختیاری XLSX اجرا نشد (SheetJS نصب نبود). |
| `npm run tokens:check` و `npm run build` | هر دو پاس. |
| `npm run smoke:pages` | ۱۲ آزمون Pages در Chrome پاس. |
| `npm run smoke:browsers` | ۶ آزمون Pages، ۳ در Firefox و ۳ در WebKit، پاس؛ این آزمون Safari نیست. |
| `npm run test:vue-compat` | ۱۳ نسخهٔ دقیق Vue، شامل یک پیش‌انتشار، پاس؛ نه تمام patchهای Vue. |
| `npm run test:hosts` | smoke میزبان‌های مستقل React و Angular پاس؛ ساخت تولید و ارسال نامعتبر/معتبر را می‌سنجد، نه ارتقای یک میزبان موجود. |

در checkout موقتِ همین SHA، `npm ci`، بررسی توکن‌ها، `npm test` (همان ۳۷۳ پاس و ۱ پرش)، build، ۱۲ آزمون Pages با Chrome و smoke تولید هر دو میزبان نیز دوباره پاس شدند. ارتقا و بازگشت gitlink و یک فایل میزبان با همین دو SHA در یک مخزن موقتی Git بازبینی شد. آزمون انتها‌به‌انتهای مهاجرت/بازگشت یک میزبان Angular موجود، CI میزبانی‌شده و آزمون با صفحه‌خوان واقعی انجام نشدند. قبل از اتکا به این تغییر، build و آزمون گردش‌کار میزبان خودتان را اجرا کنید.

[سیاست نسخه و چک‌لیست انتشار](./source-release-policy.fa.md)
