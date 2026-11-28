import React from 'react';

/** Keep content mounted but unavailable to pointer, keyboard and AT while busy. */
export function BusyIndicator({ busy, label = 'در حال پردازش', children }: {
  busy: boolean; label?: string; children?: React.ReactNode;
}) {
  return <div className="bf-busy-region">
    <div aria-busy={busy} inert={busy}>{children}</div>
    <div role="status" className="bf-busy-status">{busy && <span>{label}</span>}</div>
  </div>;
}
