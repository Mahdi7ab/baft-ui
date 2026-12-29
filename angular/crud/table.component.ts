import { afterRenderEffect, Component, computed, ElementRef, input, output, signal, viewChild } from '@angular/core';
import { cellText, crudTableMessages, cycleSort, tableRows, type CrudColumn, type CrudAction, type CrudSort, type CrudTableLocale } from './table-model';
import {gridIcons} from '../../grid/icons';
import {observeScrollOverflow} from '../../shared/scroll';
@Component({selector:'baft-generic-crud-table', templateUrl:'./table.html', host: {style: 'display: block; min-inline-size: 0'}})
export class GenericCrudTableComponent<T> {
  readonly rows = input.required<readonly T[]>();
  readonly columns = input.required<readonly CrudColumn<T>[]>();
  readonly rowKey = input.required<(row:T) => string | number>();
  readonly title = input('');
  readonly description = input('');
  readonly locale = input<CrudTableLocale>('en');
  readonly loading = input(false);
  readonly error = input('');
  readonly actions = input<readonly CrudAction<T>[]>([]);
  readonly showAdd = input(false);
  readonly add = output<void>();
  readonly action = output<{id:string; row:T}>();
  readonly query = signal('');
  readonly sort = signal<CrudSort | null>(null);
  protected readonly messages = computed(() => crudTableMessages[this.locale()]);
  protected readonly icons = gridIcons;
  protected readonly scrollable = signal(false);
  private readonly scroll = viewChild<ElementRef<HTMLElement>>('scroll');
  constructor() {
    afterRenderEffect(onCleanup => {
      const element = this.scroll()?.nativeElement;
      if (element) onCleanup(observeScrollOverflow(element, value => this.scrollable.set(value)));
      else this.scrollable.set(false);
    });
  }
  readonly visible = computed(() => this.columns().filter(c => c.showOnTable !== false));
  readonly data = computed(() => tableRows(this.rows(), this.visible(), this.query(), this.sort()));
  readonly text = cellText<T>;
  order(key:string) { this.sort.update(s => cycleSort(s,key)); }
}
