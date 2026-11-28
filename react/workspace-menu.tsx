import type { ReactNode } from 'react';

/** Omits denied entries from both the rendered menu and its keyboard order. */
export function WorkspaceMenu({ allowed, children }: { allowed: boolean; children: ReactNode }) {
  return allowed ? children : null;
}
