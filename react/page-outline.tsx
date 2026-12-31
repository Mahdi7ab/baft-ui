import React from 'react';
import {outlineModel, isOutlineNavigation, type BaftOutlineItem, type BaftOutlineNode, type BaftOutlineNavigation} from '../shared/page-outline';
export type {BaftOutlineItem, BaftOutlineNavigation} from '../shared/page-outline';

export interface BaftPageOutlineProps {
  label: string; items: readonly BaftOutlineItem[]; activeId?: string; locale?: string; dir?: 'rtl' | 'ltr';
  onNavigate?: (navigation: BaftOutlineNavigation) => void;
}
export function BaftPageOutline({label, items, activeId, locale = 'fa', dir, onNavigate}: BaftPageOutlineProps) {
  const m = outlineModel(items, activeId, locale);
  const list = (nodes: readonly BaftOutlineNode[]): React.ReactNode => <ol role="list">{nodes.map(n => <li key={n.id}>
    <a href={n.href} aria-current={n.active ? 'location' : undefined} data-ancestor={n.ancestor || undefined}
      onClick={e => {if (isOutlineNavigation(e.nativeEvent)) onNavigate?.({id: n.id, event: e.nativeEvent});}}><bdi>{n.label}</bdi></a>
    {n.children.length > 0 && list(n.children)}
  </li>)}</ol>;
  return <nav className="bf-page-outline" aria-label={label} lang={locale} dir={dir ?? (locale.toLowerCase().startsWith('fa') ? 'rtl' : 'ltr')}>
    <strong className="bf-page-outline__title">{label}</strong>
    {m.error !== null ? <p className="bf-page-outline__empty">{m.error}</p> : list(m.roots)}
  </nav>;
}
