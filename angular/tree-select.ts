import {ChangeDetectionStrategy, Component, computed, input, output, signal} from '@angular/core';
import {BaftTreeViewComponent} from './tree-view';
import {closeTreeSelect, treeSelectModel} from '../shared/tree-select';
import {toggleTreeId, type BaftTreeNode} from '../shared/tree-view';

@Component({selector: 'baft-tree-select', standalone: true, imports: [BaftTreeViewComponent],
  changeDetection: ChangeDetectionStrategy.OnPush, template: `
  @let m = model(); <section class="bf-tree-select" [attr.lang]="locale()" [attr.dir]="dir() || null" [attr.aria-label]="label()">
    @if (m.error !== null) {<p role="status">{{m.error}}</p>} @else {
      <details #details (toggle)="onToggle(details)" (keydown)="key($event, details)">
        <summary><strong>{{label()}}</strong><span>{{m.selectedLabel ?? placeholder() ?? m.text.placeholder}}</span></summary>
        <div class="bf-tree-select__panel">
          <label>{{m.text.search}}<input type="search" [value]="query()" (input)="search($any($event.target).value)"/></label>
          @if (m.nodes.length) {<baft-tree-view [label]="label()" [nodes]="m.nodes" [expandedIds]="expanded()"
            [selectedId]="selectedId()" (expandedChange)="expanded.set($event)" (selectedChange)="select($event, details)"/>}
          @else {<p role="status">{{m.text.empty}}</p>}
        </div>
      </details>
    }
  </section>`})
export class BaftTreeSelectComponent {
  readonly label = input.required<string>(); readonly nodes = input.required<readonly BaftTreeNode[]>();
  readonly selectedId = input<string>(); readonly placeholder = input<string>(); readonly locale = input('fa');
  readonly dir = input<'rtl' | 'ltr'>(); readonly selectChange = output<string>();
  protected readonly query = signal(''); protected readonly expanded = signal<string[]>([]);
  protected readonly model = computed(() => treeSelectModel(this.nodes(), this.selectedId(), this.query(), this.locale()));
  protected onToggle(details: HTMLDetailsElement) {
    if (!details.open) {this.query.set(''); this.expanded.set([]); return;}
    const m = treeSelectModel(this.nodes(), this.selectedId(), this.query(), this.locale());
    this.expanded.set(m.error !== null ? [] : this.query().trim() ? m.branches : m.selectedPath);
  }
  protected search(query: string) {
    const m = treeSelectModel(this.nodes(), this.selectedId(), query, this.locale());
    this.query.set(query); this.expanded.set(m.error !== null ? [] : query.trim() ? m.branches : m.selectedPath);
  }
  protected select(id: string, details: HTMLDetailsElement) {
    const m = this.model();
    if (m.error !== null) return;
    if (!m.canSelect(id)) {this.expanded.update(ids => toggleTreeId(ids, id)); return;}
    closeTreeSelect(details); this.selectChange.emit(id);
  }
  protected key(event: KeyboardEvent, details: HTMLDetailsElement) {
    if (event.key === 'Escape') {event.preventDefault(); closeTreeSelect(details);}
  }
}
