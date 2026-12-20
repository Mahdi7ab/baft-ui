import {normalizeProgress} from '../../shared/feedback/progress';
import React, {useId, useRef, useState, useSyncExternalStore} from 'react';
import type {ReactNode} from 'react';
import {BaftMenu, baftMenuIcons, type BaftMenuIcon, type BaftMenuMode} from '../navigation/menu';
import {defaultNavigationModeLabels, focusShellContent, menuModeIcons, narrowShellQuery, nextMenuMode} from '../../shared/menu/shell';
import type {BaftShellGroup} from './types';
import {listenForColorScheme, resolveTheme, systemDarkQuery, type BaftThemeMode, type BaftThemeModeLabels} from '../../shared/menu/theme';
import {BaftThemeToggle} from './theme-toggle';
export * from './theme-toggle';
export type * from './types';

function subscribeToNarrowShell(notify: () => void) {
  const query = window.matchMedia(narrowShellQuery);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
}
const isNarrowShell = () => window.matchMedia(narrowShellQuery).matches;
const serverMediaFallback = () => false;
const systemMedia = () => window.matchMedia?.(systemDarkQuery);
const subscribeToSystem = (notify: () => void) => listenForColorScheme(systemMedia(), notify);
const isSystemDark = () => systemMedia()?.matches ?? false;
const noSubscription = () => () => {};

function ShellNavigationIcon({path}: {path: BaftMenuIcon}) {
  return <svg className="bf-menu-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={path}/></svg>;
}

