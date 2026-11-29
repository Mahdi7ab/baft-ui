import {useState} from 'react';
import {WorkspaceMenu} from '../../react';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

const views = {
  orders: {label: 'سفارش‌ها', summary: 'سفارش‌های منتظر هماهنگی ارسال را مرور کنید.'},
  shipments: {label: 'برنامهٔ ارسال', summary: 'بازه‌های تحویل ثبت‌شده برای انبارها را مرور کنید.'},
  access: {label: 'مدیریت دسترسی‌ها', summary: 'این نمای نمونه فقط برای نقش مدیر فضای کاری نمایش داده می‌شود.'},
} as const;
type WorkspaceView = keyof typeof views;

const exampleStyles = `
  [data-example="workspace-menu"] .ui-nav { max-inline-size: 26rem; }
  [data-example="workspace-menu"] .workspace-role {
    display: flex; align-items: center; gap: var(--ui-space-2);
    min-block-size: var(--ui-control-touch); cursor: pointer;
  }
  [data-example="workspace-menu"] .workspace-role input { margin: 0; accent-color: var(--ui-primary); }
  [data-example="workspace-menu"] nav { justify-content: flex-start; }
  [data-example="workspace-menu"] nav button { min-block-size: var(--ui-control-touch); }
  [data-example="workspace-menu"] button[aria-current="true"] {
    border-color: var(--ui-primary); background: var(--ui-surface-muted); font-weight: 600;
  }
`;

export function WorkspaceMenuDemo() {
  const [canManage, setCanManage] = useState(false);
  const [view, setView] = useState<WorkspaceView>('orders');

  function changeRole(isManager: boolean) {
    setCanManage(isManager);
    if (!isManager && view === 'access') setView('orders');
  }

  function viewButton(key: WorkspaceView) {
    return <button type="button" aria-current={view === key ? 'true' : undefined}
      data-workspace-view={key} onClick={() => setView(key)}>{views[key].label}</button>;
  }

  return (
    <div lang="fa" dir="rtl" data-example="workspace-menu">
      <style>{exampleStyles}</style>
      <p>در فضای کاری «عملیات ارسال»، نقش مدیر فقط در همین نمونه تغییر می‌کند. این نمایش جایگزین کنترل دسترسی نیست.</p>
      <div className="ui-nav">
        <label className="workspace-role">
          <input type="checkbox" checked={canManage} onChange={event => changeRole(event.currentTarget.checked)} />
          نقش مدیر فضای کاری
        </label>
        <nav className="ui-nav-row" aria-label="گزینه‌های فضای کاری عملیات ارسال">
          {viewButton('orders')}
          {viewButton('shipments')}
          <WorkspaceMenu allowed={canManage}>{viewButton('access')}</WorkspaceMenu>
        </nav>
        <p role="status" data-example-status="workspace-view"><strong>{views[view].label}:</strong> {views[view].summary}</p>
      </div>
    </div>
  );
}
