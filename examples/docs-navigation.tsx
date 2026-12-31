import {useLayoutEffect, useState, type ComponentType} from 'react';
import {newNavigationGuides} from './docs-new-components';
import {pageOutlineGuide} from './docs-outline-band';
import {commandGuide} from './docs-schedule-command';
import {treeSelectGuide} from './docs-filter-tree';
import {actionMenuGuide} from './docs-action-inline';
import {extraGuides} from './docs-extra';
import {createPortal} from 'react-dom';
import type {CatalogComponent} from './component-catalog';
import {DocsComponentGuide, type ComponentGuide} from './docs-component-guide';
import {TabsDemo} from './docs-navigation/tabs';
import TabsReact from './docs-navigation/tabs.tsx?raw';
import TabsAngular from './docs-navigation/tabs.component.ts?raw';
import {TabsDemo as TabsDemoEnglish} from './docs-navigation/tabs.en';
import TabsReactEnglish from './docs-navigation/tabs.en.tsx?raw';
import TabsAngularEnglish from './docs-navigation/tabs.en.component.ts?raw';
import {StepbarDemo} from './docs-navigation/stepbar';
import StepbarReact from './docs-navigation/stepbar.tsx?raw';
import StepbarAngular from './docs-navigation/stepbar.component.ts?raw';
import {StepbarDemo as StepbarDemoEnglish} from './docs-navigation/stepbar.en';
import StepbarReactEnglish from './docs-navigation/stepbar.en.tsx?raw';
import StepbarAngularEnglish from './docs-navigation/stepbar.en.component.ts?raw';
import {BreadcrumbDemo} from './docs-navigation/breadcrumb';
import BreadcrumbReact from './docs-navigation/breadcrumb.tsx?raw';
import BreadcrumbAngular from './docs-navigation/breadcrumb.component.ts?raw';
import {BreadcrumbDemo as BreadcrumbDemoEnglish} from './docs-navigation/breadcrumb.en';
import BreadcrumbReactEnglish from './docs-navigation/breadcrumb.en.tsx?raw';
import BreadcrumbAngularEnglish from './docs-navigation/breadcrumb.en.component.ts?raw';
import {MenuDemo} from './docs-navigation/menu';
import MenuReact from './docs-navigation/menu.tsx?raw';
import MenuAngular from './docs-navigation/menu.component.ts?raw';
import {MenuDemo as MenuDemoEnglish} from './docs-navigation/menu.en';
import MenuReactEnglish from './docs-navigation/menu.en.tsx?raw';
import MenuAngularEnglish from './docs-navigation/menu.en.component.ts?raw';
import {CartMenuDemo} from './docs-navigation/cart-menu';
import CartMenuReact from './docs-navigation/cart-menu.tsx?raw';
import CartMenuAngular from './docs-navigation/cart-menu.component.ts?raw';
import {CartMenuDemo as CartMenuDemoEnglish} from './docs-navigation/cart-menu.en';
import CartMenuReactEnglish from './docs-navigation/cart-menu.en.tsx?raw';
import CartMenuAngularEnglish from './docs-navigation/cart-menu.en.component.ts?raw';
import {QuickAccessMenuDemo} from './docs-navigation/quick-access-menu';
import QuickAccessMenuReact from './docs-navigation/quick-access-menu.tsx?raw';
import QuickAccessMenuAngular from './docs-navigation/quick-access-menu.component.ts?raw';
import {QuickAccessMenuDemo as QuickAccessMenuDemoEnglish} from './docs-navigation/quick-access-menu.en';
import QuickAccessMenuReactEnglish from './docs-navigation/quick-access-menu.en.tsx?raw';
import QuickAccessMenuAngularEnglish from './docs-navigation/quick-access-menu.en.component.ts?raw';
import {NotificationMenuDemo} from './docs-navigation/notification-menu';
import NotificationMenuReact from './docs-navigation/notification-menu.tsx?raw';
import NotificationMenuAngular from './docs-navigation/notification-menu.component.ts?raw';
import {NotificationMenuDemo as NotificationMenuDemoEnglish} from './docs-navigation/notification-menu.en';
import NotificationMenuReactEnglish from './docs-navigation/notification-menu.en.tsx?raw';
import NotificationMenuAngularEnglish from './docs-navigation/notification-menu.en.component.ts?raw';
import {GlobalSearchDemo} from './docs-navigation/global-search';
import GlobalSearchReact from './docs-navigation/global-search.tsx?raw';
import GlobalSearchAngular from './docs-navigation/global-search.component.ts?raw';
import {GlobalSearchDemo as GlobalSearchDemoEnglish} from './docs-navigation/global-search.en';
import GlobalSearchReactEnglish from './docs-navigation/global-search.en.tsx?raw';
import GlobalSearchAngularEnglish from './docs-navigation/global-search.en.component.ts?raw';
import {SmartGuideAssistantDemo} from './docs-navigation/smart-guide-assistant';
import SmartGuideAssistantReact from './docs-navigation/smart-guide-assistant.tsx?raw';
import SmartGuideAssistantAngular from './docs-navigation/smart-guide-assistant.component.ts?raw';
import {SmartGuideAssistantDemo as SmartGuideAssistantDemoEnglish} from './docs-navigation/smart-guide-assistant.en';
import SmartGuideAssistantReactEnglish from './docs-navigation/smart-guide-assistant.en.tsx?raw';
import SmartGuideAssistantAngularEnglish from './docs-navigation/smart-guide-assistant.en.component.ts?raw';
import {WorkspaceMenuDemo} from './docs-navigation/workspace-menu';
import WorkspaceMenuReact from './docs-navigation/workspace-menu.tsx?raw';
import WorkspaceMenuAngular from './docs-navigation/workspace-menu.component.ts?raw';
import {WorkspaceMenuDemo as WorkspaceMenuDemoEnglish} from './docs-navigation/workspace-menu.en';
import WorkspaceMenuReactEnglish from './docs-navigation/workspace-menu.en.tsx?raw';
import WorkspaceMenuAngularEnglish from './docs-navigation/workspace-menu.en.component.ts?raw';
import {ThemeToggleDemo} from './docs-navigation/theme-toggle';
import ThemeToggleReact from './docs-navigation/theme-toggle.tsx?raw';
import ThemeToggleAngular from './docs-navigation/theme-toggle.component.ts?raw';
import {ThemeToggleDemo as ThemeToggleDemoEnglish} from './docs-navigation/theme-toggle.en';
import ThemeToggleReactEnglish from './docs-navigation/theme-toggle.en.tsx?raw';
import ThemeToggleAngularEnglish from './docs-navigation/theme-toggle.en.component.ts?raw';
import {AppShellDemo} from './docs-navigation/app-shell';
import AppShellReact from './docs-navigation/app-shell.tsx?raw';
import AppShellAngular from './docs-navigation/app-shell.component.ts?raw';
import {AppShellDemo as AppShellDemoEnglish} from './docs-navigation/app-shell.en';
import AppShellReactEnglish from './docs-navigation/app-shell.en.tsx?raw';
import AppShellAngularEnglish from './docs-navigation/app-shell.en.component.ts?raw';
import {PlatformAdminPageShellDemo} from './docs-navigation/platform-admin-page-shell';
import PlatformAdminPageShellReact from './docs-navigation/platform-admin-page-shell.tsx?raw';
import PlatformAdminPageShellAngular from './docs-navigation/platform-admin-page-shell.component.ts?raw';
import {PlatformAdminPageShellDemo as PlatformAdminPageShellDemoEnglish} from './docs-navigation/platform-admin-page-shell.en';
import PlatformAdminPageShellReactEnglish from './docs-navigation/platform-admin-page-shell.en.tsx?raw';
import PlatformAdminPageShellAngularEnglish from './docs-navigation/platform-admin-page-shell.en.component.ts?raw';

