import React from 'react';
export interface PlatformAdminPageShellProps {
  title: string; eyebrow?: string; description?: string; showHeader?: boolean;
  icon?: React.ReactNode; actions?: React.ReactNode; children?: React.ReactNode;
}
export function PlatformAdminPageShell({title, eyebrow='مدیریت پلتفرم', description, showHeader=true, icon, actions, children}: PlatformAdminPageShellProps) {
  return <section dir="rtl" className="baft-pattern-admin">{showHeader && <header>
    <span aria-hidden="true">{icon}</span><div><small>{eyebrow}</small><h1>{title}</h1>{description && <p>{description}</p>}</div>
    <div className="baft-admin-actions">{actions}</div>
  </header>}{children}</section>;
}
