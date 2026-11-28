import { Component, computed, input, output, signal } from '@angular/core';
import { cellText, cycleSort, tableRows, type CrudColumn, type CrudAction, type CrudSort } from './table-model';
@Component({selector:'baft-generic-crud-table', templateUrl:'./table.html'})
export class GenericCrudTableComponent<T> {
  readonly rows = input.required<readonly T[]>();
  readonly columns = input.required<readonly CrudColumn<T>[]>();
  readonly rowKey = input.required<(row:T) => string | number>();
  readonly title = input('');
  readonly description = input('');
  readonly loading = input(false);
  readonly error = input('');
  readonly actions = input<readonly CrudAction<T>[]>([]);
  readonly showAdd = input(false);
  readonly add = output<void>();
  readonly action = output<{id:string; row:T}>();
  readonly query = signal('');
  readonly sort = signal<CrudSort | null>(null);
  readonly visible = computed(() => this.columns().filter(c => c.showOnTable !== false));
  readonly data = computed(() => tableRows(this.rows(), this.visible(), this.query(), this.sort()));
  readonly text = cellText<T>;
  order(key:string) { this.sort.update(s => cycleSort(s,key)); }
}
