import React, {useEffect, useRef, type ComponentPropsWithoutRef, type MouseEvent} from 'react';
import type {BaftMenuGroup, BaftMenuLink, BaftMenuOrientation} from '../../shared/menu/types';
export type {BaftMenuGroup, BaftMenuLink, BaftMenuOrientation} from '../../shared/menu/types';

export interface BaftMenuProps extends Omit<ComponentPropsWithoutRef<'nav'>, 'children' | 'aria-label'> {
  label: string;
  links?: readonly BaftMenuLink[];
  groups?: readonly BaftMenuGroup[];
  orientation?: BaftMenuOrientation;
  currentHref?: string;
  /** Highlight its parent section without describing it as the current page. */
  sectionHref?: string;
  onLinkClick?: (link: BaftMenuLink, event: MouseEvent<HTMLAnchorElement>) => void;
}

export function BaftMenu({label, links = [], groups = [], orientation = 'vertical', currentHref,
  sectionHref, onLinkClick, className, ...nav}: BaftMenuProps) {
  const activeGroup = groups.find(group => group.links.some(link => link.href === currentHref))?.label;
  const activeDetails = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    // Keep native toggling on rerender; reveal the destination when navigation changes.
    if (activeDetails.current) activeDetails.current.open = true;
  }, [activeGroup, currentHref]);

  const list = (items: readonly BaftMenuLink[]) => <ul className="bf-menu-list">
    {items.map(link => <li key={link.href}>
      <a href={link.href} aria-current={link.href === currentHref ? 'page' : undefined}
        data-menu-section={link.href !== currentHref && link.href === sectionHref ? true : undefined}
        className="bf-menu-link" onClick={event => onLinkClick?.(link, event)}>
        <span>{link.label}</span>{link.badge && <span className="bf-menu-badge">{link.badge}</span>}
      </a>
    </li>)}
  </ul>;
  return <nav {...nav} aria-label={label} className={className ? 'bf-menu ' + className : 'bf-menu'} data-orientation={orientation}>
    {links.length > 0 && list(links)}
    {groups.map(group => <details key={group.label} className="bf-menu-group"
      ref={group.label === activeGroup ? activeDetails : undefined}
      open={group.defaultOpen !== false || group.label === activeGroup}>
      <summary className="bf-menu-summary">{group.label}</summary>
      {list(group.links)}
    </details>)}
  </nav>;
}
