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
    <div lang="en" dir="ltr" data-example="breadcrumb">
      <p>Breadcrumb links show the destination in this preview only. Tehran shipments is unavailable.</p>
      <baft-breadcrumb [items]="items" label="Breadcrumb for order 1042" (itemClick)="showDestination($event)" />
      <p role="status">{{ destination() ? 'Selected destination: ' + destination() : 'No link selected yet.' }}</p>
    </div>
  `,
})
export class BreadcrumbDemoComponent {
  readonly destination = signal('');
  readonly items: readonly BaftBreadcrumbItem[] = [
    {label: 'Sales dashboard', link: guideHref},
    {label: 'Orders', link: guideHref},
    {label: 'Tehran shipments', link: guideHref, disabled: true},
    {label: 'Order 1042', link: guideHref},
  ];

  showDestination({item, event}: {item: BaftBreadcrumbItem; event: MouseEvent}) {
    event.preventDefault();
    this.destination.set(item.label);
  }
}
