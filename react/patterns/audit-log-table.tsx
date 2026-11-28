import React from 'react';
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
export interface AuditLogTableProps {
  entries?: readonly AuditLogEntry[]; isLoading?: boolean; hasError?: boolean; managementMode?: boolean;
  showLevel?: boolean; emptyMessage?: string; formatDate?: (value:string) => string; onRetry?: () => void;
}
export function AuditLogTable({entries=[],isLoading,hasError,managementMode,showLevel,emptyMessage='هنوز فعالیتی ثبت نشده است',formatDate:date=formatDate,onRetry}: AuditLogTableProps) {
  if (isLoading) return <p role="status">در حال دریافت آخرین فعالیت‌ها…</p>;
  if (hasError) return <div role="alert">دریافت فعالیت‌ها با خطا مواجه شد. {onRetry && <button type="button" onClick={onRetry}>تلاش دوباره</button>}</div>;
  if (!entries.length) return <p role="status">{emptyMessage}</p>;
  return <div className="baft-pattern-audit" dir="rtl"><table aria-label="گزارش آخرین فعالیت کاربران"><thead><tr>
    <th>کاربر</th><th>عملیات</th>{showLevel && <th>سطح</th>}{managementMode && <><th>فضای کاری</th><th>نتیجه</th></>}<th>زمان</th>
  </tr></thead><tbody>{entries.map(e => <tr key={e.id}>
    <th scope="row">{e.actorDisplayName || 'کاربر سیستم'}<small dir="ltr">{e.actorPhoneNumber}</small></th>
    <td>{e.action}<small dir="ltr">{e.httpMethod} · {e.route}</small></td>
    {showLevel && <td>{level(e.level)}</td>}{managementMode && <><td>{workspace(e)}</td><td>{result(e.statusCode)}<small>{duration(e.durationMilliseconds)}</small></td></>}
    <td><time dateTime={e.occurredAt}>{date(e.occurredAt)}</time></td>
  </tr>)}</tbody></table></div>;
}
