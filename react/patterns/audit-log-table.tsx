import React from 'react';
import {auditLogMessages, type ReportLocale} from '../../shared/patterns/report-locales';

export interface AuditLogEntry {
  id: number | string; actorDisplayName: string; actorPhoneNumber?: string | null;
  action: string; httpMethod: string; route: string; occurredAt: string;
  level: string; workspaceName?: string | null; workshopName?: string | null; storeName?: string | null;
  workspaceType?: string | null; statusCode: number; durationMilliseconds: number;
}
export interface AuditLogTableProps {
  entries?: readonly AuditLogEntry[]; isLoading?: boolean; hasError?: boolean; managementMode?: boolean;
  locale?: ReportLocale; showLevel?: boolean; emptyMessage?: string; formatDate?: (value: string) => string; onRetry?: () => void;
}
export function AuditLogTable({entries = [], isLoading, hasError, managementMode, showLevel, locale = 'fa', emptyMessage, formatDate, onRetry}: AuditLogTableProps) {
  const text = auditLogMessages[locale];
  if (isLoading) return <p role="status">{text.loading}</p>;
  if (hasError) return <div role="alert">{text.failed} {onRetry && <button type="button" onClick={onRetry}>{text.retry}</button>}</div>;
  if (!entries.length) return <p role="status">{emptyMessage ?? text.empty}</p>;
  const date = formatDate ?? text.formatDate;
  return <div className="baft-pattern-audit"><table aria-label={text.label}><thead><tr>
    <th>{text.user}</th><th>{text.action}</th>{showLevel && <th>{text.level}</th>}
    {managementMode && <><th>{text.workspace}</th><th>{text.result}</th></>}<th>{text.time}</th>
  </tr></thead><tbody>{entries.map(e => <tr key={e.id}>
    <th scope="row">{e.actorDisplayName || text.systemUser}<small dir="ltr">{e.actorPhoneNumber}</small></th>
    <td>{e.action}<small dir="ltr">{e.httpMethod} · {e.route}</small></td>
    {showLevel && <td>{text.levelName(e.level)}</td>}
    {managementMode && <><td>{text.workspaceName(e)}</td><td>{text.resultName(e.statusCode)}<small>{text.duration(e.durationMilliseconds)}</small></td></>}
    <td><time dateTime={e.occurredAt}>{date(e.occurredAt)}</time></td>
  </tr>)}</tbody></table></div>;
}
