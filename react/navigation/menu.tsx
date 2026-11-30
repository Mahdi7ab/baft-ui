import React, {useEffect, useRef, useState, type ReactNode, type ComponentPropsWithoutRef, type MouseEvent} from 'react';
import {baftMenuIcons} from '../../shared/menu/icons';
import type {BaftMenuGroup, BaftMenuIcon, BaftMenuLink, BaftMenuMode, BaftMenuOrientation} from '../../shared/menu/types';
import {menuGroupContainsHref} from '../../shared/menu/groups';
export {baftMenuIcons};
export type {BaftMenuGroup, BaftMenuIcon, BaftMenuLink, BaftMenuMode, BaftMenuOrientation} from '../../shared/menu/types';

export interface BaftMenuProps extends Omit<ComponentPropsWithoutRef<'nav'>, 'children' | 'aria-label'> {
  label: string;
  links?: readonly BaftMenuLink[];
  groups?: readonly BaftMenuGroup[];
  orientation?: BaftMenuOrientation;
  mode?: BaftMenuMode;
  currentHref?: string;
  /** Highlight its parent section without describing it as the current page. */
  sectionHref?: string;
  onLinkClick?: (link: BaftMenuLink, event: MouseEvent<HTMLAnchorElement>) => void;
}

function MenuIcon({icon, fallback}: {icon?: BaftMenuIcon; fallback: BaftMenuIcon}) {
  return <svg className="bf-menu-icon" data-fallback={!icon || undefined} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d={icon || fallback} />
  </svg>;
}

export function BaftMenu({label, links = [], groups = [], orientation = 'vertical', mode = 'open', currentHref,
  sectionHref, onLinkClick, className, hidden, ...nav}: BaftMenuProps) {
  const list = (items: readonly BaftMenuLink[]) => <ul className="bf-menu-list">
    {items.map(link => <li key={link.href}>
      <a href={link.href} aria-current={link.href === currentHref ? 'page' : undefined}
        data-menu-section={link.href !== currentHref && link.href === sectionHref ? true : undefined}
        className="bf-menu-link" title={mode === 'icons' ? link.label : undefined} onClick={event => onLinkClick?.(link, event)}>
        <span className="bf-menu-label">{link.label}</span><MenuIcon icon={link.icon} fallback={baftMenuIcons.link} />{link.badge && <span className="bf-menu-badge">{link.badge}</span>}
      </a>
    </li>)}
  </ul>;
  return <nav {...nav} aria-label={label} className={className ? 'bf-menu ' + className : 'bf-menu'} data-orientation={orientation} data-mode={mode} hidden={hidden || mode === 'closed'}>
    {links.length > 0 && list(links)}
    {groups.map(group => <MenuGroup key={group.label} group={group} currentHref={currentHref} mode={mode} list={list} />)}
  </nav>;
}

function MenuGroup({group, currentHref, mode, list}: {
  group: BaftMenuGroup; currentHref?: string; mode: BaftMenuMode;
  list: (links: readonly BaftMenuLink[]) => ReactNode;
}) {
  const activeHref = menuGroupContainsHref(group, currentHref) ? currentHref : undefined;
  const details = useRef<HTMLDetailsElement>(null);
  const [initiallyOpen] = useState(() => group.defaultOpen !== false || activeHref !== undefined);
  useEffect(() => {
    // Let the browser own manual toggles. A new destination only opens its ancestors.
    if (activeHref !== undefined && details.current) details.current.open = true;
  }, [activeHref]);
  return <details className="bf-menu-group" ref={details} open={initiallyOpen}>
    <summary className="bf-menu-summary" title={mode === 'icons' ? group.label : undefined}>
      <span className="bf-menu-label">{group.label}</span><MenuIcon icon={group.icon} fallback={baftMenuIcons.folder} />
      {group.badge && <span className="bf-menu-badge">{group.badge}</span>}
    </summary>
    {group.links.length > 0 && list(group.links)}
    {!!group.groups?.length && <div className="bf-menu-subgroups">
      {group.groups.map(child => <MenuGroup key={child.label} group={child} currentHref={currentHref} mode={mode} list={list} />)}
    </div>}
  </details>;
}
