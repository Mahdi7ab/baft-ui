import {Component, signal, ViewEncapsulation} from '@angular/core';
import {BaftAppShell, type BaftShellGroup} from '../../angular';

const views = [
  {href: '#shell-demo-overview', label: 'Overview', summary: 'Morning shift at the Tehran warehouse', rows: ['6 orders being packed', '3 packages ready for courier pickup']},
  {href: '#shell-demo-orders', label: 'Orders', summary: 'Latest orders from this shift', rows: ['Order 1042, Maryam Kiani: Ready to ship', 'Order 1045, Ali Rezaei: Packing in progress']},
  {href: '#shell-demo-dispatch', label: 'Dispatch planning', summary: 'Today’s courier pickup schedule', rows: ['Tehran: 14:00–16:00', 'Karaj: 16:00–18:00']},
] as const;

const exampleStyles = `
  .docs-app-shell-preview { container: app-shell-demo / inline-size; min-inline-size: 0; }
  .docs-app-shell-preview .bf-shell { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); isolation: isolate; }
  .docs-app-shell-preview .bf-shell-layout { min-block-size: 15rem; }
  .docs-app-shell-preview .bf-shell-header { border-radius: var(--ui-radius-md) var(--ui-radius-md) 0 0; }
  .docs-app-shell-preview .bf-shell-side { inline-size: min(12rem, 30vw); }
  .docs-app-shell-preview .bf-shell-main { padding: var(--ui-space-4); }
  .docs-app-shell-preview .bf-shell-main:focus-visible { outline-offset: -3px; }
  .docs-app-shell-preview .bf-shell-main :is(h3, p) { margin: 0 0 var(--ui-space-2); }
  .docs-app-shell-preview .bf-shell-main p { color: var(--ui-text-muted); }
  .docs-app-shell-preview .bf-shell-main ul { margin: 0; padding-inline-start: var(--ui-space-6); }
  .docs-app-shell-preview .bf-shell-actions > button:is(:hover, [aria-pressed='true']),
  .docs-app-shell-preview .bf-shell-toggle:hover { background: var(--ui-surface-muted); }
  @container app-shell-demo (max-width: 34rem) {
    .docs-app-shell-preview .bf-shell-layout { grid-template-columns: minmax(0, 1fr); }
    .docs-app-shell-preview .bf-shell-side, .docs-app-shell-preview .bf-shell-side + .bf-shell-main { grid-column: 1; }
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; border-inline-end: 0; border-block-end: 1px solid var(--ui-border); }
    .docs-app-shell-preview .bf-shell-toggle { display: inline-block; }
    .docs-app-shell-preview .bf-shell-side nav[data-expanded='false'] { display: none; }
  }
  @media (max-width: 48rem) {
    .docs-app-shell-preview .bf-shell-side { inline-size: 100%; }
  }
`;

// Load styles/tokens.css and styles/shell.css globally in the host application.
@Component({
  selector: 'app-docs-app-shell-demo',
  standalone: true,
  imports: [BaftAppShell],
  host: {style: 'display: block; min-inline-size: 0'},
  // The scoped preview styles reach the library component's layout.
  encapsulation: ViewEncapsulation.None,
  styles: [exampleStyles],
  template: `
    <div lang="en" dir="ltr" data-example="app-shell" class="docs-app-shell-preview"
      (click)="selectView($event)" (auxclick)="selectView($event)">
      <baft-app-shell [themeModeLabels]="themeModeLabels" [groups]="groups" [currentRoute]="view().href" navigationLabel="Warehouse navigation"
        skipLabel="Skip to example content" themeLabel="Example theme">
        <strong baftShellBrand>Shipping Operations Desk</strong>
        <span baftShellToolbar>Tehran warehouse</span>
        <h3>{{ view().label }}</h3>
        <p>{{ view().summary }}</p>
        <ul>@for (row of view().rows; track row) { <li>{{ row }}</li> }</ul>
      </baft-app-shell>
    </div>
  `,
})
export class AppShellDemo {
  readonly themeModeLabels = {light: 'Light', dark: 'Dark', system: 'System'};
  readonly groups: readonly BaftShellGroup[] = [{label: 'Warehouse operations', links: views}];
  readonly view = signal<(typeof views)[number]>(views[0]);

  selectView(event: MouseEvent) {
    const link = (event.target as Element).closest('a');
    const content = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('.bf-shell-main');
    const next = views.find(item => item.href === link?.getAttribute('href'));
    if (!next) return;
    event.preventDefault();
    if (event.type === 'auxclick' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    this.view.set(next);
    content?.focus();
  }
}
