import {ChangeDetectionStrategy, Component, ElementRef, booleanAttribute, computed, input, output, signal, viewChild} from '@angular/core';
import {boardMove, focusBoardCard, kanbanModel, type BaftBoardCard, type BaftBoardColumn, type BaftBoardMove} from '../shared/kanban-board';
export type {BaftBoardCard, BaftBoardColumn, BaftBoardMove} from '../shared/kanban-board';

@Component({selector: 'baft-kanban-board', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@let m = model(); <section #root class="bf-kanban" [attr.aria-label]="label()" [attr.lang]="locale()" [attr.dir]="dir() || null">
    <h2 class="bf-kanban__title">{{label()}}</h2>
    @if (movable() && !disabled() && m.error === null) {<p class="bf-kanban__hint">{{m.text.hint}}</p>}
    @if (m.error !== null) {<p class="bf-chart-empty">{{m.error}}</p>} @else {
      <div class="bf-kanban__columns">
        @for (column of m.groups; track column.id) {
          <section class="bf-kanban__column" [attr.data-board-column]="column.id" [attr.data-over]="over() === column.id || null"
            (dragover)="dragOver($event, column.id)" (dragleave)="dragLeave($event)" (drop)="drop($event, column.id)">
            <header class="bf-kanban__header"><h3><bdi>{{column.label}}</bdi></h3><span>{{column.count}}</span></header>
            @if (!column.cards.length) {<p class="bf-kanban__empty">{{m.text.noCards}}</p>}
            @for (card of column.cards; track card.id) {
              <article class="bf-kanban__card" [attr.data-board-card]="card.id">
                <div class="bf-kanban__card-title"><strong><bdi>{{card.title}}</bdi></strong>
                  @if (movable() && !disabled()) {<span class="bf-kanban__handle" draggable="true" aria-hidden="true"
                    (dragstart)="dragStart($event, card.id)" (dragend)="endDrag()">⠿</span>}
                </div>
                @if (card.description) {<p><bdi>{{card.description}}</bdi></p>}
                @if (movable()) {<label class="bf-kanban__move"><span>{{m.text.move}}</span>
                  <select [attr.aria-label]="m.text.move + ': ' + card.title" [disabled]="disabled()" (change)="selectMove($event, card.id)">
                    @for (target of columns(); track target.id) {<option [value]="target.id" [selected]="target.id === card.columnId">{{target.label}}</option>}
                  </select></label>}
              </article>
            }
          </section>
        }
      </div>
    }
    <span class="bf-kanban__status" role="status" aria-live="polite">{{status()}}</span>
  </section>`})
export class BaftKanbanBoardComponent {
  readonly label = input.required<string>(); readonly columns = input.required<readonly BaftBoardColumn[]>();
  readonly cards = input.required<readonly BaftBoardCard[]>(); readonly movable = input(false, {transform: booleanAttribute});
  readonly disabled = input(false, {transform: booleanAttribute});
  readonly locale = input('fa'); readonly dir = input<'rtl' | 'ltr'>(); readonly cardMove = output<BaftBoardMove>();
  protected readonly model = computed(() => kanbanModel(this.columns(), this.cards(), this.locale()));
  protected readonly over = signal<string | null>(null); protected readonly status = signal('');
  private readonly root = viewChild<ElementRef<HTMLElement>>('root'); private dragging: string | null = null;
  protected dragStart(event: DragEvent, id: string) {
    if (!this.movable() || this.disabled() || !event.dataTransfer) {event.preventDefault(); return;}
    this.dragging = id; event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', id);
  }
  protected dragOver(event: DragEvent, column: string) {
    if (this.dragging && this.movable() && !this.disabled() && boardMove(this.columns(), this.cards(), this.dragging, column)) {
      event.preventDefault(); this.over.set(column);
    }
  }
  protected dragLeave(event: DragEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) this.over.set(null);
  }
  protected drop(event: DragEvent, column: string) {
    if (this.dragging && this.movable() && !this.disabled()) {event.preventDefault(); this.move(this.dragging, column, false);}
    this.endDrag();
  }
  protected endDrag() {this.dragging = null; this.over.set(null);}
  protected selectMove(event: Event, cardId: string) {
    const select = event.currentTarget as HTMLSelectElement, target = select.value;
    select.value = this.cards().find(card => card.id === cardId)?.columnId ?? '';
    this.move(cardId, target, true);
  }
  private move(cardId: string, columnId: string, restoreFocus: boolean) {
    if (!this.movable() || this.disabled()) return;
    const request = boardMove(this.columns(), this.cards(), cardId, columnId);
    if (!request) return;
    const text = this.model().text;
    this.status.set(text.requested + ': ' + this.cards().find(c => c.id === cardId)?.title + ' ' + text.to + ' ' + this.columns().find(c => c.id === columnId)?.label);
    this.cardMove.emit(request);
    if (restoreFocus) focusBoardCard(this.root()?.nativeElement, request);
  }
}
