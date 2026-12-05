import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { DialogFrameComponent } from './dialog-frame';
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
    <baft-dialog-frame [heading]="d.title" [describedBy]="messageId" (dismissed)="result.emit(false)">
      <p [id]="messageId">{{d.message}}</p>
      @if (d.thresholdPercent != null) { <p>آستانهٔ هشدار افزایش قیمت: {{d.thresholdPercent}}٪</p> }
      @if (d.codeChanges?.length) {
        <table><caption>تغییر کد محصولات</caption><thead><tr><th>محصول</th><th>کد قبلی</th><th>کد جدید</th></tr></thead>
          <tbody>@for (c of d.codeChanges; track c.productId) { <tr><th>{{c.productName}}</th><td><bdi>{{c.oldCode || 'بدون کد'}}</bdi></td><td><bdi>{{c.newCode}}</bdi></td></tr> }</tbody></table>
      }
      @if (d.priceWarnings?.length) {
        <table><caption>هشدارهای افزایش قیمت</caption><thead><tr><th>محصول</th><th>قیمت قبلی</th><th>قیمت جدید</th><th>افزایش</th></tr></thead>
          <tbody>@for (w of d.priceWarnings; track w.id) { <tr><th>{{w.name}}</th><td>{{w.oldPrice}}</td><td>{{w.newPrice}}</td><td>{{w.increasePercent.toLocaleString('fa-IR')}}٪</td></tr> }</tbody></table>
      }
      <footer><button type="button" (click)="result.emit(false)">{{d.cancelLabel || 'انصراف'}}</button>
        <button type="button" class="danger" (click)="result.emit(true)">{{d.confirmLabel || 'حذف شود'}}</button></footer>
    </baft-dialog-frame>
  `,
})
export class ConfirmDialogComponent {
  private static nextId = 0;
  protected readonly messageId = `baft-confirm-dialog-message-${ConfirmDialogComponent.nextId++}`;
  readonly data = input.required<ConfirmDialogData>();
  readonly result = output<boolean>();
}
