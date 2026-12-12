import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';
import {BaftChipComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/fields.css globally in the host application.
@Component({
  selector: 'app-docs-chip-demo',
  standalone: true,
  imports: [BaftChipComponent, UiButtonComponent],
  // Scope the example styles by data-example so they can reach the public chip's markup.
  encapsulation: ViewEncapsulation.None,
  styles: `
    [data-example="chip"] ul {
      display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2);
      margin: 0; padding: 0; list-style: none;
    }
    [data-example="chip"] li { min-inline-size: 0; max-inline-size: 100%; }
    [data-example="chip"] .bf-chip { box-sizing: border-box; max-inline-size: min(100%, 24rem); }
    [data-example="chip"] .bf-chip > span { min-inline-size: 0; }
    [data-example="chip"] .bf-chip > button {
      flex: none; min-inline-size: var(--ui-control-touch); min-block-size: var(--ui-control-touch); cursor: pointer;
    }
    [data-example="chip"] [role="status"] { color: var(--ui-text-muted); }
  `,
  template: `
    <div #example lang="en" dir="ltr" data-example="chip">
      <p>Active filters for the order list</p>
      <ul role="list" aria-label="Active order filters">
        <li><baft-chip locale="en" text="Tehran warehouse" tone="secondary" appearance="outlined" /></li>
        @if (active()) {
          <li data-chip-action><baft-chip locale="en" [text]="deliveryFilter" tone="info" removable (remove)="toggleFilter(example)" /></li>
        }
      </ul>
      <p role="status">{{ active() ? 'The delivery time filter is active.' : 'The delivery time filter was removed.' }}</p>
      @if (!active()) {
        <div data-chip-action>
          <button app-button type="button" variant="secondary" size="lg" (click)="toggleFilter(example)">
            Restore delivery time filter
          </button>
        </div>
      }
    </div>
  `,
})
export class ChipDemo {
  private readonly injector = inject(Injector);
  readonly active = signal(true);
  readonly deliveryFilter = 'Weekday delivery after calling the recipient';

  toggleFilter(example: HTMLDivElement) {
    this.active.update(visible => !visible);
    // The current action is removed; move focus to its replacement after rendering.
    afterNextRender(() => example.querySelector<HTMLButtonElement>('[data-chip-action] button')?.focus(), {injector: this.injector});
  }
}
