import { booleanAttribute, ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-action-card', standalone: true, imports: [NgTemplateOutlet, RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush, styleUrl: './ui-widgets.css',
  template: `<ng-template #content><span class="widget-header"><strong class="card-title"><mat-icon aria-hidden="true">{{ icon() }}</mat-icon>{{ title() }}</strong></span><span class="widget-body">@if (description()) { <span class="support">{{ description() }}</span> }</span></ng-template>
    @if (link() && !disabled()) {
      <a class="action-card" [routerLink]="link()"><ng-container [ngTemplateOutlet]="content" /></a>
    } @else {
      <button class="action-card" type="button" [disabled]="disabled()" (click)="activated.emit()"><ng-container [ngTemplateOutlet]="content" /></button>
    }`,
})
export class UiActionCardComponent {
  readonly title = input.required<string>();
  readonly description = input('');
  readonly icon = input('arrow_outward');
  readonly link = input<string | null>(null);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly activated = output<void>();
}

