import {Component, signal} from '@angular/core';
import {BaftBreadcrumbComponent, type BaftBreadcrumbItem} from '../../angular';

// Use the current guide as a safe href for link actions the preview does not handle.
const guideHref = '#/docs/components/breadcrumb';

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-breadcrumb-demo',
  standalone: true,
  imports: [BaftBreadcrumbComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="breadcrumb">
      <p>پیوندهای مسیر فقط مقصد را در همین پیش‌نمایش نشان می‌دهند. بخش «ارسال‌های تهران» در دسترس نیست.</p>
      <baft-breadcrumb [items]="items" label="مسیر سفارش ۱۰۴۲" (itemClick)="showDestination($event)" />
      <p role="status">{{ destination() ? 'مقصد انتخاب‌شده: ' + destination() : 'هنوز پیوندی انتخاب نشده است.' }}</p>
    </div>
  `,
})
export class BreadcrumbDemoComponent {
  readonly destination = signal('');
  readonly items: readonly BaftBreadcrumbItem[] = [
    {label: 'پنل فروش', link: guideHref},
    {label: 'سفارش‌ها', link: guideHref},
    {label: 'ارسال‌های تهران', link: guideHref, disabled: true},
    {label: 'سفارش ۱۰۴۲', link: guideHref},
  ];

  showDestination({item, event}: {item: BaftBreadcrumbItem; event: MouseEvent}) {
    event.preventDefault();
    this.destination.set(item.label);
  }
}
