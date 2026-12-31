import {afterRenderEffect, Component, computed, ElementRef, input, model, TemplateRef, viewChild, viewChildren} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {focusTab, observeSelectedTab} from '../../shared/tabs';

export interface BaftTabItem { label: string; disabled?: boolean; content?: string | TemplateRef<unknown> }
@Component({selector: 'baft-tabs', standalone: true, imports: [NgTemplateOutlet], template: `
  <div #list class="bf-tabs" role="tablist" [attr.aria-label]="label()">
    @for (tab of tabs(); track $index; let i = $index) {
      <button #button type="button" role="tab" [id]="idPrefix()+'-tab-'+i" [attr.aria-controls]="idPrefix()+'-panel-'+i"
        [attr.aria-selected]="active() === i" [tabIndex]="!disabled() && active() === i ? 0 : -1" [disabled]="disabled() || !!tab.disabled"
        (click)="select(i)" (keydown)="navigate($event,i)">{{tab.label}}</button>
    }
  </div>
  @for (tab of tabs(); track $index; let i = $index) {
    <div class="bf-tabpanel" role="tabpanel" [id]="idPrefix()+'-panel-'+i" [attr.aria-labelledby]="idPrefix()+'-tab-'+i" [hidden]="active() !== i" tabindex="0">
      @if (template(tab.content); as tpl) { <ng-container [ngTemplateOutlet]="tpl"/> } @else { {{tab.content}} }
    </div>
  }`})
export class BaftTabsComponent {
  readonly idPrefix = input.required<string>();
  readonly tabs = input<readonly BaftTabItem[]>([]);
  readonly label = input('زبانه‌ها');
  readonly disabled = input(false);
  readonly selectedIndex = model(0);
  private readonly list = viewChild<ElementRef<HTMLElement>>('list');
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('button');
  private readonly enabled = computed(() => this.tabs().flatMap((tab,i) => tab.disabled ? [] : [i]));
  protected readonly active = computed(() => this.enabled().includes(this.selectedIndex()) ? this.selectedIndex() : this.enabled()[0]);
  constructor() {
    afterRenderEffect(onCleanup => {
      const list = this.list()?.nativeElement, tab = this.buttons()[this.active()]?.nativeElement;
      if (list && tab) onCleanup(observeSelectedTab(list, tab));
    });
  }
  protected template(content: BaftTabItem['content']) { return typeof content === 'string' ? null : content; }
  protected select(i: number) {
    if (!this.disabled() && this.enabled().includes(i) && this.active() !== i) this.selectedIndex.set(i);
  }
  protected navigate(event: KeyboardEvent, i: number) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const indices = this.enabled(), pos = indices.indexOf(i);
    if (this.disabled() || pos < 0) return;
    let next: number;
    switch (event.key) {
      case 'Home': next = indices[0]; break;
      case 'End': next = indices[indices.length - 1]; break;
      case 'ArrowLeft': case 'ArrowRight': {
        const rtl = getComputedStyle(this.buttons()[i].nativeElement).direction === 'rtl';
        const delta = (event.key === 'ArrowRight') !== rtl ? 1 : -1;
        next = indices[(pos + delta + indices.length) % indices.length]; break;
      }
      default: return;
    }
    event.preventDefault();
    const list = this.list()?.nativeElement, tab = this.buttons()[next]?.nativeElement;
    if (list && tab) focusTab(list, tab);
    this.select(next);
  }
}
