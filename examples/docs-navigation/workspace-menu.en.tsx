import {useState} from 'react';
import {WorkspaceMenu} from '../../react';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

const views = {
  orders: {label: 'Orders', summary: 'Review orders awaiting dispatch planning.'},
  shipments: {label: 'Dispatch schedule', summary: 'Review the delivery windows scheduled for the warehouses.'},
  access: {label: 'Manage access', summary: 'Only users in the workspace manager role can see this sample view.'},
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
    <div lang="en" dir="ltr" data-example="workspace-menu">
      <style>{exampleStyles}</style>
      <p>Switching roles in the Shipping Operations workspace affects this example only. It does not enforce access control.</p>
      <div className="ui-nav">
        <label className="workspace-role">
          <input type="checkbox" checked={canManage} onChange={event => changeRole(event.currentTarget.checked)} />
          Workspace manager role
        </label>
        <nav className="ui-nav-row" aria-label="Shipping Operations workspace options">
          {viewButton('orders')}
          {viewButton('shipments')}
          <WorkspaceMenu allowed={canManage}>{viewButton('access')}</WorkspaceMenu>
        </nav>
        <p role="status" data-example-status="workspace-view"><strong>{views[view].label}:</strong> {views[view].summary}</p>
      </div>
    </div>
  );
}
