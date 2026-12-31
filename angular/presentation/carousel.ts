import {booleanAttribute, ChangeDetectionStrategy, Component, computed, input, model, signal} from '@angular/core';
import {carouselIndex, carouselKey, carouselLabels, carouselMove, type BaftCarouselSlide, type CarouselMove} from '../../shared/carousel';
export type {BaftCarouselSlide} from '../../shared/carousel';

@Component({selector: 'baft-carousel', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  @let t = text(); @let i = current();
  <section class="bf-carousel" [attr.lang]="locale()" [attr.aria-label]="label()" [attr.aria-roledescription]="t.carousel">
    @if (slide(); as item) {
      <div class="bf-carousel__slide" role="group" [attr.aria-roledescription]="t.slide" [attr.aria-label]="t.position(i + 1, slides().length)">
        @if (item.image; as image) {
          @if (failed().has(image.src)) { <p class="bf-carousel__image-error">{{t.failed}}{{image.alt ? ' · ' + image.alt : ''}}</p> }
          @else { <img class="bf-carousel__image" [src]="image.src" [alt]="image.alt" (error)="fail(image.src)"> }
        }
        <div class="bf-carousel__content"><h3>{{item.title}}</h3>@if (item.description) { <p>{{item.description}}</p> }</div>
      </div>
      @if (slides().length > 1) {
        <nav class="bf-carousel__nav" [attr.aria-label]="t.navigation" (keydown)="navigate($event)">
          <button type="button" [attr.aria-disabled]="!loop() && i === 0 || null" (click)="move('previous')">{{t.previous}}</button>
          <span class="bf-carousel__count" aria-hidden="true">{{t.count(i + 1, slides().length)}}</span>
          <button type="button" [attr.aria-disabled]="!loop() && i === slides().length - 1 || null" (click)="move('next')">{{t.next}}</button>
        </nav>
      }
      <span class="bf-carousel__status" role="status" aria-atomic="true">{{t.position(i + 1, slides().length)}}. {{item.title}}</span>
    } @else { <p class="bf-carousel__empty">{{t.empty}}</p> }
  </section>`})
export class BaftCarouselComponent {
  readonly label = input.required<string>();
  readonly slides = input<readonly BaftCarouselSlide[]>([]);
  readonly index = model(0);
  readonly loop = input(false, {transform: booleanAttribute});
  readonly locale = input('fa');
  protected readonly failed = signal(new Set<string>());
  protected fail(src: string) { this.failed.update(old => new Set(old).add(src)); }
  protected readonly text = computed(() => carouselLabels(this.locale()));
  protected readonly current = computed(() => carouselIndex(this.index(), this.slides().length));
  protected readonly slide = computed(() => this.slides()[this.current()]);
  protected move(action: CarouselMove) {
    const next = carouselMove(this.current(), this.slides().length, action, this.loop());
    if (next !== this.current()) this.index.set(next);
  }
  protected navigate(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const action = carouselKey(event.key, getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl');
    if (action) { event.preventDefault(); this.move(action); }
  }
}
