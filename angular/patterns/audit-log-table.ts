import {ChangeDetectionStrategy, Component, computed, input, output, type Signal} from '@angular/core';
import {auditLogMessages, type ReportLocale} from '../../shared/patterns/report-locales';

export interface AuditLogEntry {
  id: number | string; actorDisplayName: string; actorPhoneNumber?: string | null;
  action: string; httpMethod: string; route: string; occurredAt: string;
  level: string; workspaceName?: string | null; workshopName?: string | null; storeName?: string | null;
  workspaceType?: string | null; statusCode: number; durationMilliseconds: number;
}
@Component({
  selector: 'app-audit-log-table', standalone: true, imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let text = messages();
    @if (isLoading()) { <p role="status">{{text.loading}}</p> }
    @else if (hasError()) { <div role="alert">{{text.failed}} @if (retryable()) { <button type="button" (click)="retryRequested.emit()">{{text.retry}}</button> }</div> }
    @else if (!entries().length) { <p role="status">{{emptyMessage() ?? text.empty}}</p> }
    @else { <div class="baft-pattern-audit"><table [attr.aria-label]="text.label"><thead><tr>
      <th>{{text.user}}</th><th>{{text.action}}</th>@if (showLevel()) { <th>{{text.level}}</th> }
      @if (managementMode()) { <th>{{text.workspace}}</th><th>{{text.result}}</th> }<th>{{text.time}}</th>
    </tr></thead><tbody>@for (e of entries(); track e.id) { <tr>
      <th scope="row">{{e.actorDisplayName || text.systemUser}}<small dir="ltr">{{e.actorPhoneNumber}}</small></th>
      <td>{{e.action}}<small dir="ltr">{{e.httpMethod}} · {{e.route}}</small></td>
      @if (showLevel()) { <td>{{text.levelName(e.level)}}</td> }
      @if (managementMode()) { <td>{{text.workspaceName(e)}}</td><td>{{text.resultName(e.statusCode)}}<small>{{text.duration(e.durationMilliseconds)}}</small></td> }
      <td><time [attr.datetime]="e.occurredAt">{{formatDate()(e.occurredAt)}}</time></td>
    </tr> }</tbody></table></div> }
  `,
})
export class AuditLogTableComponent {
  readonly locale = input<ReportLocale>('fa');
  readonly entries = input<readonly AuditLogEntry[]>([]);
  readonly isLoading = input(false);
  readonly hasError = input(false);
  readonly managementMode = input(false);
  readonly showLevel = input(false);
  readonly retryable = input(true);
  protected readonly messages: Signal<(typeof auditLogMessages)[ReportLocale]> = computed(() => auditLogMessages[this.locale()]);
  readonly emptyMessage = input<string>();
  readonly formatDate = input((value: string) => this.messages().formatDate(value));
  readonly retryRequested = output<void>();
}
