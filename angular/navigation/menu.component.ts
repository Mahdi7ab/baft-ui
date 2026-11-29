import {NgTemplateOutlet} from '@angular/common';
import {afterRenderEffect, ChangeDetectionStrategy, Component, ElementRef, inject, input, output} from '@angular/core';
import {baftMenuIcons} from '../../shared/menu/icons';
import type {BaftMenuGroup, BaftMenuLink, BaftMenuMode, BaftMenuOrientation} from '../../shared/menu/types';
export {baftMenuIcons};
export type {BaftMenuGroup, BaftMenuIcon, BaftMenuLink, BaftMenuMode, BaftMenuOrientation} from '../../shared/menu/types';

@Component({
  selector: 'nav[baftMenu]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {'class': 'bf-menu', '[attr.aria-label]': 'label()', '[attr.data-orientation]': 'orientation()',
    '[attr.data-mode]': 'mode()', '[attr.hidden]': `mode() === 'closed' ? '' : null`},
  template: `
    <ng-template #icon let-path let-fallback="fallback">
      <svg class="bf-menu-icon" [attr.data-fallback]="!path ? '' : null" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path [attr.d]="path || fallback" />
      </svg>
    </ng-template>
    <ng-template #list let-items>
      <ul class="bf-menu-list">
        @for (link of items; track link.href) {
          <li><a [href]="link.href" class="bf-menu-link" [attr.aria-current]="link.href === currentHref() ? 'page' : null"
            [attr.data-menu-section]="link.href !== currentHref() && link.href === sectionHref() ? true : null"
            [attr.title]="mode() === 'icons' ? link.label : null" (click)="linkClick.emit({link, event: $event})">
            <span class="bf-menu-label">{{ link.label }}</span><ng-container *ngTemplateOutlet="icon; context: {$implicit: link.icon, fallback: icons.link}" />@if (link.badge) { <span class="bf-menu-badge">{{ link.badge }}</span> }
          </a></li>
        }
      </ul>
    </ng-template>
    @if (links().length) { <ng-container *ngTemplateOutlet="list; context: {$implicit: links()}" /> }
    @for (group of groups(); track group.label) {
      <details class="bf-menu-group" [open]="isOpen(group)">
        <summary class="bf-menu-summary" [attr.title]="mode() === 'icons' ? group.label : null"><span class="bf-menu-label">{{ group.label }}</span><ng-container *ngTemplateOutlet="icon; context: {$implicit: group.icon, fallback: icons.folder}" /></summary>
        <ng-container *ngTemplateOutlet="list; context: {$implicit: group.links}" />
      </details>
    }
  `,
  imports: [NgTemplateOutlet],
})
export class BaftMenuComponent {
  readonly label = input.required<string>();
  readonly links = input<readonly BaftMenuLink[]>([]);
  readonly groups = input<readonly BaftMenuGroup[]>([]);
  readonly orientation = input<BaftMenuOrientation>('vertical');
  readonly mode = input<BaftMenuMode>('open');
  protected readonly icons = baftMenuIcons;
  readonly currentHref = input<string>();
  readonly sectionHref = input<string>();
  readonly linkClick = output<{link: BaftMenuLink; event: MouseEvent}>();

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterRenderEffect({write: () => {
      const href = this.currentHref();
      if (href === undefined) return;
      // The open binding can stay true even if the user has since closed the group.
      const details = host.querySelector('.bf-menu-group [aria-current="page"]')?.closest<HTMLDetailsElement>('.bf-menu-group');
      if (details) details.open = true;
    }});
  }

  protected isOpen(group: BaftMenuGroup) {
    return group.defaultOpen !== false || group.links.some(link => link.href === this.currentHref());
  }
}
