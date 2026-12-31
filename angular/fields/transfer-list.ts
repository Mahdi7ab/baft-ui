import {Component, ElementRef, forwardRef, input, signal, viewChildren} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {BaftFieldAccessor} from './accessor';
import {formatTransferCount, moveTransferItems, setTransferChecked, toggleTransferVisible, transferAnnouncement, transferChecked, transferItems, transferLabels,
  type BaftTransferOption, type TransferAnnouncement, type TransferSide} from '../../shared/fields/transfer-list';
export type {BaftTransferOption} from '../../shared/fields/transfer-list';

@Component({selector: 'baft-transfer-list', standalone: true,
  providers: [{provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => BaftTransferListComponent), multi: true}],
  template: `<fieldset class="bf-transfer" [disabled]="inactive()" [attr.lang]="locale()"><legend>{{label()}}</legend>
    <div class="bf-transfer__layout">
      @for (side of sides; track side) {
        <section class="bf-transfer__side" [attr.aria-label]="text()[side]">
          <strong>{{text()[side]}} <bdi>({{count(side)}})</bdi></strong>
          <label>{{text().search}} · {{text()[side]}}<input #search type="search" [value]="queries()[side]" (input)="setQuery(side, search.value)"></label>
          <button type="button" [disabled]="!enabled(side)" (click)="toggleAll(side)">{{all(side) ? text().unselectAll : text().selectAll}}</button>
          @if (items(side).length) { <ul class="bf-transfer__list" [attr.aria-label]="text()[side]" [attr.tabindex]="inactive() ? -1 : 0">
            @for (item of items(side); track item.id) { <li><label><input #box type="checkbox" [disabled]="item.disabled ?? false"
              [checked]="checked().includes(item.id)" (change)="mark(item.id, box.checked)"><bdi>{{item.label}}</bdi></label></li> }
          </ul> } @else { <p class="bf-transfer__empty">{{queries()[side] ? text().noResults : text().empty}}</p> }
        </section>
        @if (side === 'available') { <div class="bf-transfer__actions">
          @for (action of sides; track action) { <button type="button" [disabled]="!marked(action).length" (click)="move(action)">
            {{action === 'available' ? text().add : text().remove}}</button> }
        </div> }
      }
    </div><p class="bf-transfer__status" role="status" aria-atomic="true">
      @for (notice of status(); track notice.revision) { <span>{{text().moved(notice.count)}}</span> }
    </p>
    @if (name()) { @for (id of value(); track id) { <input type="hidden" [name]="name()" [value]="id"> } }
  </fieldset>`})
export class BaftTransferListComponent extends BaftFieldAccessor<readonly string[]> {
  protected readonly empty: readonly string[] = [];
  readonly label = input.required<string>();
  readonly options = input.required<readonly BaftTransferOption[]>();
  readonly locale = input('fa');
  readonly name = input('');
  readonly sides: readonly TransferSide[] = ['available', 'selected'];
  readonly queries = signal({available: '', selected: ''});
  readonly checked = signal<string[]>([]);
  readonly status = signal<readonly TransferAnnouncement[]>([]);
  private readonly searches = viewChildren('search', {read: ElementRef});
  protected text() {return transferLabels(this.locale());}
  protected items(side: TransferSide) {return transferItems(this.options(), this.value(), side, this.queries()[side]);}
  protected count(side: TransferSide) {return formatTransferCount(transferItems(this.options(), this.value(), side).length, this.locale());}
  protected enabled(side: TransferSide) {return this.items(side).some(o => !o.disabled);}
  protected marked(side: TransferSide) {return transferChecked(this.checked(), this.items(side));}
  protected all(side: TransferSide) {const n = this.items(side).filter(o => !o.disabled).length; return !!n && this.marked(side).length === n;}
  protected setQuery(side: TransferSide, query: string) {this.queries.update(old => ({...old, [side]: query}));}
  protected mark(id: string, selected: boolean) {this.checked.update(old => setTransferChecked(old, id, selected));}
  protected toggleAll(side: TransferSide) {this.checked.update(old => toggleTransferVisible(old, this.items(side)));}
  protected move(side: TransferSide) {
    if (this.inactive()) return;
    const marked = this.marked(side), result = moveTransferItems(this.options(), this.value(), marked, side);
    if (!result.count) return;
    this.commit(result.value); this.checked.update(old => old.filter(id => !marked.includes(id)));
    this.status.update(old => [transferAnnouncement(old[0], result.count)]);
    this.searches()[side === 'available' ? 0 : 1]?.nativeElement.focus();
  }
}