type NavigationGuideId = Extract<CatalogComponent, {category: 'navigation'}>['id'];

function example(Preview: ComponentType, react: string, angular: string,
  EnglishPreview: ComponentType, englishReact: string, englishAngular: string): ComponentGuide['example'] {
  return {
    preview: <div className="ref-docs-navigation-example" dir="rtl"><Preview /></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
    english: {
      preview: <div className="ref-docs-navigation-example" lang="en" dir="ltr"><EnglishPreview /></div>,
      snippets: [{framework: 'React', code: englishReact}, {framework: 'Angular', code: englishAngular}],
    },
  };
}

// An application shell owns a main landmark, so mount the example in a separate document.
function ShellPreviewEnglish() {
  return <ShellPreview english />;
}

function ShellPreview({english = false}: {english?: boolean}) {
  const title = english ? 'App shell example' : 'نمونهٔ پوستهٔ برنامه';
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const body = frame?.contentDocument?.body;
  useLayoutEffect(() => {
    if (!frame || !body) return;
    const resize = () => { frame.style.height = `${Math.ceil(body.getBoundingClientRect().height)}px`; };
    const observer = new ResizeObserver(resize);
    observer.observe(body);
    resize();
    return () => observer.disconnect();
  }, [frame, body]);

  const [source] = useState(() => {
    // Use the same resolved token and shell styles as the host (Vite tags in dev, links in the build).
    const styles = Array.from(document.head.querySelectorAll('style, link[rel="stylesheet"]'), node => node.outerHTML).join('');
    return `<!doctype html><html lang="${english ? 'en' : 'fa'}" dir="${english ? 'ltr' : 'rtl'}"><head><meta charset="utf-8"><title>${title}</title>
      ${styles}<style>body { margin: 0; } :focus-visible { outline-offset: -2px; }</style></head><body></body></html>`;
  });
  return <>
    <iframe className="ref-docs-shell-frame" title={title} srcDoc={source} onLoad={event => setFrame(event.currentTarget)} />
    {body && createPortal(english ? <AppShellDemoEnglish /> : <AppShellDemo />, body)}
  </>;
}

