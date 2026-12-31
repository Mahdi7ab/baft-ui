import type {ComponentType} from 'react';
import type {CatalogComponent} from './component-catalog';
import {DocsComponentGuide, type ComponentGuide} from './docs-component-guide';
import {crudFormApi} from './docs-workflow-api';
import {kanbanGuide} from './docs-board-calendar';
import {filterBuilderGuide} from './docs-filter-tree';
import {pivotGuide} from './docs-pivot-diverging';
import {cohortGuide} from './docs-cohort-bump';
import {bulkActionBarGuide} from './docs-selection-highlights';
import AuditLog from './docs-data/audit-log-table';
import AuditLogReact from './docs-data/audit-log-table.tsx?raw';
import AuditLogAngular from './docs-data/audit-log-table.component.ts?raw';
import AuditLogEnglish from './docs-data/audit-log-table.en';
import AuditLogReactEnglish from './docs-data/audit-log-table.en.tsx?raw';
import AuditLogAngularEnglish from './docs-data/audit-log-table.en.component.ts?raw';
import CrudForm from './docs-data/crud-form';
import CrudFormReact from './docs-data/crud-form.tsx?raw';
import CrudFormAngular from './docs-data/crud-form.component.ts?raw';
import CrudFormEnglish from './docs-data/crud-form.en';
import CrudFormReactEnglish from './docs-data/crud-form.en.tsx?raw';
import CrudFormAngularEnglish from './docs-data/crud-form.en.component.ts?raw';
import CrudTable from './docs-data/crud-table';
import CrudTableReact from './docs-data/crud-table.tsx?raw';
import CrudTableAngular from './docs-data/crud-table.component.ts?raw';
import CrudTableEnglish from './docs-data/crud-table.en';
import CrudTableReactEnglish from './docs-data/crud-table.en.tsx?raw';
import CrudTableAngularEnglish from './docs-data/crud-table.en.component.ts?raw';
import CrudWizard from './docs-data/crud-wizard';
import CrudWizardReact from './docs-data/crud-wizard.tsx?raw';
import CrudWizardAngular from './docs-data/crud-wizard.component.ts?raw';
import CrudWizardEnglish from './docs-data/crud-wizard.en';
import CrudWizardReactEnglish from './docs-data/crud-wizard.en.tsx?raw';
import CrudWizardAngularEnglish from './docs-data/crud-wizard.en.component.ts?raw';
import DataGrid from './docs-data/data-grid';
import DataGridReact from './docs-data/data-grid.tsx?raw';
import DataGridAngular from './docs-data/data-grid.component.ts?raw';
import DataGridEnglish from './docs-data/data-grid.en';
import DataGridReactEnglish from './docs-data/data-grid.en.tsx?raw';
import DataGridAngularEnglish from './docs-data/data-grid.en.component.ts?raw';
import PriceTier from './docs-data/price-tier-display';
import PriceTierReact from './docs-data/price-tier-display.tsx?raw';
import PriceTierAngular from './docs-data/price-tier-display.component.ts?raw';
import PriceTierEnglish from './docs-data/price-tier-display.en';
import PriceTierReactEnglish from './docs-data/price-tier-display.en.tsx?raw';
import PriceTierAngularEnglish from './docs-data/price-tier-display.en.component.ts?raw';

type DataGuideId = Extract<CatalogComponent, {category: 'data'}>['id'];

function example(Preview: ComponentType, react: string, angular: string,
  EnglishPreview: ComponentType, englishReact: string, englishAngular: string): ComponentGuide['example'] {
  return {
    preview: <div className="ref-docs-data-example"><Preview /></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
    english: {
      preview: <div className="ref-docs-data-example" lang="en" dir="ltr"><EnglishPreview /></div>,
      snippets: [{framework: 'React', code: englishReact}, {framework: 'Angular', code: englishAngular}],
    },
  };
}

