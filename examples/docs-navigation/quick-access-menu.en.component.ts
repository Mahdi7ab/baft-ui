import {Component, signal, ViewEncapsulation} from '@angular/core';
import {UiQuickAccessMenuComponent, type QuickAccessItem} from '../../angular';

// Load styles/tokens.css and styles/navigation.css globally.
@Component({
  selector: 'app-quick-access-menu-demo',
  standalone: true,
  imports: [UiQuickAccessMenuComponent],
  host: {lang: 'en', dir: 'ltr'},
  encapsulation: ViewEncapsulation.None,
  styles: [`
    app-quick-access-menu-demo { display: block; min-inline-size: 0; overflow-wrap: anywhere; }
    app-quick-access-menu-demo .ui-nav > .ui-nav-panel {
      position: static; inline-size: min(100%, 26rem); max-block-size: none; overflow: visible;
      margin-block-start: var(--ui-space-2); box-shadow: none;
    }
    app-quick-access-menu-demo .ui-nav :is(summary, button, a) { min-block-size: var(--ui-control-touch); }
    app-quick-access-menu-demo .ui-nav :is(summary, a) { align-content: center; }
    app-quick-access-menu-demo .ui-nav button:disabled { cursor: default; }
  `],
  template: `
    <div (click)="followShortcut($event, heading)" (auxclick)="followShortcut($event, heading)">
      <app-quick-access-menu title="Quick access" emptyLabel="No shortcuts" [items]="shortcuts" (action)="runShortcut($event)" />
    </div>
    <h3 #heading [id]="targetId" tabindex="-1">Sample order summary</h3>
    <p>Order 1028 for Maryam Kiani is on its way to Karaj.</p>
    <p role="status">
      @if (showTracking()) {
        Sample tracking code: <bdi dir="ltr">BFT-1028</bdi>
      } @else {
        Find the tracking code in Quick access.
      }
    </p>
  `,
})
export class QuickAccessMenuDemoComponent {
  private static nextId = 0;
  readonly targetId = `quick-access-order-${QuickAccessMenuDemoComponent.nextId++}`;
  private readonly href = `#${this.targetId}`;
  readonly shortcuts: readonly QuickAccessItem[] = [
    {id: 'order', label: 'Order summary', href: this.href},
    {id: 'tracking', label: 'Show tracking code'},
    {id: 'report', label: 'Financial report (unavailable)', disabled: true},
  ];
  readonly showTracking = signal(false);

  followShortcut(event: MouseEvent, heading: HTMLHeadingElement) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (!(event.target instanceof Element) || event.target.closest('a')?.getAttribute('href') !== this.href) return;
    // Follow the demo's in-page link without changing the docs router's hash.
    event.preventDefault();
    if (event.type === 'click') heading.focus();
  }

  runShortcut(item: QuickAccessItem) {
    if (item.id === 'tracking') this.showTracking.set(true);
  }
}
