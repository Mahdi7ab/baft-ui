import {Component, computed, input, output} from '@angular/core';
import {controlLocale} from '../shared/control-locale';
import {splitBounds, splitKeyValue, splitPointerValue, splitValue} from '../shared/split-pane';

@Component({selector: 'baft-split-pane', standalone: true, template: `
  <div #root class="bf-split-pane" [style.--bf-split-primary]="size() + 'fr'" [style.--bf-split-secondary]="(100 - size()) + 'fr'">
    <div class="bf-split-panel"><ng-content select="[splitPrimary]" /></div>
    <div class="bf-split-handle" role="separator" tabindex="0" aria-orientation="vertical" [attr.aria-label]="name()"
      [attr.aria-valuemin]="bounds().min" [attr.aria-valuemax]="bounds().max" [attr.aria-valuenow]="size()"
      (keydown)="key($event, root)" (pointerdown)="down($event)" (pointermove)="move($event, root)" (pointerup)="up($event)"></div>
    <div class="bf-split-panel"><ng-content select="[splitSecondary]" /></div>
  </div>`})
export class BaftSplitPaneComponent {
  readonly value = input.required<number>();
  readonly min = input(20);
  readonly max = input(80);
  readonly label = input<string>();
  readonly locale = input('fa');
  readonly valueChange = output<number>();
  protected readonly bounds = computed(() => splitBounds(this.min(), this.max()));
  protected readonly size = computed(() => splitValue(this.value(), this.bounds().min, this.bounds().max));
  protected readonly name = computed(() => this.label() || (controlLocale(this.locale()).fa ? 'تغییر اندازهٔ بخش‌ها' : 'Resize panels'));
  protected key(event: KeyboardEvent, root: HTMLElement) {
    const next = splitKeyValue(this.size(), event.key, this.bounds().min, this.bounds().max, getComputedStyle(root).direction === 'rtl', event.shiftKey);
    if (next !== undefined) { event.preventDefault(); this.valueChange.emit(next); }
  }
  protected down(event: PointerEvent) {
    if (event.button !== 0) return;
    event.preventDefault();
    const handle = event.currentTarget as HTMLElement;
    handle.focus(); handle.setPointerCapture(event.pointerId);
  }
  protected move(event: PointerEvent, root: HTMLElement) {
    if ((event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId))
      this.valueChange.emit(splitPointerValue(root, event.clientX, this.bounds().min, this.bounds().max));
  }
  protected up(event: PointerEvent) {
    const handle = event.currentTarget as HTMLElement;
    if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
  }
}
