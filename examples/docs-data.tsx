import type {ComponentType} from 'react';
import type {CatalogComponent} from './component-catalog';
import {DocsComponentGuide, type ComponentGuide} from './docs-component-guide';
import AuditLog from './docs-data/audit-log-table';
import AuditLogReact from './docs-data/audit-log-table.tsx?raw';
import AuditLogAngular from './docs-data/audit-log-table.component.ts?raw';
import CrudForm from './docs-data/crud-form';
import CrudFormReact from './docs-data/crud-form.tsx?raw';
import CrudFormAngular from './docs-data/crud-form.component.ts?raw';
import CrudTable from './docs-data/crud-table';
import CrudTableReact from './docs-data/crud-table.tsx?raw';
import CrudTableAngular from './docs-data/crud-table.component.ts?raw';
import CrudWizard from './docs-data/crud-wizard';
import CrudWizardReact from './docs-data/crud-wizard.tsx?raw';
import CrudWizardAngular from './docs-data/crud-wizard.component.ts?raw';
import DataGrid from './docs-data/data-grid';
import DataGridReact from './docs-data/data-grid.tsx?raw';
import DataGridAngular from './docs-data/data-grid.component.ts?raw';
import PriceTier from './docs-data/price-tier-display';
import PriceTierReact from './docs-data/price-tier-display.tsx?raw';
import PriceTierAngular from './docs-data/price-tier-display.component.ts?raw';

type DataGuideId = Extract<CatalogComponent, {category: 'data'}>['id'];

function example(Preview: ComponentType, react: string, angular: string): ComponentGuide['example'] {
  return {
    preview: <div className="ref-docs-data-example"><Preview /></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
  };
}

