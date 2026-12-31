import {booleanAttribute, ChangeDetectionStrategy, Component, computed, ElementRef, input, output, signal, viewChild} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {compareLabels, comparePointerValue, compareValue, type BaftCompareImage} from '../shared/image-compare';
export type {BaftCompareImage} from '../shared/image-compare';

@Component({selector: 'baft-image-compare', standalone: true, imports: [NgTemplateOutlet], changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <figure class="bf-image-compare" [attr.aria-label]="label()">
    <figcaption>{{label()}}</figcaption>
    <div class="bf-image-compare__labels"><span>{{before().label}}</span><span>{{after().label}}</span></div>
    <div class="bf-image-compare__stage" [style.--bf-compare-value]="current() + '%'"
      (pointerdown)="start($event)" (pointermove)="move($event)">
      <div class="bf-image-compare__image"><ng-container [ngTemplateOutlet]="picture" [ngTemplateOutletContext]="{$implicit: after()}"/></div>
      <div class="bf-image-compare__image bf-image-compare__before"><ng-container [ngTemplateOutlet]="picture" [ngTemplateOutletContext]="{$implicit: before()}"/></div>
      <span class="bf-image-compare__divider" aria-hidden="true"><span>↔</span></span>
    </div>
    <label class="bf-image-compare__range">{{labels().position}}
      <input #range type="range" min="0" max="100" step="1" [value]="current()" [disabled]="disabled()"
        [attr.aria-valuetext]="labels().value(current(), before().label)" (input)="change(+$any($event.target).value)">
    </label>
  </figure>
  <ng-template #picture let-image>
    @if (failed().has(image.src)) {<span class="bf-image-compare__failed">{{labels().failed}}{{image.alt ? ' · ' + image.alt : ''}}</span>}
    @else {<img [src]="image.src" [alt]="image.alt" draggable="false" (error)="fail(image.src)">}
  </ng-template>`})
export class BaftImageCompareComponent {
  readonly label = input.required<string>(); readonly before = input.required<BaftCompareImage>(); readonly after = input.required<BaftCompareImage>();
  readonly value = input<number>(); readonly defaultValue = input(50); readonly locale = input('fa');
  readonly disabled = input(false, {transform: booleanAttribute}); readonly valueChange = output<number>();
  private readonly local = signal<number | undefined>(undefined);
  protected readonly failed = signal(new Set<string>());
  protected readonly current = computed(() => compareValue(this.value() ?? this.local() ?? this.defaultValue()));
  protected readonly labels = computed(() => compareLabels(this.locale()));
  private readonly range = viewChild<ElementRef<HTMLInputElement>>('range');
  protected change(next: number) {
    if (this.disabled() || next === this.current()) return;
    if (this.value() === undefined) this.local.set(next);
    this.valueChange.emit(next);
  }
  protected fail(src: string) {this.failed.update(old => new Set(old).add(src));}
  protected start(event: PointerEvent) {
    if (this.disabled() || !event.isPrimary || event.button !== 0) return;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.range()?.nativeElement.focus({preventScroll: true}); this.point(event);
  }
  protected move(event: PointerEvent) {
    if (!this.disabled() && (event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId)) this.point(event);
  }
  private point(event: PointerEvent) {
    const el = event.currentTarget as HTMLElement, rect = el.getBoundingClientRect();
    this.change(comparePointerValue(event.clientX, rect.left, rect.width, getComputedStyle(el).direction === 'rtl'));
  }
}
