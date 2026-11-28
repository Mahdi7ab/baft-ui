import {booleanAttribute, ChangeDetectionStrategy, Component, input, output, TemplateRef, type OnInit} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {createAccordionDisclosure} from '../../shared/accordion';

export interface BaftAccordionItem {
  /** Stable and unique within this accordion. */
  id: string;
  /** Visible disclosure text and its accessible name. */
  label: string;
  content?: string | TemplateRef<unknown>;
}

let nextGroupId = 0;

@Component({
  selector: 'baft-accordion',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'bf-accordion',
    '[attr.role]': 'label()?.trim() ? "group" : null',
    '[attr.aria-label]': 'label()?.trim() || null',
  },
  template: `
    @for (item of items(); track item.id) {
      <details class="bf-accordion-item" [attr.data-baft-accordion-id]="item.id"
        [attr.name]="multiple() ? null : groupName" [attr.open]="disclosure.isInitiallyOpen(item.id) ? '' : null"
        (toggle)="handleToggle($event)">
        <summary class="bf-accordion-summary">
          <span>{{item.label}}</span>
          <svg class="bf-accordion-chevron" aria-hidden="true" focusable="false" viewBox="0 0 16 16">
            <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </summary>
        <div class="bf-accordion-panel">
          @if (template(item.content); as panel) {
            <ng-container [ngTemplateOutlet]="panel"/>
          } @else {
            {{item.content}}
          }
        </div>
      </details>
    }
  `,
})
export class BaftAccordionComponent implements OnInit {
  readonly items = input<readonly BaftAccordionItem[]>([]);
  /** Optional accessible name for the group. */
  readonly label = input<string>();
  /** Allow multiple panels to be open. In either mode all panels can be closed. */
  readonly multiple = input(false, {transform: booleanAttribute});
  /** Read on initialization. Single mode opens the first matching item in display order. */
  readonly defaultOpenIds = input<readonly string[]>([]);
  /** Reports the open IDs in display order after a native toggle changes the group. */
  readonly openChange = output<string[]>();
  protected readonly groupName = `bf-accordion-ng-${++nextGroupId}`;
  protected disclosure!: ReturnType<typeof createAccordionDisclosure>;

  ngOnInit() {
    this.disclosure = createAccordionDisclosure(this.items(), this.defaultOpenIds(), this.multiple());
  }

  protected template(content: BaftAccordionItem['content']) {
    return typeof content === 'string' ? undefined : content;
  }

  protected handleToggle(event: Event) {
    const item = event.currentTarget as HTMLDetailsElement;
    if (event.target !== item || !item.parentElement) return;
    const next = this.disclosure.readChange(item.parentElement);
    if (next) this.openChange.emit(next);
  }
}
