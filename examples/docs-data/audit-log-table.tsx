import {useState} from 'react';
import {AuditLogTable, type AuditLogEntry} from '../../react';
import '../../styles/tokens.css';
import '../../styles/pattern-audit.css';

const entries: readonly AuditLogEntry[] = [
  {
    id: 3, actorDisplayName: '', action: 'همگام‌سازی وضعیت ارسال',
    httpMethod: 'POST', route: '/shipments/sync', occurredAt: '2025-04-09T07:25:00Z',
    level: 'error', workspaceName: 'عملیات ارسال', statusCode: 503, durationMilliseconds: 1240,
  },
  {
    id: 2, actorDisplayName: 'نرگس احمدی', action: 'درخواست لغو ارسال',
    httpMethod: 'PATCH', route: '/shipments/1028', occurredAt: '2025-04-09T07:05:00Z',
    level: 'warning', workshopName: 'نخ و نقش', statusCode: 409, durationMilliseconds: 180,
  },
  {
    id: 1, actorDisplayName: 'سامان کریمی', action: 'ثبت سفارش',
    httpMethod: 'POST', route: '/orders', occurredAt: '2025-04-09T06:40:00Z',
    level: 'info', storeName: 'خانهٔ بافت', statusCode: 201, durationMilliseconds: 240,
  },
];

const exampleStyles = `
  .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }
  .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-inline-size: 0; max-inline-size: 100%; overflow-wrap: anywhere; min-block-size: var(--ui-control-touch); cursor: pointer; }
  .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }
  .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
  .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }
  .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
  .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }
  .docs-audit-scroll table { min-inline-size: 23rem; }
  .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }
`;

export default function AuditLogTableExample() {
  const [showLevel, setShowLevel] = useState(false);
  const [managementMode, setManagementMode] = useState(false);

  return (
    <div lang="fa" dir="rtl" style={{minInlineSize: 0}}>
      <style>{exampleStyles}</style>
      <p>با گزینه‌های زیر، سطح رویداد یا فضای کاری، نتیجه و مدت اجرای هر درخواست را در جدول ببینید.</p>
      <div className="docs-audit-options">
        <label><input type="checkbox" checked={showLevel} onChange={event => setShowLevel(event.currentTarget.checked)} />نمایش سطح رویداد</label>
        <label><input type="checkbox" checked={managementMode} onChange={event => setManagementMode(event.currentTarget.checked)} />نمایش جزئیات مدیریتی</label>
      </div>
      <div className="docs-audit-scroll" role="region" aria-label="ناحیهٔ پیمایش سوابق تغییرات" tabIndex={0} data-management={managementMode}>
        <AuditLogTable entries={entries} showLevel={showLevel} managementMode={managementMode} />
      </div>
    </div>
  );
}