const guides = {
  'filter-builder': filterBuilderGuide,
  'pivot-table': pivotGuide,
  'cohort-table': cohortGuide,
  'bulk-action-bar': bulkActionBarGuide,
  'kanban-board': kanbanGuide,
  'data-grid': {
    usage: <>از گرید برای نمایش ردیف‌هایی استفاده کنید که کاربر می‌تواند آن‌ها را فیلتر یا مرتب کند. خالی بودن منبع با خالی بودن نتیجهٔ فیلتر فرق دارد:
      در حالت اول باید داده اضافه شود؛ در حالت دوم تغییر یا پاک کردن فیلتر کافی است.</>,
    example: example(DataGrid, DataGridReact, DataGridAngular,
      DataGridEnglish, DataGridReactEnglish, DataGridAngularEnglish),
    api: [
      {name: 'rows / columns / rowKey', values: 'T[] / DataGridColumn<T>[] / (row) => key',
        description: 'ردیف‌های منبع، ستون‌های قابل نمایش و کلید یکتای پایدار هر ردیف را مشخص کنید.',
        descriptionEn: 'Provide the source rows, the columns to display and a stable, unique key for each row.'},
      {name: 'query / onQueryChange', values: 'BaftGridQuery / callback',
        description: 'وضعیت فیلتر، مرتب‌سازی و صفحه را در برنامه نگه دارید. در حالت سمت کاربر، گرید خودش ردیف‌های ورودی را فیلتر می‌کند.',
        descriptionEn: 'Keep filters, sort order and pagination in application state. In client-side mode, the grid filters the supplied rows itself.'},
      {name: 'filterable / configurable', values: 'boolean / boolean',
        description: 'فیلتر و ستون‌ها را در نوار ابزار بالای گرید فعال کنید. پنل‌ها ابتدا بسته‌اند؛ بستن پنل فیلتر، فیلترهای فعال را تغییر نمی‌دهد.',
        descriptionEn: 'Enable Filter and Columns in the grid toolbar. Both panels start closed; closing Filter keeps any active values.'},
      {name: 'emptyText', values: 'string',
        description: 'در حالت بدون ردیفِ قابل نمایش استفاده می‌شود. متن پیام را با توجه به خالی بودن منبع یا فعال بودن فیلتر تعیین کنید.',
        descriptionEn: 'Shown when there are no rows to display. Use different messages for an empty source and a filter that matches no rows.'},
    ],
    accessibility: 'عنوان گرید و ستون‌ها را مشخص کنید. علت خالی بودن جدول و راه برگشت را با متن توضیح دهید؛ رنگ به‌تنهایی کافی نیست.',
  },
  'crud-table': {
    usage: 'از جدول مدیریت رکوردها برای یافتن، مرتب‌کردن و اجرای عملیات روی ردیف‌ها استفاده کنید. عملیات روی رکورد در برنامهٔ میزبان انجام می‌شود، نه در جدول.',
    example: example(CrudTable, CrudTableReact, CrudTableAngular,
      CrudTableEnglish, CrudTableReactEnglish, CrudTableAngularEnglish),
    api: [
      {name: 'rows / columns / rowKey', values: 'T[] / CrudColumn<T>[] / (row) => key',
        description: 'ستون‌ها دادهٔ قابل مشاهده و جست‌وجو را مشخص می‌کنند؛ هر رکورد کلید ثابت خودش را دارد.',
        descriptionEn: 'Columns define which data users can see and search. Give each record a stable key.'},
      {name: 'actions / onAction', values: 'CrudAction<T>[] / (id, row) => void',
        description: 'شناسهٔ عملیات و رکورد مربوط به آن را در برنامه دریافت کنید. امکان نمایش یا غیرفعال کردن هر عملیات برای هر ردیف وجود دارد.',
        descriptionEn: 'The handler receives the action ID and the target row. You can show, hide or disable each action per row.'},
      {name: 'locale', values: "'en' | 'fa' · default 'en'",
        description: 'زبان دکمه‌ها، پیام‌های جدول و راهنمای پیمایش را تعیین کنید. جهت متن را در میزبان با dir تنظیم کنید.',
        descriptionEn: 'Choose the language of table controls, messages and the scroll hint. Set the text direction on the host with dir.'},
    ],
    accessibility: 'برای ستون‌ها و عملیات نام قابل فهم انتخاب کنید. از دکمهٔ عنوان ستون برای مرتب‌سازی استفاده کنید؛ وضعیت ترتیب روی همان ستون مشخص می‌شود.',
  },
  'crud-form': {
    usage: <>برای ساخت یا ویرایش رکوردی که فیلدهایش در یک صفحه جا می‌گیرند، فرم را از تعریف فیلدها بسازید.
      در نمونه، «ذخیره» را بزنید تا خطاهای فرم یا مدل ثبت‌شده را ببینید؛ داده‌ای به سرور فرستاده نمی‌شود.</>,
    example: example(CrudForm, CrudFormReact, CrudFormAngular,
      CrudFormEnglish, CrudFormReactEnglish, CrudFormAngularEnglish),
    frameworkApi: crudFormApi(false),
    accessibility: 'عنوان هر فیلد و واحد داده را روشن بنویسید. متن خطا را کنار همان فیلد نگه دارید تا هم علت خطا و هم فیلد مربوط به آن مشخص باشند.',
  },
  'crud-wizard': {
    usage: <>وقتی رکورد چند بخش دارد، فیلدهای مرتبط را در یک مرحله قرار دهید. «بعدی» مرحلهٔ جاری را اعتبارسنجی می‌کند و «قبلی» به مرحلهٔ پیش برمی‌گردد.
      «ذخیره» همهٔ مرحله‌های قابل‌نمایش را بررسی می‌کند و اگر خطایی باشد به نخستین مرحلهٔ نامعتبر برمی‌گردد.</>,
    example: example(CrudWizard, CrudWizardReact, CrudWizardAngular,
      CrudWizardEnglish, CrudWizardReactEnglish, CrudWizardAngularEnglish),
    frameworkApi: crudFormApi(true),
    accessibility: 'عنوان مرحله را از روی فیلدهای همان مرحله انتخاب کنید. کاربر باید بتواند با صفحه‌کلید جلو و عقب برود و خطاهای متنی را در مرحلهٔ مربوط ببیند.',
  },
  'price-tier-display': {
    usage: 'وقتی قیمت هر واحد به تعداد سفارش وابسته است، آستانه و قیمت هر پله را کنار هم نمایش دهید. در نمونه به‌طور پیش‌فرض دو پله دیده می‌شود و می‌توانید هر سه را باز کنید.',
    example: example(PriceTier, PriceTierReact, PriceTierAngular,
      PriceTierEnglish, PriceTierReactEnglish, PriceTierAngularEnglish),
    api: [
      {name: 'tiers / limit', values: 'PriceTier[] / number',
        description: 'پله‌ها را از کمترین آستانه به بیشترین بدهید. limit فقط تعداد سطرهای قابل مشاهده را محدود می‌کند و قیمت سفارش را محاسبه نمی‌کند.',
        descriptionEn: 'Order tiers from the lowest quantity threshold to the highest. The limit only caps the number of visible rows; it does not calculate the order price.'},
      {name: 'unitName / formatPrice', values: 'string / (value) => string',
        description: 'واحد تعداد و واحد پول را جداگانه مشخص کنید؛ در نمونه به‌ترتیب بسته و تومان‌اند.',
        descriptionEn: 'Specify the quantity unit and currency separately. The example uses packs and tomans, respectively.'},
    ],
    accessibility: 'آستانه و قیمت در فهرست توصیفی جفت می‌شوند. واحد قیمت را با متن مشخص کنید و امکان دیدن پله‌های پنهان را در اختیار کاربر بگذارید.',
  },
  'audit-log-table': {
    usage: 'برای مرور سوابق فعالیت از جدول ممیزی استفاده کنید. داده‌های نمونه واقعی نیستند؛ ستون‌های تکمیلی را می‌توان برای بررسی دقیق‌تر نمایش داد.',
    example: example(AuditLog, AuditLogReact, AuditLogAngular,
      AuditLogEnglish, AuditLogReactEnglish, AuditLogAngularEnglish),
    api: [
      {name: 'entries', values: 'AuditLogEntry[]',
        description: 'عملیات، کاربر، زمان و نتیجه را از منبع سوابق به جدول بدهید. جدول خودش داده‌ای از سرور نمی‌گیرد.',
        descriptionEn: 'Supply the action, user, timestamp and outcome from your audit log. The table does not fetch records from a server.'},
      {name: 'managementMode / showLevel', values: 'boolean / boolean',
        description: 'اولی فضای کاری و نتیجه و دومی سطح رویداد را نمایش می‌دهد. حالت مدیریت فقط نمایش ستون‌ها را تغییر می‌دهد؛ کنترل دسترسی همچنان بر عهدهٔ برنامه است.',
        descriptionEn: 'Use managementMode to show the workspace and outcome, and showLevel to show the event level. Management mode only changes column visibility. Your app must still enforce access controls.'},
    ],
    accessibility: 'سطح و نتیجهٔ رویداد را با متن بخوانید، نه فقط با رنگ. اگر عرض کافی نیست، جدول را در ناحیه‌ای قابل اسکرول نگه دارید تا بقیهٔ صفحه جابه‌جا نشود.',
  },
} satisfies Record<DataGuideId, ComponentGuide>;

export default function DataGuide({id}: {id: DataGuideId}) {
  return <DocsComponentGuide guide={guides[id]} />;
}
