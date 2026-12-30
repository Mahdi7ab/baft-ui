import {booleanAttribute, Component, ElementRef, input, output, viewChild} from '@angular/core';
import {filterBarLabels, filterName, scheduleFilterFocus, type BaftActiveFilter} from '../../shared/feedback/filter-bar';
export type {BaftActiveFilter} from '../../shared/feedback/filter-bar';

@Component({selector: 'baft-filter-bar', standalone: true, template: `
  <section #root class="bf-filter-bar" tabindex="-1" [attr.aria-label]="label()" [attr.lang]="locale()">
    <strong>{{label()}}</strong>
    @if (filters().length) { <ul class="bf-filter-bar__list">
      @for (filter of filters(); track filter.id) { <li><bdi>{{name(filter)}}</bdi>
        <button #removeButton type="button" [disabled]="disabled()" [attr.data-filter-remove]="filter.id"
          [attr.aria-label]="text().remove(name(filter))" (click)="removeFilter(filter.id, removeButton)">
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 4l8 8m0-8-8 8"/></svg>
        </button></li> }
    </ul><button #clearButton type="button" [disabled]="disabled()" (click)="clearFilters(clearButton)">{{text().clear}}</button> }
    @else { <span class="bf-filter-bar__empty">{{text().empty}}</span> }
  </section>`})
export class BaftFilterBarComponent {
  readonly label = input.required<string>();
  readonly filters = input.required<readonly BaftActiveFilter[]>();
  readonly locale = input('fa');
  readonly disabled = input(false, {transform: booleanAttribute});
  readonly remove = output<string>();
  readonly clear = output<void>();
  private readonly root = viewChild<ElementRef<HTMLElement>>('root');
  protected name = filterName;
  protected text() {return filterBarLabels(this.locale());}
  protected removeFilter(id: string, button: HTMLButtonElement) {
    scheduleFilterFocus(this.root()?.nativeElement ?? null, button, id); this.remove.emit(id);
  }
  protected clearFilters(button: HTMLButtonElement) {
    scheduleFilterFocus(this.root()?.nativeElement ?? null, button); this.clear.emit();
  }
}
