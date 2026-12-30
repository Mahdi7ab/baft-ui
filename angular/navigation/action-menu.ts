import {afterNextRender, booleanAttribute, Component, DestroyRef, ElementRef, inject, input, output, signal, viewChild} from '@angular/core';
import {connectActionMenu, type BaftMenuAction} from '../../shared/navigation/action-menu';
import type {PanelPlacement} from '../../shared/anchored-panel';
export type {BaftMenuAction} from '../../shared/navigation/action-menu';

@Component({selector: 'baft-action-menu', standalone: true, template: `
  <div class="bf-action-menu">
    <button #trigger type="button" class="bf-action-menu__trigger" [disabled]="disabled() || !actions().length" aria-haspopup="menu"
      [attr.aria-expanded]="open()" [attr.aria-controls]="panelId()">{{label()}}</button>
    <div #panel class="bf-action-menu__panel" role="menu" tabindex="-1" popover="auto"
      [id]="panelId()" [attr.aria-label]="label()" [hidden]="!open()">
      @for (action of actions(); track action.id) {
        <button type="button" role="menuitem" tabindex="-1" [disabled]="action.disabled ?? false"
          [attr.data-action-id]="action.id" [attr.data-danger]="action.danger ? '' : null"><bdi>{{action.label}}</bdi></button>
      }
    </div>
  </div>`})
export class BaftActionMenuComponent {
  /** Supply a stable, page-unique ID for SSR and hydration. */
  readonly panelId = input.required<string>();
  readonly label = input.required<string>();
  readonly actions = input.required<readonly BaftMenuAction[]>();
  readonly placement = input<PanelPlacement>('bottom');
  readonly disabled = input(false, {transform: booleanAttribute});
  readonly action = output<string>();
  readonly openChange = output<boolean>();
  protected readonly open = signal(false);
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  constructor() {
    let dispose: (() => void) | undefined;
    afterNextRender(() => {
      if (this.trigger() && this.panel()) dispose = connectActionMenu(this.trigger()!.nativeElement, this.panel()!.nativeElement,
        () => this.placement(), id => this.action.emit(id), next => {this.open.set(next); this.openChange.emit(next);});
    });
    inject(DestroyRef).onDestroy(() => dispose?.());
  }
}