export function BaftLoadingBar({label = 'در حال بارگذاری', value, max}: {label?: string; value?: number | null; max?: number}) {
  return <progress className="bf-shell-progress" aria-label={label} {...normalizeProgress(value, max)}/>;
}
export function BaftSplash({children = 'در حال بارگذاری…'}: {children?: ReactNode}) {
  return <div className="bf-shell-splash" role="status">{children}</div>;
}
export interface BaftAppShellProps {
  groups?: readonly BaftShellGroup[];
  /** Exact link href supplied by the host router. Changing it closes the mobile navigation. */
  currentRoute?: string;
  sidebarTop?: ReactNode; brand?: ReactNode; toolbar?: ReactNode; accountActions?: ReactNode; notifications?: ReactNode; children?: ReactNode;
  palette?: string; theme?: BaftThemeMode; onThemeChange?: (theme: BaftThemeMode) => void;
  loading?: boolean; showSplash?: boolean; splash?: ReactNode;
  /** Adds a three-state sidebar without changing the default disclosure behavior. */
  collapsibleNavigation?: boolean;
  /** Keep the desktop mode switch reachable at the foot of the sidebar. */
  desktopNavigationControl?: 'header' | 'sidebar';
  navigationModeLabels?: Readonly<Record<BaftMenuMode, string>>;
  navigationLabel?: string; themeLabel?: string; themeModeLabels?: BaftThemeModeLabels; loadingLabel?: string; skipLabel?: string;
}
export function BaftAppShell({groups = [], currentRoute, sidebarTop, brand, toolbar, accountActions, notifications, children,
  palette, theme, onThemeChange, loading, showSplash, splash, navigationLabel = 'ناوبری', themeLabel = 'حالت نمایش', themeModeLabels,
  collapsibleNavigation = false, desktopNavigationControl = 'header', navigationModeLabels = defaultNavigationModeLabels, loadingLabel = 'در حال بارگذاری', skipLabel = 'رفتن به محتوا'}: BaftAppShellProps) {
  const id = useId(), trigger = useRef<HTMLButtonElement>(null), main = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false), [localTheme, setLocalTheme] = useState<BaftThemeMode>('light');
  const narrow = useSyncExternalStore(subscribeToNarrowShell, isNarrowShell, serverMediaFallback);
  const [desktopMode, setDesktopMode] = useState<BaftMenuMode>('open');
  const [mobileIcons, setMobileIcons] = useState(false);
  const mobileMode = !expanded ? 'closed' : mobileIcons ? 'icons' : 'open';
  const sideMode = !collapsibleNavigation ? 'open' : narrow ? mobileMode : desktopMode;
  const nextMode = nextMenuMode[desktopMode];
  const [previousRoute, setPreviousRoute] = useState(currentRoute);
  // Toolbar links and browser history bypass the sidebar's link handlers.
  if (previousRoute !== currentRoute) {
    setPreviousRoute(currentRoute);
    setExpanded(false);
  }
  const mode = theme ?? localTheme;
  const systemDark = useSyncExternalStore(mode === 'system' ? subscribeToSystem : noSubscription,
    mode === 'system' ? isSystemDark : serverMediaFallback, serverMediaFallback);
  const resolvedTheme = resolveTheme(mode, systemDark);
  function close(destination: HTMLElement | null) {
    if (!expanded || !trigger.current?.getClientRects().length) return;
    setExpanded(false); destination?.focus();
  }
  const hasSidebarControl = collapsibleNavigation && desktopNavigationControl === 'sidebar';
  const desktopControl = collapsibleNavigation && groups.length > 0 && <button type="button" className="bf-shell-mode bf-shell-mode-desktop"
    aria-controls={id+'-nav'} aria-expanded={desktopMode !== 'closed'} aria-label={navigationModeLabels[nextMode]}
    title={navigationModeLabels[nextMode]} onClick={() => setDesktopMode(nextMode)}>
    <ShellNavigationIcon path={menuModeIcons[nextMode]} />
  </button>;
  return <div className="bf-shell" data-palette={palette} data-theme={resolvedTheme}>
    {showSplash && <BaftSplash>{splash ?? loadingLabel}</BaftSplash>}
    <div className="bf-shell-layout" hidden={showSplash}>
      <a className="bf-shell-skip bf-skip-link" href={'#'+id+'-main'} onClick={e => focusShellContent(e, main.current)}>{skipLabel}</a>
      <header className="bf-shell-header">
        {desktopNavigationControl === 'header' && desktopControl}
        {brand}{toolbar}<div className="bf-shell-actions">{notifications}{accountActions}
          <BaftThemeToggle className="bf-shell-theme" iconsOnly value={mode} label={themeLabel} labels={themeModeLabels}
            onValueChange={next => { if (theme === undefined) setLocalTheme(next); onThemeChange?.(next); }} />
        </div>
      </header>
      {loading && <BaftLoadingBar label={loadingLabel}/>}
      {groups.length > 0 && <aside className="bf-shell-side" data-mode={sideMode}
        data-desktop-control={hasSidebarControl ? 'sidebar' : undefined}
        hidden={!narrow && sideMode === 'closed' && !hasSidebarControl} onKeyDown={event => {
        if (event.key === 'Escape' && !event.defaultPrevented) close(trigger.current);
      }}>
        <div className="bf-shell-mobile-controls">
          <button type="button" className="bf-shell-toggle" ref={trigger} aria-expanded={expanded} aria-controls={id+'-nav'}
            onClick={() => setExpanded(!expanded)}>
            {collapsibleNavigation && <ShellNavigationIcon path={baftMenuIcons.menu} />}<span>{navigationLabel}</span>
          </button>
          {collapsibleNavigation && expanded && <button type="button" className="bf-shell-mode bf-shell-mode-mobile"
            aria-controls={id+'-nav'} aria-pressed={mobileIcons} aria-label={navigationModeLabels.icons}
            title={navigationModeLabels.icons} onClick={() => setMobileIcons(!mobileIcons)}>
            <ShellNavigationIcon path={menuModeIcons.icons} />
          </button>}
        </div>
        {sidebarTop}
        <BaftMenu id={id+'-nav'} label={navigationLabel} data-expanded={expanded} mode={sideMode} groups={groups} currentHref={currentRoute}
          onLinkClick={(_, event) => {
            if (event.button === 0 && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) close(main.current);
          }} />
        {desktopNavigationControl === 'sidebar' && desktopControl}
      </aside>}
      <main className="bf-shell-main" id={id+'-main'} ref={main} tabIndex={-1} aria-busy={!!loading}>{children}</main>
    </div>
  </div>;
}
