import {afterRenderEffect, booleanAttribute, ChangeDetectionStrategy, Component, computed, ElementRef, input, output, signal, viewChild} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {emptyHeadingLevel, type BaftEmptyAction} from '../shared/empty-state';
import {galleryLabels, openGalleryDialog, type BaftGalleryImage} from '../shared/image-gallery';
import {carouselIndex, carouselKey, carouselMove, type CarouselMove} from '../shared/carousel';
import {focusTab, revealTab} from '../shared/tabs';

@Component({selector: 'baft-empty-state', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <section class="bf-empty-state" [attr.aria-label]="title()">
    @if (showIcon()) {
      <svg class="bf-empty-state__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M4 5h16v14H4zM4 13h5l2 3h2l2-3h5" stroke-linejoin="round"/>
      </svg>
    }
    @switch (level()) {
      @case (2) { <h2 class="bf-empty-state__title">{{title()}}</h2> }
      @case (4) { <h4 class="bf-empty-state__title">{{title()}}</h4> }
      @case (5) { <h5 class="bf-empty-state__title">{{title()}}</h5> }
      @case (6) { <h6 class="bf-empty-state__title">{{title()}}</h6> }
      @default { <h3 class="bf-empty-state__title">{{title()}}</h3> }
    }
    @if (description()) { <p>{{description()}}</p> }
    @if (actions().length) {
      <div class="bf-empty-state__actions">
        @for (item of actions(); track $index) {
          @if (item.action.href) {
            <a class="bf-empty-state__action" [attr.data-primary]="item.primary" [href]="item.action.href">{{item.action.label}}</a>
          } @else {
            <button class="bf-empty-state__action" type="button" [attr.data-primary]="item.primary" (click)="activate(item.primary)">{{item.action.label}}</button>
          }
        }
      </div>
    }
  </section>`})
export class BaftEmptyStateComponent {
  readonly title = input.required<string>();
  readonly description = input('');
  readonly headingLevel = input(3);
  readonly showIcon = input(true, {transform: booleanAttribute});
  readonly primary = input<BaftEmptyAction>();
  readonly secondary = input<BaftEmptyAction>();
  readonly primaryAction = output<void>();
  readonly secondaryAction = output<void>();
  protected readonly level = computed(() => emptyHeadingLevel(this.headingLevel()));
  protected readonly actions = computed(() => [
    {action: this.primary(), primary: true}, {action: this.secondary(), primary: false},
  ].filter((item): item is {action: BaftEmptyAction; primary: boolean} => !!item.action?.label.trim()));
  protected activate(primary: boolean) { (primary ? this.primaryAction : this.secondaryAction).emit(); }
}

@Component({selector: 'baft-image-gallery', standalone: true, imports: [NgTemplateOutlet], changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <section #root class="bf-image-gallery" tabindex="-1" [attr.aria-label]="label()" [attr.lang]="locale()">
    @if (image(); as img) {
      <figure>
        @if (zoomable() && !failed().has(img.src)) {
          <button class="bf-image-gallery__open" type="button" aria-haspopup="dialog" [attr.aria-label]="openLabel(img)" (click)="show($event)">
            <img [src]="img.src" [alt]="img.alt" decoding="async" (error)="fail(img.src)">
            <span class="bf-image-gallery__zoom-label" aria-hidden="true">{{labels().open}}</span>
          </button>
        } @else {
          <div class="bf-image-gallery__picture">
            @if (failed().has(img.src)) { <span class="bf-image-gallery__failed">{{labels().failed}}{{img.alt ? ' · ' + img.alt : ''}}</span> }
            @else { <img [src]="img.src" [alt]="img.alt" decoding="async" (error)="fail(img.src)"> }
          </div>
        }
        @if (img.caption) { <figcaption>{{img.caption}}</figcaption> }
      </figure>
      @if (images().length > 1) {
        <ng-container [ngTemplateOutlet]="controls"/>
        <nav #nav class="bf-image-gallery__thumbs" [attr.aria-label]="labels().navigation" (keydown)="navigate($event)">
          @for (item of images(); track item.id; let i = $index) {
            <button type="button" [attr.data-index]="i" [attr.aria-current]="i === current() ? 'true' : null"
              [attr.aria-label]="itemLabel(item, i)" (click)="select(i)">
              @if (failed().has(item.src)) { <span aria-hidden="true">×</span> }
              @else { <img [src]="item.src" alt="" loading="lazy" decoding="async" (error)="fail(item.src)"> }
            </button>
          }
        </nav>
      }
    } @else { <p class="bf-image-gallery__failed">{{labels().empty}}</p> }
    <dialog #dialog class="baft-pattern-dialog bf-image-gallery__dialog" [attr.aria-label]="labels().preview" aria-modal="true" (cancel)="cancel($event)">
      <header><h2>{{labels().preview}}</h2><button type="button" (click)="open.set(false)">{{labels().close}}</button></header>
      @if (image(); as img) {
        <figure>
          @if (failed().has(img.src)) { <span class="bf-image-gallery__failed">{{labels().failed}}{{img.alt ? ' · ' + img.alt : ''}}</span> }
          @else { <img [src]="img.src" [alt]="img.alt" decoding="async" (error)="fail(img.src)"> }
          @if (img.caption) { <figcaption>{{img.caption}}</figcaption> }
        </figure>
        @if (images().length > 1) { <ng-container [ngTemplateOutlet]="controls"/> }
      }
    </dialog>
    <ng-template #controls>
      <div class="bf-image-gallery__controls">
        <button type="button" [attr.aria-disabled]="current() === 0" (click)="move('previous')">{{labels().previous}}</button>
        <span role="status" aria-atomic="true">{{labels().position(current() + 1, images().length)}}</span>
        <button type="button" [attr.aria-disabled]="current() === images().length - 1" (click)="move('next')">{{labels().next}}</button>
      </div>
    </ng-template>
  </section>`})
