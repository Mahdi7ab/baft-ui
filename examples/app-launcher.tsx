import React, {useEffect, useId, useRef, useState} from 'react';
import {RefIcon} from './ref-icon';
import {workspaceSiteLinks} from './workspace-navigation';

export function AppLauncher({english, currentHref, sectionHref}: {english: boolean; currentHref?: string; sectionHref?: string}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const label = english ? 'Baft apps' : 'برنامه‌های بافت';

  function dismissAndFocus() {
    setOpen(false);
    trigger.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    function dismissOutside(event: PointerEvent) {
      if (root.current && !event.composedPath().includes(root.current)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [open]);

  return <div ref={root} className="ref-app-launcher" onBlur={event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }} onKeyDown={event => {
    if (open && event.key === 'Escape') {
      event.stopPropagation();
      event.preventDefault();
      dismissAndFocus();
    }
  }}>
    <button ref={trigger} type="button" className="ref-app-launcher-trigger" aria-label={label} title={label}
      aria-expanded={open} aria-controls={panelId} onClick={event => {
        event.currentTarget.focus({preventScroll: true});
        setOpen(previous => !previous);
      }}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        {[6, 12, 18].flatMap(y => [6, 12, 18].map(x => <circle key={`${x}-${y}`} cx={x} cy={y} r={1.6} />))}
      </svg>
    </button>
    <nav id={panelId} className="ref-app-launcher-panel ref-workspace-popover" aria-label={label} hidden={!open}>
      <ul>
        {workspaceSiteLinks(english).map(({href, icon, label}) => <li key={href}>
          <a href={href} aria-current={href === currentHref ? 'page' : undefined}
            data-menu-section={href !== currentHref && href === sectionHref ? true : undefined} onClick={dismissAndFocus}>
            <span className="ref-app-launcher-icon">{icon && <RefIcon path={icon} />}</span>
            <span>{label}</span>
          </a>
        </li>)}
      </ul>
    </nav>
  </div>;
}

export function WorkspaceProfile({english}: {english: boolean}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const label = english ? 'Profile' : 'نمایه';
  useEffect(() => {
    if (!open) return;
    function dismissOutside(event: PointerEvent) {
      if (root.current && !event.composedPath().includes(root.current)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [open]);

  return <div ref={root} onBlur={event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }} onKeyDown={event => {
    if (open && event.key === 'Escape') {
      event.stopPropagation();
      event.preventDefault();
      setOpen(false);
    }
  }}>
    <button type="button" className="ref-workspace-profile-trigger ref-workspace-action" aria-label={label} title={label}
      aria-expanded={open} aria-controls={panelId} onClick={event => {
        event.currentTarget.focus({preventScroll: true});
        setOpen(previous => !previous);
      }}>
      <RefIcon name="user" />
    </button>
    <section id={panelId} className="ref-workspace-profile-panel ref-workspace-popover" aria-label={label} hidden={!open}>
      <strong>{english ? 'Guest profile' : 'نمایهٔ مهمان'}</strong>
      <p>{english ? 'This demo runs without an account.' : 'این دمو بدون حساب کاربری اجرا می‌شود.'}</p>
    </section>
  </div>;
}
