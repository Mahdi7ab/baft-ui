import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { DialogFrameComponent } from './dialog-frame';
import { feedbackLabels, feedbackNumber, type FeedbackLocale } from '../../shared/feedback/pattern-labels';
export interface PriceWarning { id: number | string; name: string; oldPrice: string; newPrice: string; increasePercent: number }
export interface CodeChange { productId: number | string; productName: string; oldCode?: string | null; newCode: string }
export interface ConfirmDialogData {
  title: string; message: string; confirmLabel?: string; cancelLabel?: string; thresholdPercent?: number;
  priceWarnings?: readonly PriceWarning[]; codeChanges?: readonly CodeChange[];
}
@Component({
  selector: 'app-confirm-dialog', standalone: true, imports: [DialogFrameComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let d = data();
    @let l = labels();
    <baft-dialog-frame [heading]="d.title" [lang]="locale()" [describedBy]="messageId" (dismissed)="result.emit(false)">
      <p [id]="messageId">{{d.message}}</p>
      @if (d.thresholdPercent != null) { <p>{{l.threshold}}: {{number(d.thresholdPercent)}}{{l.percent}}</p> }
      @if (d.codeChanges?.length) {
        <table><caption>{{l.codeChanges}}</caption><thead><tr><th scope="col">{{l.product}}</th><th scope="col">{{l.oldCode}}</th><th scope="col">{{l.newCode}}</th></tr></thead>
          <tbody>@for (c of d.codeChanges; track c.productId) { <tr><th scope="row">{{c.productName}}</th><td><bdi>{{c.oldCode || l.noCode}}</bdi></td><td><bdi>{{c.newCode}}</bdi></td></tr> }</tbody></table>
      }
      @if (d.priceWarnings?.length) {
        <table><caption>{{l.priceWarnings}}</caption><thead><tr><th scope="col">{{l.product}}</th><th scope="col">{{l.oldPrice}}</th><th scope="col">{{l.newPrice}}</th><th scope="col">{{l.increase}}</th></tr></thead>
          <tbody>@for (w of d.priceWarnings; track w.id) { <tr><th scope="row">{{w.name}}</th><td>{{w.oldPrice}}</td><td>{{w.newPrice}}</td><td>{{number(w.increasePercent)}}{{l.percent}}</td></tr> }</tbody></table>
      }
      <footer><button type="button" (click)="result.emit(false)">{{d.cancelLabel || l.cancel}}</button>
        <button type="button" class="danger" (click)="result.emit(true)">{{d.confirmLabel || l.confirm}}</button></footer>
    </baft-dialog-frame>
  `,
})
export class ConfirmDialogComponent {
  private static nextId = 0;
  protected readonly messageId = `baft-confirm-dialog-message-${ConfirmDialogComponent.nextId++}`;
  readonly data = input.required<ConfirmDialogData>();
  readonly locale = input<FeedbackLocale>('fa');
  protected readonly labels = computed(() => feedbackLabels(this.locale()));
  protected number(value: number) { return feedbackNumber(value, this.locale()); }
  readonly result = output<boolean>();
}