const guides = {
  'data-grid': {
    usage: <>از گرید برای نمایش ردیف‌هایی استفاده کنید که کاربر می‌تواند آن‌ها را فیلتر یا مرتب کند. خالی بودن منبع با خالی بودن نتیجهٔ فیلتر فرق دارد:
      در حالت اول باید داده اضافه شود؛ در حالت دوم تغییر یا پاک کردن فیلتر کافی است.</>,
    example: example(DataGrid, DataGridReact, DataGridAngular),
    api: [
      {name: 'rows / columns / rowKey', values: 'T[] / DataGridColumn<T>[] / (row) => key', description: 'ردیف‌های منبع، ستون‌های قابل نمایش و کلید یکتای پایدار هر ردیف را مشخص کنید.'},
      {name: 'query / onQueryChange', values: 'BaftGridQuery / callback', description: 'وضعیت فیلتر، مرتب‌سازی و صفحه را در برنامه نگه دارید. در حالت سمت کاربر، گرید خودش ردیف‌های ورودی را فیلتر می‌کند.'},
      {name: 'emptyText', values: 'string', description: 'در حالت بدون ردیفِ قابل نمایش استفاده می‌شود. متن پیام را با توجه به خالی بودن منبع یا فعال بودن فیلتر تعیین کنید.'},
    ],
    accessibility: 'عنوان گرید و ستون‌ها را مشخص کنید. علت خالی بودن جدول و راه برگشت را با متن توضیح دهید؛ رنگ به‌تنهایی کافی نیست.',
  },
  'crud-table': {
    usage: 'از جدول مدیریت رکوردها برای یافتن، مرتب‌کردن و اجرای عملیات روی ردیف‌ها استفاده کنید. عملیات روی رکورد در برنامهٔ میزبان انجام می‌شود، نه در جدول.',
    example: example(CrudTable, CrudTableReact, CrudTableAngular),
    api: [
      {name: 'rows / columns / rowKey', values: 'T[] / CrudColumn<T>[] / (row) => key', description: 'ستون‌ها دادهٔ قابل مشاهده و جست‌وجو را مشخص می‌کنند؛ هر رکورد کلید ثابت خودش را دارد.'},
      {name: 'actions / onAction', values: 'CrudAction<T>[] / (id, row) => void', description: 'شناسهٔ عملیات و رکورد مربوط به آن را در برنامه دریافت کنید. امکان نمایش یا غیرفعال کردن هر عملیات برای هر ردیف وجود دارد.'},
    ],
    accessibility: 'برای ستون‌ها و عملیات نام قابل فهم انتخاب کنید. از دکمهٔ عنوان ستون برای مرتب‌سازی استفاده کنید؛ وضعیت ترتیب روی همان ستون مشخص می‌شود.',
  },
  'crud-form': {
    usage: <>برای ساخت یا ویرایش رکوردی که فیلدهایش در یک صفحه جا می‌گیرند، فرم را از تعریف فیلدها بسازید.
      در نمونه، <bdi lang="en">Save</bdi> را بزنید تا خطاهای فرم یا مدل ثبت‌شده را ببینید؛ داده‌ای به سرور فرستاده نمی‌شود.</>,
    example: example(CrudForm, CrudFormReact, CrudFormAngular),
    api: [
      {name: 'fields', values: 'CrudField[]', description: 'نوع، عنوان و قواعد هر فیلد را مشخص می‌کند؛ مثلاً فیلد اجباری یا حد پایین مقدار.'},
      {name: 'values / onValuesChange / onSave', values: 'CrudValues / callbacks', description: 'پیش‌نویس با هر تغییر به‌روز می‌شود. فقط ثبت معتبر، مدل نهایی را در اختیار onSave می‌گذارد.'},
    ],
    accessibility: 'عنوان هر فیلد و واحد داده را روشن بنویسید. متن خطا را کنار همان فیلد نگه دارید تا هم علت خطا و هم فیلد مربوط به آن مشخص باشند.',
  },
  'crud-wizard': {
    usage: <>وقتی رکورد چند بخش دارد، فیلدهای مرتبط را در یک مرحله قرار دهید. با <bdi lang="en">Next</bdi> به مرحلهٔ بعد بروید،
      با <bdi lang="en">Back</bdi> به مرحلهٔ قبل برگردید و با <bdi lang="en">Save</bdi> مدل نهایی را ببینید.</>,
    example: example(CrudWizard, CrudWizardReact, CrudWizardAngular),
    api: [
      {name: 'fields[].step / fields[].stepTitle', values: 'number / string', description: 'شمارهٔ مرحله ترتیب نمایش را تعیین می‌کند. برای هر مرحله نامی بنویسید که موضوع آن را مشخص کند.'},
      {name: 'values / onValuesChange / onSave', values: 'CrudValues / callbacks', description: 'یک پیش‌نویس مشترک بین مرحله‌ها نگه دارید. گذر به مرحلهٔ بعد پس از اعتبارسنجی مرحلهٔ جاری و ثبت نهایی پس از بررسی همهٔ مرحله‌ها انجام می‌شود.'},
    ],
    accessibility: 'عنوان مرحله را از روی فیلدهای همان مرحله انتخاب کنید. کاربر باید بتواند با صفحه‌کلید جلو و عقب برود و خطاهای متنی را در مرحلهٔ مربوط ببیند.',
  },
  'price-tier-display': {
    usage: 'وقتی قیمت هر واحد به تعداد سفارش وابسته است، آستانه و قیمت هر پله را کنار هم نمایش دهید. در نمونه به‌طور پیش‌فرض دو پله دیده می‌شود و می‌توانید هر سه را باز کنید.',
    example: example(PriceTier, PriceTierReact, PriceTierAngular),
    api: [
      {name: 'tiers / limit', values: 'PriceTier[] / number', description: 'پله‌ها را از کمترین آستانه به بیشترین بدهید. limit فقط تعداد سطرهای قابل مشاهده را محدود می‌کند و قیمت سفارش را محاسبه نمی‌کند.'},
      {name: 'unitName / formatPrice', values: 'string / (value) => string', description: 'واحد تعداد و واحد پول را جداگانه مشخص کنید؛ در نمونه به‌ترتیب بسته و تومان‌اند.'},
    ],
    accessibility: 'آستانه و قیمت در فهرست توصیفی جفت می‌شوند. واحد قیمت را با متن مشخص کنید و امکان دیدن پله‌های پنهان را در اختیار کاربر بگذارید.',
  },
  'audit-log-table': {
    usage: 'برای مرور سوابق فعالیت از جدول ممیزی استفاده کنید. داده‌های نمونه واقعی نیستند؛ ستون‌های تکمیلی را می‌توان برای بررسی دقیق‌تر نمایش داد.',
    example: example(AuditLog, AuditLogReact, AuditLogAngular),
    api: [
      {name: 'entries', values: 'AuditLogEntry[]', description: 'عملیات، کاربر، زمان و نتیجه را از منبع سوابق به جدول بدهید. جدول خودش داده‌ای از سرور نمی‌گیرد.'},
      {name: 'managementMode / showLevel', values: 'boolean / boolean', description: 'اولی فضای کاری و نتیجه و دومی سطح رویداد را نمایش می‌دهد. حالت مدیریت فقط نمایش ستون‌ها را تغییر می‌دهد؛ کنترل دسترسی همچنان بر عهدهٔ برنامه است.'},
    ],
    accessibility: 'سطح و نتیجهٔ رویداد را با متن بخوانید، نه فقط با رنگ. اگر عرض کافی نیست، جدول را در ناحیه‌ای قابل اسکرول نگه دارید تا بقیهٔ صفحه جابه‌جا نشود.',
  },
} satisfies Record<DataGuideId, ComponentGuide>;

export default function DataGuide({id}: {id: DataGuideId}) {
  return <DocsComponentGuide guide={guides[id]} />;
}