function Key({children}: {children: string}) {
  return <kbd lang="en" dir="ltr">{children}</kbd>;
}

const disclosureKeys = <>
  با <Key>Tab</Key> روی عنوان منو بروید. با <Key>Enter</Key> یا <Key>Space</Key> آن را باز و بسته کنید؛ پس از باز شدن،
  با <Key>Tab</Key> به کنترل‌های فعال بروید. این الگو با کلیدهای جهت‌نما جابه‌جا نمی‌شود و <Key>Escape</Key> آن را نمی‌بندد.
</>;

const guides = {
  'tree-select': treeSelectGuide,
  ...newNavigationGuides,
  'action-menu': actionMenuGuide,
  'command-palette': commandGuide,
  pagination: extraGuides.pagination,
  tabs: {
    usage: 'از زبانه‌ها برای جابه‌جایی میان نماهای یک موضوع استفاده کنید. تغییر زبانه محتوای همان صفحه را عوض می‌کند، نه مسیر آن را.',
    example: example(TabsDemo, TabsReact, TabsAngular,
      TabsDemoEnglish, TabsReactEnglish, TabsAngularEnglish),
    api: [
      {name: 'tabs / label / idPrefix', values: 'BaftTabItem[] / string / string',
        description: 'برچسب و محتوای زبانه‌ها، نام گروه و پیشوند یکتای اتصال هر زبانه به پنلش را بدهید.',
        descriptionEn: 'Supply the label and content of each tab, a name for the group and a unique ID prefix that links each tab to its panel.'},
      {name: 'selectedIndex / onSelectedIndexChange', values: 'number / callback',
        description: 'در حالت کنترل‌شده، شمارهٔ زبانهٔ فعال را در برنامه نگه دارید و با رویداد انتخاب به‌روز کنید.',
        descriptionEn: 'For controlled tabs, keep the active index in your app and update it when the selection changes.'},
    ],
    accessibility: <><Key>Tab</Key> روی زبانهٔ فعال می‌ایستد. در راست‌به‌چپ، <Key>ArrowLeft</Key> زبانهٔ بعدی و <Key>ArrowRight</Key> زبانهٔ قبلی را هم فوکوس می‌کنند و هم انتخاب؛
      در چپ‌به‌راست جهت برعکس است. حرکت از ابتدا و انتها می‌چرخد و زبانهٔ غیرفعال رد می‌شود. <Key>Home</Key> و <Key>End</Key> به اولین و آخرین زبانهٔ فعال می‌روند. <Key>Tab</Key> بعدی وارد پنل می‌شود.</>,
  },
  stepbar: {
    usage: 'نوار مراحل جای فعلی کاربر را در یک فرایند نشان می‌دهد. اعتبارسنجی و علامت‌دادن مراحل تکمیل‌شده بر عهدهٔ برنامهٔ میزبان است.',
    example: example(StepbarDemo, StepbarReact, StepbarAngular,
      StepbarDemoEnglish, StepbarReactEnglish, StepbarAngularEnglish),
    api: [
      {name: 'steps / linear', values: 'BaftStep[] / boolean',
        description: 'مرحله‌های تکمیل‌شده و غیرفعال را مشخص کنید. در حالت خطی، مرحله‌های بعد از نخستین مرحلهٔ ناتمام و قابل انتخاب، در مسیر پیش‌رو قفل می‌شوند.',
        descriptionEn: 'Mark completed and disabled steps. In linear mode, users cannot advance beyond the first incomplete step they can select.'},
      {name: 'selectedIndex / onSelectedIndexChange', values: 'number / callback',
        description: 'مرحلهٔ جاری از مدل برنامه خوانده می‌شود. درخواست جابه‌جایی را در برنامه پردازش کنید.',
        descriptionEn: 'The current step comes from your application state. Handle requests to change steps in your app.'},
    ],
    accessibility: <>مراحل دکمه‌اند: با <Key>Tab</Key> بین مرحله‌های قابل انتخاب حرکت کنید و با <Key>Enter</Key> یا <Key>Space</Key> یکی را انتخاب کنید. مرحله‌های غیرفعال از ترتیب فوکوس رد می‌شوند و مرحلهٔ جاری با <code dir="ltr">aria-current="step"</code> مشخص است.</>,
  },
  'page-outline': pageOutlineGuide,
  breadcrumb: {
    usage: 'مسیر صفحه به کاربر می‌گوید کجاست و از کدام پیوند می‌تواند به سطح بالاتر برگردد. در نمونه، انتخاب پیوند فقط نام مقصد را نشان می‌دهد.',
    example: example(BreadcrumbDemo, BreadcrumbReact, BreadcrumbAngular,
      BreadcrumbDemoEnglish, BreadcrumbReactEnglish, BreadcrumbAngularEnglish),
    api: [
      {name: 'items / label', values: 'BaftBreadcrumbItem[] / string',
        description: 'سطوح مسیر را از کلی به جزئی و با نام قابل فهم در یک ناحیهٔ ناوبری مشخص کنید.',
        descriptionEn: 'List the path from the most general level to the most specific. Give the navigation region a clear name.'},
      {name: 'clickableLastItem / onItemClick', values: 'boolean / callback',
        description: 'به‌طور پیش‌فرض آخرین بخش متن است. اگر مسیریاب دارید، فعال‌شدن پیوند را با رفتار عادی پیوند هماهنگ کنید.',
        descriptionEn: 'The last item is plain text by default. If you use a router, preserve normal link behavior when handling activation.'},
    ],
    accessibility: <>با <Key>Tab</Key> بین پیوندها جابه‌جا شوید و با <Key>Enter</Key> یکی را باز کنید. جداکننده‌ها به فناوری کمکی اعلام نمی‌شوند. بخش جاری به‌طور پیش‌فرض پیوند نیست و <code dir="ltr">aria-current="page"</code> دارد.</>,
  },
  menu: {
    usage: 'پیوندهای اصلی را افقی بچینید یا در منوی کناری از گروه‌ها و زیرگروه‌های بازشونده استفاده کنید. از فهرست «نمایش منو» می‌توانید هر سه حالت را امتحان کنید.',
    example: example(MenuDemo, MenuReact, MenuAngular,
      MenuDemoEnglish, MenuReactEnglish, MenuAngularEnglish),
    api: [
      {name: 'label / orientation', values: 'string / vertical | horizontal',
        description: 'نام ناحیهٔ ناوبری و چیدمان پیوندهای اصلی را مشخص کنید؛ گروه‌ها همیشه عمودی‌اند.',
        descriptionEn: 'Name the navigation region and set the layout of the main links. Groups always stack vertically.'},
      {name: 'links / groups', values: 'BaftMenuLink[] / BaftMenuGroup[]',
        description: 'هر گروه می‌تواند پیوند و زیرگروه (groups) داشته باشد. badge شمارنده یا متن تکمیلی پیوند یا گروه و defaultOpen وضعیت اولیهٔ گروه است.',
        descriptionEn: 'Each group can contain links and nested groups. Use badge for a count or extra text on a link or group, and defaultOpen for the initial state of a group.'},
      {name: 'mode', values: 'open | icons | closed',
        description: 'باز: آیکن و متن؛ فقط آیکن: نمایش فشرده؛ بسته: پنهان از صفحه و ترتیب Tab. کنترل تغییر حالت را بیرون منو بگذارید.',
        descriptionEn: 'Use “open” for icons and text, “icons” for a compact view, or “closed” to hide the menu and remove it from the tab order. Keep the mode control outside the menu.'},
      {name: 'icon / baftMenuIcons', values: 'SVG path / collection',
        description: 'برای هر پیوند یا گروه یکی از آیکن‌های آماده یا مسیر SVG سفارشی در شبکهٔ ۲۴×۲۴ را بدهید. حالت فقط آیکن برای موارد بدون آیکن، نشانهٔ پیش‌فرض دارد.',
        descriptionEn: 'Give each link or group a built-in icon or a custom SVG path on a 24 × 24 grid. Icon-only mode provides a fallback for items without an icon.'},
      {name: 'currentHref / sectionHref', values: 'string',
        description: 'با تغییر صفحهٔ جاری، گروه‌های مسیر آن باز می‌شوند. فقط خود پیوند با aria-current مشخص می‌شود و وضعیت بقیهٔ شاخه‌ها تغییری نمی‌کند.',
        descriptionEn: 'When the current page changes, its ancestor groups open. Only the current link gets aria-current. Other branches keep their state.'},
      {name: 'onLinkClick / linkClick', values: 'React callback / Angular output',
        description: 'در صورت نیاز به مسیریاب برنامه، پیوند و رویداد کلیک اصلی آن را دریافت کنید.',
        descriptionEn: 'Receive the link and its original click event to handle navigation with your app’s router.'},
    ],
    accessibility: <>{disclosureKeys} پیوندها با <Key>Enter</Key> باز می‌شوند. در حالت فقط آیکن، نام پیوند و گروه هنگام فوکوس دیده می‌شود و برای صفحه‌خوان هم باقی می‌ماند.</>,
  },
  'cart-menu': {
    usage: 'سبد را برای مرور سریع اقلام و اجرای عملیات مربوط به آن باز کنید. تعداد از جمع تعداد اقلام به دست می‌آید؛ مبلغ کل و عملیات خرید را برنامهٔ میزبان تعیین می‌کند.',
    example: example(CartMenuDemo, CartMenuReact, CartMenuAngular,
      CartMenuDemoEnglish, CartMenuReactEnglish, CartMenuAngularEnglish),
    api: [
      {name: 'items / total', values: 'CartMenuItem[] / string',
        description: 'نام، تعداد و قیمت نمایشی هر قلم را همراه مبلغ کل قالب‌بندی‌شده بدهید.',
        descriptionEn: 'Provide the name, quantity and display price for each item, along with the formatted cart total.'},
      {name: 'onRemove / onCheckout', values: 'callbacks',
        description: 'شناسهٔ قلم حذف‌شده یا درخواست مشاهدهٔ سبد را دریافت کنید؛ خود کامپوننت دادهٔ سبد را تغییر نمی‌دهد.',
        descriptionEn: 'Receive the ID of the item to remove or a request to view the cart. The component does not change the cart data.'},
    ],
    accessibility: <>{disclosureKeys} نام دسترس‌پذیر دکمهٔ حذف شامل نام همان قلم است. در نمونه، پس از حذف قلم، فوکوس به عنوان سبد برمی‌گردد تا روی دکمه‌ای که دیگر وجود ندارد نماند.</>,
  },
  'quick-access-menu': {
    usage: 'کارهای پرتکرار را در دسترسی سریع قرار دهید. مقصد قابل بازکردن پیوند است؛ عملی که در نمای فعلی انجام می‌شود دکمه است.',
    example: example(QuickAccessMenuDemo, QuickAccessMenuReact, QuickAccessMenuAngular,
      QuickAccessMenuDemoEnglish, QuickAccessMenuReactEnglish, QuickAccessMenuAngularEnglish),
    api: [
      {name: 'items', values: 'QuickAccessItem[]',
        description: 'با href یک پیوند بسازید و با disabled میان‌بر موقتاً ناموجود را غیرفعال کنید.',
        descriptionEn: 'Use href to create a link and disabled to mark a shortcut as temporarily unavailable.'},
      {name: 'onAction', values: '(item) => void',
        description: 'عملیات میان‌برِ بدون پیوند را در برنامه انجام دهید.',
        descriptionEn: 'Handle shortcuts without a link in your app.'},
    ],
    accessibility: <>{disclosureKeys} پیوند با <Key>Enter</Key> و دکمه با <Key>Enter</Key> یا <Key>Space</Key> فعال می‌شود. گزینهٔ غیرفعال در ترتیب فوکوس نیست.</>,
  },
  'notification-menu': {
    usage: 'اعلان‌های اخیر و شمار خوانده‌نشده‌ها را نشان دهید. انتخاب اعلان و ثبت خواندن همه، وضعیت را از طریق برنامهٔ میزبان تغییر می‌دهد.',
    example: example(NotificationMenuDemo, NotificationMenuReact, NotificationMenuAngular,
      NotificationMenuDemoEnglish, NotificationMenuReactEnglish, NotificationMenuAngularEnglish),
    api: [
      {name: 'items / unreadCount / loading', values: 'NotificationItem[] / number / boolean',
        description: 'شمار از اقلام خوانده‌نشده محاسبه می‌شود، مگر اینکه شمار کل جداگانه داده شود؛ بارگیری هم وضعیت جداگانه‌ای دارد.',
        descriptionEn: 'The menu counts unread items unless you supply a separate total. Set the loading state independently.'},
      {name: 'onSelectItem / onMarkAllRead', values: 'callbacks',
        description: 'آیتم انتخاب‌شده یا درخواست خواندن همه را بگیرید و فهرست ورودی را به‌روز کنید.',
        descriptionEn: 'Update the supplied list when the user selects a notification or asks to mark all notifications as read.'},
    ],
    accessibility: <>{disclosureKeys} خوانده‌نشده‌بودن اعلان علاوه بر شمار، در متن هر اعلان هم مشخص می‌شود. در نمونه، با «خواندن همه» خود دکمه حذف می‌شود و فوکوس به عنوان اعلان‌ها برمی‌گردد.</>,
  },
  'global-search': {
    usage: 'نتیجه‌های جست‌وجو را بر اساس نوع داده گروه‌بندی کنید. فیلتر، درخواست شبکه یا بازکردن نتیجه به برنامهٔ میزبان مربوط است؛ این نمونه فقط دادهٔ محلی دارد.',
    example: example(GlobalSearchDemo, GlobalSearchReact, GlobalSearchAngular,
      GlobalSearchDemoEnglish, GlobalSearchReactEnglish, GlobalSearchAngularEnglish),
    api: [
      {name: 'query / groups / loading', values: 'string / SearchGroup[] / boolean',
        description: 'متن جست‌وجو و گروه‌های حاصل را به کامپوننت بدهید. برای دادهٔ راه‌دور، وضعیت بارگیری را جدا نگه دارید.',
        descriptionEn: 'Provide the search text and grouped results. For remote searches, track loading separately.'},
      {name: 'open / onOpenChange', values: 'boolean / callback',
        description: 'باز بودن نتیجه‌ها را کنترل کنید؛ فوکوس و تایپ در ورودی درخواست بازشدن، و Escape و خروج فوکوس درخواست بسته‌شدن می‌دهند.',
        descriptionEn: 'Control whether results are visible. Focus or typing in the input requests that the panel open. Pressing Escape or leaving the search control requests that it close.'},
      {name: 'onQueryChange / onSelectResult', values: 'callbacks',
        description: 'رشتهٔ جدید یا نتیجهٔ انتخاب‌شده همراه شناسهٔ گروه را دریافت کنید.',
        descriptionEn: 'Receive the updated search text or the selected result and its group ID.'},
    ],
    accessibility: <>نتیجه‌ها با کلیدهای جهت‌نما انتخاب نمی‌شوند. از فیلد با <Key>Tab</Key> به دکمهٔ پاک‌کردن و سپس به دکمه‌های نتیجه بروید؛ با <Key>Enter</Key> یا <Key>Space</Key> دکمهٔ نتیجه را فعال کنید.
      <Key>Escape</Key> درخواست بستن نتیجه‌ها را می‌دهد. در نمونه، بستن با این کلید یا انتخاب یک نتیجه، فوکوس را به فیلد برمی‌گرداند.</>,
  },
  'smart-guide-assistant': {
    usage: 'از راهنما برای ارائهٔ کارهای پیشنهادی و معرفی مرحله‌به‌مرحلهٔ یک فرایند استفاده کنید. این نمونه محلی است و فرمانی به سرویس خارجی ارسال نمی‌شود.',
    example: example(SmartGuideAssistantDemo, SmartGuideAssistantReact, SmartGuideAssistantAngular,
      SmartGuideAssistantDemoEnglish, SmartGuideAssistantReactEnglish, SmartGuideAssistantAngularEnglish),
    api: [
      {name: 'open / actions / step', values: 'boolean / GuideAction[] / GuideStep',
        description: 'در حالت باز، یا گزینه‌های پیشنهادی یا یک مرحلهٔ مشخص را نشان دهید. ترتیب مراحل در برنامه نگه داشته می‌شود.',
        descriptionEn: 'When open, show either suggested actions or a specific step. Your app manages the step order.'},
      {name: 'onOpenChange / onNextStep / onSendCommand', values: 'callbacks',
        description: 'باز و بسته شدن، مرحلهٔ بعد و ثبت فرمان را در برنامه مدیریت کنید.',
        descriptionEn: 'Handle opening and closing the guide, advancing to the next step and submitting commands in your app.'},
    ],
    accessibility: <>با <Key>Enter</Key> یا <Key>Space</Key> راهنما را باز کنید، با <Key>Tab</Key> به دکمهٔ بستن یا کنترل‌های داخل آن بروید و با <Key>Enter</Key> در فیلد فرمانِ پر، آن را ثبت کنید.
      پنل مودال نیست؛ فوکوس را به دام نمی‌اندازد و میان‌بر <Key>Escape</Key> ندارد. در نمونه، دکمهٔ «بستن» فوکوس را به دکمهٔ بازکننده برمی‌گرداند.</>,
  },
  'workspace-menu': {
    usage: 'این کامپوننت یک منوی آماده نیست. دور گزینه‌های وابسته به دسترسی قرار می‌گیرد و محتوای غیرمجاز را از رابط حذف می‌کند؛ کنترل واقعی دسترسی باید خارج از رابط هم اعمال شود.',
    example: example(WorkspaceMenuDemo, WorkspaceMenuReact, WorkspaceMenuAngular,
      WorkspaceMenuDemoEnglish, WorkspaceMenuReactEnglish, WorkspaceMenuAngularEnglish),
    api: [
      {name: 'allowed / children', values: 'boolean / ReactNode',
        description: 'در React محتوای غیرمجاز رندر نمی‌شود. در Angular، دستور appWorkspaceMenu آن را با display: none پنهان می‌کند، اما عنصر در DOM می‌ماند.',
        descriptionEn: 'React omits unauthorized content. The Angular appWorkspaceMenu directive hides it with display: none but keeps the element in the DOM.'},
    ],
    accessibility: <>با <Key>Tab</Key> فقط به کنترل‌های نمایش‌داده‌شده می‌رسید. قطعهٔ شرطی نه توقف فوکوس اضافه می‌کند، نه میان‌بر جهت‌نما؛ کلید فعال‌سازی به نوع پیوند یا دکمهٔ داخل آن بستگی دارد.</>,
  },
  'theme-toggle': {
    usage: 'سه گزینهٔ روشن، تیره و مطابق سیستم را مستقیم انتخاب کنید. نمونه فقط ظاهر خودش را عوض می‌کند؛ برای تغییر ظاهر کل سایت از کنترل هدر استفاده کنید.',
    example: example(ThemeToggleDemo, ThemeToggleReact, ThemeToggleAngular,
      ThemeToggleDemoEnglish, ThemeToggleReactEnglish, ThemeToggleAngularEnglish),
    api: [
      {name: 'value / modelValue', values: 'light | dark | system',
        description: 'ترجیح کاربر؛ مقدار system را جدا از تم اعمال‌شده نگه دارید.',
        descriptionEn: 'Keep the user’s preference separate from the active theme so that “system” remains a distinct choice.'},
      {name: 'onValueChange / valueChange / update:modelValue', values: 'event',
        description: 'ترجیح انتخاب‌شده را دریافت کنید. BaftAppShell تم را اعمال می‌کند؛ برای استفادهٔ مستقل، اعمال و ذخیرهٔ تم با برنامهٔ میزبان است.',
        descriptionEn: 'Receive the selected preference. BaftAppShell applies the theme. When using the toggle on its own, your app applies and saves the preference.'},
      {name: 'label / labels', values: 'string / BaftThemeModeLabels',
        description: 'نام گروه و نام هریک از گزینه‌ها برای نمایش یا ترجمه.',
        descriptionEn: 'Set or translate the group name and the label for each choice.'},
      {name: 'iconsOnly / disabled', values: 'boolean',
        description: 'نمایش فشردهٔ آیکن‌ها یا غیرفعال کردن گروه؛ نام گزینه‌ها در حالت آیکن برای صفحه‌خوان باقی می‌ماند.',
        descriptionEn: 'Show a compact row of icons or disable the group. In icon-only mode, screen readers can still read the option names.'},
    ],
    accessibility: <>با <Key>Tab</Key> به گزینهٔ انتخاب‌شده بروید و با کلیدهای جهت بین گزینه‌ها جابه‌جا شوید.</>,
  },
  'app-shell': {
    usage: 'پوستهٔ برنامه، ناوبری اصلی، نوار بالا و محتوای مسیر جاری را کنار هم قرار می‌دهد. در نمونه می‌توانید بخش جاری را عوض کنید، بدون اینکه صفحهٔ مستندات تغییر کند.',
    example: example(ShellPreview, AppShellReact, AppShellAngular,
      ShellPreviewEnglish, AppShellReactEnglish, AppShellAngularEnglish),
    api: [
      {name: 'groups / currentRoute', values: 'BaftShellGroup[] / string',
        description: 'پیوندها را گروه‌بندی کنید و نشانی دقیق مسیر جاری را بدهید تا پیوند مناسب به‌عنوان صفحهٔ جاری مشخص شود.',
        descriptionEn: 'Group the links and supply the exact current route so the shell can mark the matching link as the current page.'},
      {name: 'collapsibleNavigation / navigationModeLabels', values: 'boolean / Record<BaftMenuMode, string>',
        description: 'کنترل سه‌حالتهٔ منوی کناری را فعال کنید. در دسکتاپ کنترل در سربرگ و در موبایل کنار دکمهٔ ناوبری است؛ عنوان کنترل‌ها قابل ترجمه است.',
        descriptionEn: 'Enable the three-mode sidebar control. It appears in the header on desktop and beside the navigation button on mobile. You can translate the control labels.'},
      {name: 'desktopNavigationControl', values: 'header | sidebar (React)',
        description: 'با sidebar، کنترل سه‌حالتهٔ دسکتاپ به پایین منوی کناری منتقل می‌شود و بعد از بستن منو در نوار باریک باقی می‌ماند. پیش‌فرض header است.',
        descriptionEn: 'Defaults to “header”. Set it to “sidebar” to move the desktop mode control to the bottom of the sidebar. It stays in a narrow strip when the menu closes.'},
      {name: 'brand / toolbar / children', values: 'ReactNode',
        description: 'نشان، کنترل‌های نوار بالا و محتوای هر مسیر را از برنامه وارد کنید.',
        descriptionEn: 'Supply your app’s branding, toolbar controls and content for each route.'},
      {name: 'theme / onThemeChange', values: 'light | dark | system / callback',
        description: 'تم پوسته را کنترل کنید. در حالت system پوسته با تغییر تنظیمات سیستم، تم را به‌روز می‌کند.',
        descriptionEn: 'Control the shell theme. In “system” mode, the shell updates the theme when the system preference changes.'},
    ],
    accessibility: <>پیوند «رفتن به محتوا» با <Key>Tab</Key> در دسترس است و هنگام فوکوس دیده می‌شود و با <Key>Enter</Key> از سربرگ و ناوبری عبور می‌کند.
      در عرض کم، دکمهٔ ناوبری را با <Key>Enter</Key> یا <Key>Space</Key> باز کنید و با <Key>Tab</Key> به عنوان گروه‌ها و پیوندها بروید. <Key>Escape</Key> داخل ناوبریِ باز، آن را می‌بندد و فوکوس را به دکمهٔ ناوبری برمی‌گرداند.</>,
  },
  'platform-admin-page-shell': {
    usage: 'از این پوسته درون محتوای یک مسیر مدیریتی استفاده کنید. عنوان، توضیح و عملیات صفحه را کنار هم می‌چیند و جایگزین ناوبری اصلی برنامه نیست.',
    example: example(PlatformAdminPageShellDemo, PlatformAdminPageShellReact, PlatformAdminPageShellAngular,
      PlatformAdminPageShellDemoEnglish, PlatformAdminPageShellReactEnglish, PlatformAdminPageShellAngularEnglish),
    api: [
      {name: 'title / description / showHeader', values: 'string / string / boolean',
        description: 'نام و توضیح صفحه را مشخص کنید و در صورت داشتن عنوان بیرونی، سربرگ داخلی را با showHeader حذف کنید.',
        descriptionEn: 'Provide the page title and description. Set showHeader to false to omit the built-in header if the title already appears elsewhere.'},
      {name: 'actions / children', values: 'ReactNode',
        description: 'عملیات مربوط به همین صفحه و محتوای اصلی آن را وارد کنید.',
        descriptionEn: 'Provide the actions specific to this page and its main content.'},
    ],
    accessibility: <>پوسته فوکوس و میان‌بر اضافه نمی‌کند. با <Key>Tab</Key> به عملیات سربرگ و سپس کنترل‌های محتوا بروید. عنوان، نام عملیات و ترتیب کنترل‌ها را متناسب با کار همان صفحه انتخاب کنید.</>,
  },
} satisfies Record<NavigationGuideId, ComponentGuide>;

export default function NavigationGuide({id}: {id: NavigationGuideId}) {
  return <DocsComponentGuide guide={guides[id]} />;
}