export class BaftImageGalleryComponent {
  readonly label = input.required<string>();
  readonly images = input.required<readonly BaftGalleryImage[]>();
  readonly locale = input('fa');
  readonly index = input<number>();
  readonly defaultIndex = input(0);
  readonly zoomable = input(true, {transform: booleanAttribute});
  readonly indexChange = output<number>();
  private readonly local = signal(0);
  protected readonly open = signal(false);
  protected readonly failed = signal(new Set<string>());
  protected readonly current = computed(() => carouselIndex(this.index() ?? this.local(), this.images().length));
  protected readonly image = computed(() => this.images()[this.current()]);
  protected readonly labels = computed(() => galleryLabels(this.locale()));
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private readonly nav = viewChild<ElementRef<HTMLElement>>('nav');
  private readonly root = viewChild<ElementRef<HTMLElement>>('root');
  private opener: HTMLElement | null = null;
  constructor() {
    afterRenderEffect(onCleanup => {
      const dialog = this.dialog()?.nativeElement;
      if (this.open() && dialog) onCleanup(openGalleryDialog(dialog, this.opener,
        () => this.nav()?.nativeElement.querySelector<HTMLElement>('[aria-current=true]') ?? this.root()?.nativeElement));
    });
    afterRenderEffect(() => {
      if (this.open() && (!this.image() || !this.zoomable())) this.open.set(false);
      const nav = this.nav()?.nativeElement, current = this.current(), item = nav?.children.item(current) as HTMLElement | null;
      if (nav && item) revealTab(nav, item);
    });
  }
  ngOnInit() { this.local.set(this.defaultIndex()); }
  protected select(next: number) {
    if (next === this.current()) return;
    if (this.index() === undefined) this.local.set(next);
    this.indexChange.emit(next);
  }
  protected move(action: CarouselMove) { this.select(carouselMove(this.current(), this.images().length, action)); }
  protected fail(src: string) { this.failed.update(old => new Set(old).add(src)); }
  protected itemLabel(item: BaftGalleryImage, i: number) {
    return this.labels().position(i + 1, this.images().length) + (item.caption || item.alt ? ` · ${item.caption || item.alt}` : '');
  }
  protected openLabel(item: BaftGalleryImage) { return `${this.labels().open} · ${this.labels().position(this.current() + 1, this.images().length)}${item.alt ? ` · ${item.alt}` : ''}`; }
  protected show(event: MouseEvent) { this.opener = event.currentTarget as HTMLElement; this.open.set(true); }
  protected cancel(event: Event) { event.preventDefault(); this.open.set(false); }
  protected navigate(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const nav = this.nav()?.nativeElement;
    if (!nav) return;
    const action = carouselKey(event.key, getComputedStyle(nav).direction === 'rtl');
    if (!action) return;
    event.preventDefault();
    const i = Number((event.target as HTMLElement).dataset['index']);
    const next = carouselMove(Number.isFinite(i) ? i : this.current(), this.images().length, action);
    const button = nav.children.item(next) as HTMLElement | null;
    if (button) focusTab(nav, button);
    this.select(next);
  }
}
