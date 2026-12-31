import type {ComponentType} from 'react';
import {syncStatusGuide} from './docs-sync-slope';
import {notificationInboxGuide} from './docs-inbox-dumbbell';
import {emptyStateGuide} from './docs-media';
import {drawerGuide} from './docs-carousel-drawer';
import {popoverGuide} from './docs-combobox-popover';
import {filterBarGuide} from './docs-transfer-filter';
import {extraGuides} from './docs-extra';
import {moreGuides} from './docs-more';
import type {CatalogComponent} from './component-catalog';
import {DocsComponentGuide, type ComponentGuide} from './docs-component-guide';
import {publicProductPickerApi} from './docs-workflow-api';
import {SplashDemo} from './docs-feedback/splash';
import SplashReact from './docs-feedback/splash.tsx?raw';
import SplashAngular from './docs-feedback/splash.component.ts?raw';
import {SplashDemo as SplashDemoEnglish} from './docs-feedback/splash.en';
import SplashReactEnglish from './docs-feedback/splash.en.tsx?raw';
import SplashAngularEnglish from './docs-feedback/splash.en.component.ts?raw';
import {LoadingBarDemo} from './docs-feedback/loading-bar';
import LoadingBarReact from './docs-feedback/loading-bar.tsx?raw';
import LoadingBarAngular from './docs-feedback/loading-bar.component.ts?raw';
import {LoadingBarDemo as LoadingBarDemoEnglish} from './docs-feedback/loading-bar.en';
import LoadingBarReactEnglish from './docs-feedback/loading-bar.en.tsx?raw';
import LoadingBarAngularEnglish from './docs-feedback/loading-bar.en.component.ts?raw';
import {SkeletonDemo} from './docs-feedback/skeleton';
import SkeletonReact from './docs-feedback/skeleton.tsx?raw';
import SkeletonAngular from './docs-feedback/skeleton.component.ts?raw';
import {SkeletonDemo as SkeletonDemoEnglish} from './docs-feedback/skeleton.en';
import SkeletonReactEnglish from './docs-feedback/skeleton.en.tsx?raw';
import SkeletonAngularEnglish from './docs-feedback/skeleton.en.component.ts?raw';
import {BusyIndicatorDemo} from './docs-feedback/busy-indicator';
import BusyIndicatorReact from './docs-feedback/busy-indicator.tsx?raw';
import BusyIndicatorAngular from './docs-feedback/busy-indicator.component.ts?raw';
import {BusyIndicatorDemo as BusyIndicatorDemoEnglish} from './docs-feedback/busy-indicator.en';
import BusyIndicatorReactEnglish from './docs-feedback/busy-indicator.en.tsx?raw';
import BusyIndicatorAngularEnglish from './docs-feedback/busy-indicator.en.component.ts?raw';
import {DataStateDemo} from './docs-feedback/data-state';
import DataStateReact from './docs-feedback/data-state.tsx?raw';
import DataStateAngular from './docs-feedback/data-state.component.ts?raw';
import {DataStateDemo as DataStateDemoEnglish} from './docs-feedback/data-state.en';
import DataStateReactEnglish from './docs-feedback/data-state.en.tsx?raw';
import DataStateAngularEnglish from './docs-feedback/data-state.en.component.ts?raw';
import {ErrorSummaryDemo} from './docs-feedback/error-summary';
import ErrorSummaryReact from './docs-feedback/error-summary.tsx?raw';
import ErrorSummaryAngular from './docs-feedback/error-summary.component.ts?raw';
import {ErrorSummaryDemo as ErrorSummaryDemoEnglish} from './docs-feedback/error-summary.en';
import ErrorSummaryReactEnglish from './docs-feedback/error-summary.en.tsx?raw';
import ErrorSummaryAngularEnglish from './docs-feedback/error-summary.en.component.ts?raw';
import {NotificationDemo} from './docs-feedback/notification';
import NotificationReact from './docs-feedback/notification.tsx?raw';
import NotificationAngular from './docs-feedback/notification.component.ts?raw';
import {NotificationDemo as NotificationDemoEnglish} from './docs-feedback/notification.en';
import NotificationReactEnglish from './docs-feedback/notification.en.tsx?raw';
import NotificationAngularEnglish from './docs-feedback/notification.en.component.ts?raw';
import {NotificationOutletDemo} from './docs-feedback/notification-outlet';
import NotificationOutletReact from './docs-feedback/notification-outlet.tsx?raw';
import NotificationOutletAngular from './docs-feedback/notification-outlet.component.ts?raw';
import {NotificationOutletDemo as NotificationOutletDemoEnglish} from './docs-feedback/notification-outlet.en';
import NotificationOutletReactEnglish from './docs-feedback/notification-outlet.en.tsx?raw';
import NotificationOutletAngularEnglish from './docs-feedback/notification-outlet.en.component.ts?raw';
import {DialogDemo} from './docs-feedback/dialog';
import DialogReact from './docs-feedback/dialog.tsx?raw';
import DialogAngular from './docs-feedback/dialog.component.ts?raw';
import {DialogDemo as DialogDemoEnglish} from './docs-feedback/dialog.en';
import DialogReactEnglish from './docs-feedback/dialog.en.tsx?raw';
import DialogAngularEnglish from './docs-feedback/dialog.en.component.ts?raw';
import {MessageBoxDemo} from './docs-feedback/message-box';
import MessageBoxReact from './docs-feedback/message-box.tsx?raw';
import MessageBoxAngular from './docs-feedback/message-box.component.ts?raw';
import {MessageBoxDemo as MessageBoxDemoEnglish} from './docs-feedback/message-box.en';
import MessageBoxReactEnglish from './docs-feedback/message-box.en.tsx?raw';
import MessageBoxAngularEnglish from './docs-feedback/message-box.en.component.ts?raw';
import {ConfirmDialogDemo} from './docs-feedback/confirm-dialog';
import ConfirmDialogReact from './docs-feedback/confirm-dialog.tsx?raw';
import ConfirmDialogAngular from './docs-feedback/confirm-dialog.component.ts?raw';
import {ConfirmDialogDemo as ConfirmDialogDemoEnglish} from './docs-feedback/confirm-dialog.en';
import ConfirmDialogReactEnglish from './docs-feedback/confirm-dialog.en.tsx?raw';
import ConfirmDialogAngularEnglish from './docs-feedback/confirm-dialog.en.component.ts?raw';
import {NotificationDetailsDialogDemo} from './docs-feedback/notification-details-dialog';
import NotificationDetailsDialogReact from './docs-feedback/notification-details-dialog.tsx?raw';
import NotificationDetailsDialogAngular from './docs-feedback/notification-details-dialog.component.ts?raw';
import {NotificationDetailsDialogDemo as NotificationDetailsDialogDemoEnglish} from './docs-feedback/notification-details-dialog.en';
import NotificationDetailsDialogReactEnglish from './docs-feedback/notification-details-dialog.en.tsx?raw';
import NotificationDetailsDialogAngularEnglish from './docs-feedback/notification-details-dialog.en.component.ts?raw';
import {SetupPrerequisiteDialogDemo} from './docs-feedback/setup-prerequisite-dialog';
import SetupPrerequisiteDialogReact from './docs-feedback/setup-prerequisite-dialog.tsx?raw';
import SetupPrerequisiteDialogAngular from './docs-feedback/setup-prerequisite-dialog.component.ts?raw';
import {SetupPrerequisiteDialogDemo as SetupPrerequisiteDialogDemoEnglish} from './docs-feedback/setup-prerequisite-dialog.en';
import SetupPrerequisiteDialogReactEnglish from './docs-feedback/setup-prerequisite-dialog.en.tsx?raw';
import SetupPrerequisiteDialogAngularEnglish from './docs-feedback/setup-prerequisite-dialog.en.component.ts?raw';
import {SelectPublicProductDialogDemo} from './docs-feedback/select-public-product-dialog';
import SelectPublicProductDialogReact from './docs-feedback/select-public-product-dialog.tsx?raw';
import SelectPublicProductDialogAngular from './docs-feedback/select-public-product-dialog.component.ts?raw';
import {SelectPublicProductDialogDemo as SelectPublicProductDialogDemoEnglish} from './docs-feedback/select-public-product-dialog.en';
import SelectPublicProductDialogReactEnglish from './docs-feedback/select-public-product-dialog.en.tsx?raw';
import SelectPublicProductDialogAngularEnglish from './docs-feedback/select-public-product-dialog.en.component.ts?raw';

