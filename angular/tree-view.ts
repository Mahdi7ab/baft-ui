import {NgTemplateOutlet} from '@angular/common';
import {Component, computed, ElementRef, input, output, signal, viewChild} from '@angular/core';
import {focusTreeItem, handleTreeKey, observeTreeFocus, toggleTreeId, visibleTree, type BaftTreeNode} from '../shared/tree-view';
export type {BaftTreeNode} from '../shared/tree-view';

@Component({selector: 'baft-tree-view', standalone: true, imports: [NgTemplateOutlet], template: `
  <div #root class="bf-tree" role="tree" [attr.aria-label]="label()" (keydown)="key($event, root)">
    <ng-container *ngTemplateOutlet="branch; context: {$implicit: nodes(), level: 1, disabled: false}" />
    <ng-template #branch let-items let-level="level" let-parentDisabled="disabled">
      @for (node of items; track node.id) {
        <div role="treeitem" [attr.data-tree-id]="node.id" [attr.tabindex]="tabId() === node.id ? 0 : -1"
          [attr.aria-level]="level" [attr.aria-selected]="selectedId() === node.id"
          [attr.aria-expanded]="node.children?.length ? expandedIds().includes(node.id) : null"
          [attr.aria-disabled]="parentDisabled || node.disabled ? true : null" (focus)="active.set(node.id)">
          <div class="bf-tree-row" (click)="select(node, root, parentDisabled || !!node.disabled)">
            <span class="bf-tree-expander" aria-hidden="true" [attr.data-branch]="node.children?.length ? '' : null"
              [attr.data-expanded]="expandedIds().includes(node.id) ? '' : null" (click)="expand($event, node, root, parentDisabled || !!node.disabled)"></span>
            <span class="bf-tree-label">{{node.label}}</span>
          </div>
          @if (node.children?.length && expandedIds().includes(node.id)) {
            <div class="bf-tree-group" role="group"><ng-container *ngTemplateOutlet="branch; context: {$implicit: node.children, level: level + 1, disabled: parentDisabled || !!node.disabled}" /></div>
          }
        </div>
      }
    </ng-template>
  </div>`})
export class BaftTreeViewComponent {
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  private stopObserving?: () => void;
  ngAfterViewInit() {this.stopObserving = observeTreeFocus(this.root().nativeElement);}
  ngOnDestroy() {this.stopObserving?.();}
  readonly label = input.required<string>();
  readonly nodes = input.required<readonly BaftTreeNode[]>();
  readonly selectedId = input<string>();
  readonly expandedIds = input<readonly string[]>([]);
  readonly selectedChange = output<string>();
  readonly expandedChange = output<string[]>();
  protected readonly active = signal<string | undefined>(undefined);
  private readonly entries = computed(() => visibleTree(this.nodes(), this.expandedIds()));
  protected readonly tabId = computed(() => [this.active(), this.selectedId(), this.entries()[0]?.node.id]
    .find(id => this.entries().some(entry => entry.node.id === id)));
  private toggle(id: string) { this.expandedChange.emit(toggleTreeId(this.expandedIds(), id)); }
  protected select(node: BaftTreeNode, root: HTMLElement, disabled: boolean) {
    focusTreeItem(root, node.id);
    if (!disabled) this.selectedChange.emit(node.id);
  }
  protected expand(event: MouseEvent, node: BaftTreeNode, root: HTMLElement, disabled: boolean) {
    if (!node.children?.length) return;
    event.stopPropagation();
    focusTreeItem(root, node.id);
    if (!disabled) this.toggle(node.id);
  }
  protected key(event: KeyboardEvent, root: HTMLElement) {
    handleTreeKey(event, root, this.entries(), id => this.toggle(id), id => this.selectedChange.emit(id));
  }
}
