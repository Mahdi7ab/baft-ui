import {booleanAttribute, ChangeDetectionStrategy, Component, computed, input, output, signal} from '@angular/core';
import {baftRelativeTime, baftTextDisplayLabels, baftTextPreview, type BaftTimeValue} from '../shared/text-display';
import {injectBaftId} from './utilities/id';

@Component({selector: 'baft-relative-time', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <span class="bf-relative-time" [attr.lang]="result()?.locale || (locale().toLowerCase().startsWith('en') ? 'en' : 'fa')">
    @if (result(); as r) {
      <time [attr.datetime]="r.iso" [attr.title]="r.absolute">{{r.relative}}</time>
      <span [class]="showAbsolute() ? 'bf-relative-time__absolute' : 'bf-visually-hidden'">{{r.absolute}}</span>
    } @else { {{labels().unavailable}} }
  </span>`})
export class BaftRelativeTimeComponent {
  readonly value = input<BaftTimeValue>();
  readonly now = input.required<number>();
  readonly locale = input('fa');
  readonly timeZone = input('UTC');
  readonly showAbsolute = input(false, {transform: booleanAttribute});
  protected readonly labels = computed(() => baftTextDisplayLabels(this.locale()));
  protected readonly result = computed(() => baftRelativeTime(this.value(), this.now(), this.locale(), this.timeZone()));
}

@Component({selector: 'baft-expandable-text', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
  <div class="bf-expandable-text">
    <div class="bf-expandable-text__content" dir="auto" [id]="contentId">{{open() ? text() : preview().preview}}</div>
    @if (preview().truncated) {
      <button type="button" class="bf-expandable-text__toggle" [attr.aria-expanded]="open()" [attr.aria-controls]="contentId" (click)="toggle()">
        {{open() ? lessLabel() || labels().less : moreLabel() || labels().more}}
      </button>
    }
  </div>`})
export class BaftExpandableTextComponent {
  readonly text = input.required<string>();
  readonly maxWords = input(35);
  readonly locale = input('fa');
  readonly expanded = input<boolean | undefined>();
  readonly defaultExpanded = input(false, {transform: booleanAttribute});
  readonly moreLabel = input('');
  readonly lessLabel = input('');
  readonly expandedChange = output<boolean>();
  protected readonly contentId = injectBaftId('bf-expandable-text-');
  private readonly local = signal(false);
  ngOnInit() { this.local.set(this.defaultExpanded()); }
  protected readonly open = computed(() => this.expanded() ?? this.local());
  protected readonly preview = computed(() => baftTextPreview(this.text(), this.maxWords()));
  protected readonly labels = computed(() => baftTextDisplayLabels(this.locale()));
  protected toggle() { const next = !this.open(); if (this.expanded() === undefined) this.local.set(next); this.expandedChange.emit(next); }
}
