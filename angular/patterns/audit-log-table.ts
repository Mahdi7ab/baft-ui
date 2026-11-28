import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
export interface AuditLogEntry {
  id: number | string; actorDisplayName: string; actorPhoneNumber?: string | null;
  action: string; httpMethod: string; route: string; occurredAt: string;
  level: string; workspaceName?: string | null; workshopName?: string | null; storeName?: string | null;
  workspaceType?: string | null; statusCode: number; durationMilliseconds: number;
}
const dateTime = new Intl.DateTimeFormat('fa-IR', { dateStyle:'short', timeStyle:'short', timeZone:'Asia/Tehran' });
function formatDate(value: string) {
  const time = Date.parse(value);
  return Number.isFinite(time) ? dateTime.format(time) : value;
}
function workspace(e: AuditLogEntry) {
  if (e.workshopName) return `کارگاه: ${e.workshopName}`;
  if (e.storeName) return `فروشگاه: ${e.storeName}`;
  if (e.workspaceType === 'platform-admin') return 'مدیریت پلتفرم';
  if (e.workspaceType === 'crm') return 'CRM';
  return e.workspaceName || 'فضای شخصی';
}
function result(code: number) { return code >= 200 && code < 400 ? 'موفق' : `خطا (${code})`; }
function duration(ms: number) { return ms < 1000 ? `${ms} میلی‌ثانیه` : `${(ms/1000).toFixed(1)} ثانیه`; }
function level(value: string) { return value === 'error' ? 'خطا' : value === 'warning' ? 'هشدار' : 'اطلاعات'; }
@Component({
  selector: 'app-audit-log-table', standalone: true, imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (isLoading()) { <p role="status">در حال دریافت آخرین فعالیت‌ها…</p> }
    @else if (hasError()) { <div role="alert">دریافت فعالیت‌ها با خطا مواجه شد. @if (retryable()) { <button type="button" (click)="retryRequested.emit()">تلاش دوباره</button> }</div> }
    @else if (!entries().length) { <p role="status">{{emptyMessage()}}</p> }
    @else { <div class="baft-pattern-audit" dir="rtl"><table aria-label="گزارش آخرین فعالیت کاربران"><thead><tr>
      <th>کاربر</th><th>عملیات</th>@if (showLevel()) { <th>سطح</th> }@if (managementMode()) { <th>فضای کاری</th><th>نتیجه</th> }<th>زمان</th>
    </tr></thead><tbody>@for (e of entries(); track e.id) { <tr>
      <th scope="row">{{e.actorDisplayName || 'کاربر سیستم'}}<small dir="ltr">{{e.actorPhoneNumber}}</small></th>
      <td>{{e.action}}<small dir="ltr">{{e.httpMethod}} · {{e.route}}</small></td>
      @if (showLevel()) { <td>{{level(e.level)}}</td> }@if (managementMode()) { <td>{{workspace(e)}}</td><td>{{result(e.statusCode)}}<small>{{duration(e.durationMilliseconds)}}</small></td> }
      <td><time [attr.datetime]="e.occurredAt">{{formatDate()(e.occurredAt)}}</time></td>
    </tr> }</tbody></table></div> }
  `,
})
export class AuditLogTableComponent {
  readonly entries = input<readonly AuditLogEntry[]>([]);
  readonly isLoading = input(false);
  readonly hasError = input(false);
  readonly managementMode = input(false);
  readonly showLevel = input(false);
  readonly retryable = input(true);
  readonly emptyMessage = input('هنوز فعالیتی ثبت نشده است');
  readonly formatDate = input(formatDate);
  readonly retryRequested = output<void>();
  protected readonly workspace = workspace;
  protected readonly level = level;
  protected readonly result = result;
  protected readonly duration = duration;
}
