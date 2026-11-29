import React, {useId, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import type {BaftShellGroup, BaftShellTheme} from './types';
export type * from './types';

export function BaftLoadingBar({label = 'در حال بارگذاری'}: {label?: string}) {
  return <progress className="bf-shell-progress" aria-label={label}/>;
}
export function BaftSplash({children = 'در حال بارگذاری…'}: {children?: ReactNode}) {
  return <div className="bf-shell-splash" role="status">{children}</div>;
}
export interface BaftAppShellProps {
  groups?: readonly BaftShellGroup[];
  /** Exact link href supplied by the host router. Changing it closes the mobile navigation. */
  currentRoute?: string;
  brand?: ReactNode; toolbar?: ReactNode; accountActions?: ReactNode; notifications?: ReactNode; children?: ReactNode;
  palette?: string; theme?: BaftShellTheme; onThemeChange?: (theme: BaftShellTheme) => void;
  loading?: boolean; showSplash?: boolean; splash?: ReactNode;
  navigationLabel?: string; themeLabel?: string; loadingLabel?: string; skipLabel?: string;
}
export function BaftAppShell({groups = [], currentRoute, brand, toolbar, accountActions, notifications, children,
  palette, theme, onThemeChange, loading, showSplash, splash, navigationLabel = 'ناوبری', themeLabel = 'حالت تیره',
  loadingLabel = 'در حال بارگذاری', skipLabel = 'رفتن به محتوا'}: BaftAppShellProps) {
  const id = useId(), trigger = useRef<HTMLButtonElement>(null), main = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false), [localTheme, setLocalTheme] = useState<BaftShellTheme>('light');
  const [previousRoute, setPreviousRoute] = useState(currentRoute);
  // Toolbar links and browser history bypass the sidebar's link handlers.
  if (previousRoute !== currentRoute) {
    setPreviousRoute(currentRoute);
    setExpanded(false);
  }
  const dark = (theme ?? localTheme) === 'dark';
  function close(destination: HTMLElement | null) {
    if (!expanded || !trigger.current?.getClientRects().length) return;
    setExpanded(false); destination?.focus();
  }
  return <div className="bf-shell" data-palette={palette} data-theme={dark ? 'dark' : 'light'}>
    {showSplash && <BaftSplash>{splash ?? loadingLabel}</BaftSplash>}
    <div className="bf-shell-layout" hidden={showSplash}>
      <a className="bf-shell-skip" href={'#'+id+'-main'} onClick={e => { e.preventDefault(); main.current?.focus(); }}>{skipLabel}</a>
      <header className="bf-shell-header">{brand}{toolbar}<div className="bf-shell-actions">{notifications}{accountActions}
        <button type="button" aria-pressed={dark} onClick={() => {
          const next = dark ? 'light' : 'dark'; if (theme === undefined) setLocalTheme(next); onThemeChange?.(next);
        }}>{themeLabel}</button></div></header>
      {loading && <BaftLoadingBar label={loadingLabel}/>}
      {groups.length > 0 && <aside className="bf-shell-side" onKeyDown={event => {
        if (event.key === 'Escape' && !event.defaultPrevented) close(trigger.current);
      }}>
        <button type="button" className="bf-shell-toggle" ref={trigger} aria-expanded={expanded} aria-controls={id+'-nav'}
          onClick={() => setExpanded(!expanded)}>{navigationLabel}</button>
        <nav id={id+'-nav'} aria-label={navigationLabel} data-expanded={expanded}>
          {groups.map(group => <details key={group.label} open><summary>{group.label}</summary>
            {group.links.map(link => <a key={link.href} href={link.href} aria-current={link.href === currentRoute ? 'page' : undefined}
              onClick={e => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) close(main.current); }}>{link.label}</a>)}
          </details>)}
        </nav>
      </aside>}
      <main className="bf-shell-main" id={id+'-main'} ref={main} tabIndex={-1} aria-busy={!!loading}>{children}</main>
    </div>
  </div>;
}