type FeedbackGuideId = Extract<CatalogComponent, {category: 'feedback'}>['id'];

function example(Preview: ComponentType, react: string, angular: string,
  EnglishPreview: ComponentType, englishReact: string, englishAngular: string): ComponentGuide['example'] {
  return {
    preview: <div className="ref-docs-feedback-example" lang="fa" dir="rtl"><Preview /></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
    english: {
      preview: <div className="ref-docs-feedback-example" lang="en" dir="ltr"><EnglishPreview /></div>,
      snippets: [{framework: 'React', code: englishReact}, {framework: 'Angular', code: englishAngular}],
    },
  };
}

function Key({children}: {children: string}) {
  return <kbd lang="en" dir="ltr">{children}</kbd>;
}

const dialogKeyboard = <>وقتی پنجره باز است، <Key>Tab</Key> میان کنترل‌های آن حرکت می‌کند و <Key>Escape</Key> درخواست بستن می‌دهد. پس از بستن نمونه، فوکوس به همان دکمهٔ بازکننده برمی‌گردد.</>;

const guides = {
  'sync-status': syncStatusGuide,
  'notification-inbox': notificationInboxGuide,
  'empty-state': emptyStateGuide,
  'progress-ring': extraGuides['progress-ring'],
  alert: moreGuides.alert,
  splash: {
    usage: 'صفحهٔ آغازین را برای آماده‌سازی اولیهٔ برنامه نشان دهید، نه برای هر درخواست داده. این نمونه فقط داخل قاب پیش‌نمایش نمایش داده می‌شود.',
    example: example(SplashDemo, SplashReact, SplashAngular,
      SplashDemoEnglish, SplashReactEnglish, SplashAngularEnglish),
    api: [
      {name: 'children', values: 'ReactNode',
        description: 'متن یا محتوای سادهٔ وضعیت آغاز برنامه را بدهید. برنامه تصمیم می‌گیرد چه زمانی صفحهٔ آغازین را بردارد.',
        descriptionEn: 'Provide a brief startup message or other simple status content. Your app decides when to remove the splash screen.'},
    ],
    accessibility: <>متن وضعیت علت انتظار را توضیح می‌دهد. صفحهٔ آغازین مودال نیست و ورودی و فوکوس را مدیریت نمی‌کند؛ زمان نمایش و دسترس‌پذیری محتوای پشت آن بر عهدهٔ برنامه است.</>,
  },
  'loading-bar': {
    usage: 'اگر حجم کار معلوم نیست، فقط نام عملیات را بدهید. اگر تعداد کل و تعداد انجام‌شده را می‌دانید، هر دو را در یک واحد بدهید؛ مثلاً ۲ بسته از ۵ بسته.',
    example: example(LoadingBarDemo, LoadingBarReact, LoadingBarAngular,
      LoadingBarDemoEnglish, LoadingBarReactEnglish, LoadingBarAngularEnglish),
    api: [
      {name: 'label', values: 'string',
        description: 'نامی بگذارید که بگوید کدام کار در جریان است.',
        descriptionEn: 'Name the operation in progress.'},
      {name: 'value', values: 'number | null',
        description: 'مقدار انجام‌شده؛ صفر یعنی هنوز هیچ بخشی تمام نشده است. مقدار بیرون از بازه به نزدیک‌ترین حد محدود می‌شود.',
        descriptionEn: 'The amount completed. Zero means no work is complete yet. Values outside the range are clamped to the nearest limit.'},
      {name: 'max', values: 'number',
        description: 'کل کار؛ پیش‌فرض ۱ است. برای درصد، ۱۰۰ بدهید. اگر کل مثبت و متناهی نباشد یا مقدار انجام‌شده مشخص و متناهی نباشد، نوار بدون مقدار نمایش داده می‌شود.',
        descriptionEn: 'Sets the total amount of work. Defaults to 1. Use 100 for percentages. The bar is indeterminate if max is nonpositive or non-finite, or if value is missing or non-finite.'},
    ],
    accessibility: <>نوار از عنصر بومی <code lang="en" dir="ltr">progress</code> استفاده می‌کند. نام عملیات را ثابت نگه دارید؛ نتیجهٔ پایان را با متن هم نشان دهید تا کاربر فقط به طول نوار متکی نباشد.</>,
  },
  skeleton: {
    usage: 'شکل جای‌نگهدار را با محتوای نهایی هماهنگ کنید: چند سطر برای توضیح، دایره برای تصویر کاربر و قاب عریض برای تصویر. پس از دریافت، محتوای واقعی را در همان فضا نشان دهید.',
    example: example(SkeletonDemo, SkeletonReact, SkeletonAngular,
      SkeletonDemoEnglish, SkeletonReactEnglish, SkeletonAngularEnglish),
    api: [
      {name: 'variant', values: 'text | avatar | media',
        description: 'پیش‌فرض text است. avatar یک دایره و media یک قاب با نسبت ۱۶ به ۹ نشان می‌دهد.',
        descriptionEn: 'Defaults to “text”. Use “avatar” for a circle or “media” for a 16:9 frame.'},
      {name: 'lines', values: 'number',
        description: 'فقط برای text: تعداد سطرها از ۱ تا ۱۲، با پیش‌فرض ۳. این عدد نشان‌دهندهٔ درصد پیشرفت نیست.',
        descriptionEn: 'For the text variant only, choose 1 to 12 lines. The default is 3. The line count does not indicate progress.'},
    ],
    accessibility: <>جای‌نگهدار تزئینی است و فناوری کمکی آن را نمی‌خواند. برنامه باید وضعیت بارگیری را جداگانه اعلام کند؛ پیام زنده را بیرون از ناحیه‌ای که بارگیری آن هنوز ادامه دارد قرار دهید.</>,
  },
  'busy-indicator': {
    usage: 'زمانی که استفادهٔ دوباره از یک بخش ممکن است عملیات جاری را تکرار کند، فقط همان بخش را موقتاً غیرقابل تعامل کنید. بقیهٔ صفحه در دسترس می‌ماند.',
    example: example(BusyIndicatorDemo, BusyIndicatorReact, BusyIndicatorAngular,
      BusyIndicatorDemoEnglish, BusyIndicatorReactEnglish, BusyIndicatorAngularEnglish),
    api: [
      {name: 'busy / label / children', values: 'boolean / string / ReactNode',
        description: 'در زمان پردازش، کنترل‌های داخل قاب غیرفعال می‌شوند ولی در صفحه می‌مانند. در label کاری را که در جریان است بنویسید.',
        descriptionEn: 'While busy, the controls inside the container remain visible but cannot be used. Use the label to describe the operation in progress.'},
    ],
    accessibility: <>هنگام پردازش، محتوای داخل قاب از ترتیب فوکوس خارج می‌شود و پیام وضعیت بیرون از همان بخش می‌ماند. اگر فوکوس داخل قاب بوده، جایی برای ادامهٔ کار مشخص کنید.</>,
  },
  'data-state': {
    usage: 'بارگیری، نبودن داده و خطا سه حالت متفاوت‌اند. برای هرکدام دلیل و در صورت نیاز راه ادامه را نشان دهید. حالت آماده را با خود محتوا نمایش دهید.',
    example: example(DataStateDemo, DataStateReact, DataStateAngular,
      DataStateDemoEnglish, DataStateReactEnglish, DataStateAngularEnglish),
    api: [
      {name: 'state / stateTitle / description', values: 'ready | loading | empty | error / string / string',
        description: 'به‌جای دادهٔ قدیمی، نمای مربوط به وضعیت را نشان دهید. کامپوننت React در حالت ready چیزی رندر نمی‌کند.',
        descriptionEn: 'Show the current state instead of stale data. In the ready state, the React component renders nothing.'},
      {name: 'onRetry / retryLabel', values: '() => void / string',
        description: 'اگر خطا با درخواست دوباره قابل بازیابی است، تابع تلاش مجدد بدهید؛ این تابع رفتار دریافت داده را در برنامه اجرا می‌کند.',
        descriptionEn: 'If another request could resolve the error, supply a retry callback that fetches the data again in your app.'},
    ],
    accessibility: <>عنوان وضعیت متنی است و دکمهٔ تلاش مجدد فقط برای خطای قابل بازیابی نمایش داده می‌شود. اگر آن دکمه با شروع بارگیری حذف می‌شود، فوکوس را به مقصد مناسب منتقل کنید.</>,
  },
  'error-summary': {
    usage: 'بعد از اعتبارسنجی فرم، خطاها را در یک جا نشان دهید. هر خطای مربوط به فیلد باید راهی برای رفتن مستقیم به همان فیلد داشته باشد.',
    example: example(ErrorSummaryDemo, ErrorSummaryReact, ErrorSummaryAngular,
      ErrorSummaryDemoEnglish, ErrorSummaryReactEnglish, ErrorSummaryAngularEnglish),
    api: [
      {name: 'errors / heading', values: 'readonly BaftErrorSummaryItem[] / string',
        description: 'برای هر خطا پیام روشن بنویسید و در صورت امکان شناسهٔ کنترل مقصد را با fieldId مشخص کنید.',
        descriptionEn: 'Write a clear message for each error. When possible, set fieldId to the ID of the affected control.'},
      {name: 'autoFocus', values: 'boolean',
        description: 'در صورت نیاز، هنگام ظاهر شدن خلاصه بعد از ارسال ناموفق فرم، فوکوس را به آن منتقل کنید.',
        descriptionEn: 'Optionally move focus to the summary when it appears after an unsuccessful form submission.'},
    ],
    accessibility: <>خلاصه وجود خطاها را اعلام می‌کند. دکمهٔ هر خطای دارای شناسه، فوکوس را به کنترل خطادار می‌برد؛ توضیح خطا را کنار همان کنترل هم نگه دارید.</>,
  },
  notification: {
    usage: 'اعلان کوتاه را برای بازخورد یک عمل یا خبر قابل چشم‌پوشی به کار ببرید. برای پیام‌هایی که باید بلافاصله خوانده شوند، فقط به ظاهرشدن یک اعلان تکی تکیه نکنید.',
    example: example(NotificationDemo, NotificationReact, NotificationAngular,
      NotificationDemoEnglish, NotificationReactEnglish, NotificationAngularEnglish),
    api: [
      {name: 'item / dismissLabel', values: 'ToastMessage / string',
        description: 'متن، نوع و در صورت نیاز عنوان و عمل اعلان را بدهید. نام دکمهٔ بستن را متناسب با کاربرد انتخاب کنید.',
        descriptionEn: 'Supply the notification text and type, with an optional title and action. Give the dismiss button a label that fits the context.'},
      {name: 'onDismiss / onAction', values: 'callbacks',
        description: 'بستن اعلان و اجرای عمل اختیاری را در برنامه مدیریت کنید.',
        descriptionEn: 'Handle dismissal and the optional notification action in your app.'},
    ],
    accessibility: <>عنوان و متن باید بدون رنگ هم معنی‌دار باشند. در حالت کنتراست بالای سیستم، کادر اعلان و نشان فوکوس دکمهٔ بستن با رنگ‌های سیستم دیده می‌شوند. اعلان تکی ناحیهٔ زنده نیست؛ از جایگاه اعلان یا پیام وضعیت مناسب استفاده کنید. اگر بستن، کنترل دارای فوکوس را حذف می‌کند، فوکوس را به یک کنترل مرتبط برگردانید.</>,
  },
  'notification-outlet': {
    usage: 'جایگاه اعلان‌ها چند پیام را از یک صف نمایش می‌دهد. در نمونه فقط از صف محلی استفاده می‌شود و اعلان‌های دیگر صفحه تغییری نمی‌کنند.',
    example: example(NotificationOutletDemo, NotificationOutletReact, NotificationOutletAngular,
      NotificationOutletDemoEnglish, NotificationOutletReactEnglish, NotificationOutletAngularEnglish),
    api: [
      {name: 'queue / dismissLabel', values: 'ToastQueue / string',
        description: 'در React صف را به جایگاه بدهید. Angular صف را از تزریق وابستگی می‌گیرد. برچسب دکمهٔ بستن اعلان قابل تنظیم است.',
        descriptionEn: 'In React, pass the queue to the outlet. Angular injects it. You can customize the label of the dismiss button.'},
      {name: 'notify / dismiss / clear', values: 'ToastQueue methods',
        description: 'صف، افزودن، بستن و پاک‌کردن پیام‌ها را مدیریت می‌کند. برای پیام ماندگار duration را صفر بگذارید.',
        descriptionEn: 'Use the queue to add, dismiss or clear notifications. Set duration to 0 to keep a notification visible until dismissed.'},
    ],
    accessibility: <>جایگاه، افزوده‌شدن پیام‌ها را با اولویت معمول اعلام می‌کند و به‌خودی‌خود فوکوس نمی‌گیرد. اگر نشانگر یا فوکوس روی اعلان زمان‌دار باشد، زمان آن متوقف می‌شود. پس از خروج هر دو، فقط زمان باقی‌مانده ادامه پیدا می‌کند. برای حذف دستی اعلانِ دارای فوکوس، مقصد جایگزین داشته باشید.</>,
  },
  drawer: drawerGuide,
  popover: popoverGuide,
  'filter-bar': filterBarGuide,
  dialog: {
    usage: 'برای کاری که باید پیش از ادامه در یک پنجره انجام شود از دیالوگ استفاده کنید. برنامه هنگام درخواست بستن، نمونه را از صفحه برمی‌دارد.',
    example: example(DialogDemo, DialogReact, DialogAngular,
      DialogDemoEnglish, DialogReactEnglish, DialogAngularEnglish),
    api: [
      {name: 'title / children', values: 'string / ReactNode',
        description: 'عنوان روشن و محتوای پنجره را بدهید. رندر کامپوننت، پنجره را باز می‌کند.',
        descriptionEn: 'Provide a clear title and the dialog content. Rendering the component opens the dialog.'},
      {name: 'onDismiss / showClose / closeLabel', values: 'callback / boolean / string',
        description: 'به درخواست بستن پاسخ دهید و در صورت نیاز دکمهٔ بستن پیش‌فرض را جایگزین کنید.',
        descriptionEn: 'Handle requests to close the dialog. You can replace the default close button if needed.'},
    ],
    accessibility: <>{dialogKeyboard} برای پنجره‌ای با دکمهٔ بستن سفارشی هم یک راه روشن برای خروج بگذارید.</>,
  },
  'message-box': {
    usage: 'برای پیامی کوتاه که کاربر باید آن را ببیند یا به آن پاسخ دهد، از پنجرهٔ پیام استفاده کنید. پیام غیرضروری بهتر است به‌صورت اعلان یا متن درون صفحه نمایش داده شود.',
    example: example(MessageBoxDemo, MessageBoxReact, MessageBoxAngular,
      MessageBoxDemoEnglish, MessageBoxReactEnglish, MessageBoxAngularEnglish),
    api: [
      {name: 'title / message / actions', values: 'string / string / readonly MessageAction[]',
        description: 'برای هر انتخاب، متن دکمه و مقدار نتیجه را مشخص کنید. بدون انتخاب سفارشی، دکمهٔ تأیید نشان داده می‌شود.',
        descriptionEn: 'Give each choice a button label and a result value. Without custom choices, the dialog shows a confirmation button.'},
      {name: 'onResult', values: '(value: string | null) => void',
        description: 'با انتخاب دکمه مقدار آن و با بستن بدون انتخاب مقدار null را دریافت می‌کنید.',
        descriptionEn: 'Receives the chosen button’s value or null if the dialog closes without a selection.'},
    ],
    accessibility: <>{dialogKeyboard} نام دکمه باید نتیجهٔ انتخاب را روشن کند.</>,
  },
  'confirm-dialog': {
    usage: 'برای تصمیمی که نتیجهٔ مهم دارد، موضوع و پیامد آن را پیش از تأیید توضیح دهید. انصراف باید کاربر را بدون اجرای عملیات به همان صفحه برگرداند.',
    example: example(ConfirmDialogDemo, ConfirmDialogReact, ConfirmDialogAngular,
      ConfirmDialogDemoEnglish, ConfirmDialogReactEnglish, ConfirmDialogAngularEnglish),
    api: [
      {name: 'data', values: 'ConfirmDialogData',
        description: 'عنوان، پیام، متن دو دکمه و در صورت نیاز جزئیات تغییر قیمت یا کد را بدهید.',
        descriptionEn: 'Provide the title, message and both button labels. Include details of a price or code change if needed.'},
      {name: 'onResult', values: '(confirmed: boolean) => void',
        description: 'تأیید مقدار true و انصراف یا بستن مقدار false می‌دهد. اجرای تصمیم بر عهدهٔ برنامه است.',
        descriptionEn: 'Receives true on confirmation and false on cancellation or dismissal. Your app carries out the decision.'},
    ],
    accessibility: <>{dialogKeyboard} برای گزینهٔ تأیید نام مشخصی مثل «حذف پیش‌نویس» بگذارید تا کاربر برای فهم عمل به رنگ دکمه متکی نباشد.</>,
  },
  'notification-details-dialog': {
    usage: 'وقتی متن اعلان به زمینه یا توضیح بیشتری نیاز دارد، جزئیات آن را در پنجره‌ای که کاربر خودش باز می‌کند نشان دهید.',
    example: example(NotificationDetailsDialogDemo, NotificationDetailsDialogReact, NotificationDetailsDialogAngular,
      NotificationDetailsDialogDemoEnglish, NotificationDetailsDialogReactEnglish, NotificationDetailsDialogAngularEnglish),
    api: [
      {name: 'item / closeLabel / targetLabel', values: 'NotificationItem / string / string',
        description: 'عنوان، متن، زمان و در صورت نیاز مقصد را بدهید. متن دکمه‌های بستن و رفتن به بخش مرتبط قابل تنظیم است.',
        descriptionEn: 'Provide the title, text, time and optional destination. Customize the labels for closing the dialog and opening the related section.'},
      {name: 'onDismiss / onNavigate', values: 'callbacks',
        description: 'بستن و رفتن به بخش مرتبط را مدیریت کنید؛ نمونه به نشانی خارجی نمی‌رود.',
        descriptionEn: 'Handle dismissal and navigation to the related section. The example does not open an external URL.'},
    ],
    accessibility: <>{dialogKeyboard} عنوان اعلان نام پنجره است و دکمهٔ رفتن به مقصد باید به‌روشنی بگوید چه بخشی را باز می‌کند.</>,
  },
  'setup-prerequisite-dialog': {
    usage: 'اگر کاری بدون تکمیل یک مرحله شروع نمی‌شود، پیش‌نیاز را توضیح دهید و راه ادامه یا موکول‌کردن آن به بعد را نشان دهید.',
    example: example(SetupPrerequisiteDialogDemo, SetupPrerequisiteDialogReact, SetupPrerequisiteDialogAngular,
      SetupPrerequisiteDialogDemoEnglish, SetupPrerequisiteDialogReactEnglish, SetupPrerequisiteDialogAngularEnglish),
    api: [
      {name: 'title / detail / requiredStep', values: 'string / string / string',
        description: 'مرحلهٔ لازم و دلیل نیاز به آن را مشخص کنید.',
        descriptionEn: 'Identify the required step and explain why it is necessary.'},
      {name: 'onDismiss / onSetup', values: 'callbacks',
        description: 'بستن یا شناسهٔ مرحلهٔ انتخاب‌شده را دریافت کنید. برنامه تصمیم می‌گیرد مرحله را کجا باز کند.',
        descriptionEn: 'Handle dismissal or receive the ID of the selected step. Your app decides where to open that step.'},
    ],
    accessibility: <>{dialogKeyboard} توضیح دهید چه چیزی ناقص است و رفتن به راه‌اندازی چه کاری انجام می‌دهد.</>,
  },
  'select-public-product-dialog': {
    usage: 'در یک کاتالوگ گروه‌بندی‌شده، ابتدا تأمین‌کننده و بعد محصول را انتخاب کنید. این نمونه فقط از دادهٔ محلی استفاده می‌کند.',
    example: example(SelectPublicProductDialogDemo, SelectPublicProductDialogReact, SelectPublicProductDialogAngular,
      SelectPublicProductDialogDemoEnglish, SelectPublicProductDialogReactEnglish, SelectPublicProductDialogAngularEnglish),
    frameworkApi: publicProductPickerApi,
    accessibility: <>{dialogKeyboard} فیلدهای جست‌وجو برچسب دارند و گزینه‌ها با صفحه‌کلید قابل انتخاب‌اند؛ نتیجهٔ خالی یا خطا هم با متن توضیح داده می‌شود.</>,
  },
} satisfies Record<FeedbackGuideId, ComponentGuide>;

export default function FeedbackGuide({id}: {id: FeedbackGuideId}) {
  return <DocsComponentGuide guide={guides[id]} />;
}
