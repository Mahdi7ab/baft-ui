import React from 'react';

export interface BaftStep { label: string; completed?: boolean; disabled?: boolean }
export interface BaftStepbarProps {
  steps: readonly BaftStep[]; selectedIndex: number; linear?: boolean; label?: string;
  onSelectedIndexChange?: (index: number) => void;
}
export function BaftStepbar({steps, selectedIndex, linear = true, label = 'مراحل', onSelectedIndexChange}: BaftStepbarProps) {
  const firstIncomplete = steps.findIndex(step => !step.completed && !step.disabled);
  return <nav aria-label={label}><ol className="bf-stepbar">{steps.map((step, i) =>
    <li key={i}><button type="button" aria-current={i === selectedIndex ? 'step' : undefined}
      disabled={step.disabled || (linear && i > selectedIndex && firstIncomplete >= 0 && i > firstIncomplete)}
      onClick={() => {if (i !== selectedIndex) onSelectedIndexChange?.(i);}}>
      <span aria-hidden="true">{i + 1}. </span>{step.label}</button></li>)}</ol></nav>;
}

export interface BaftBreadcrumbItem { label: string; link?: string; disabled?: boolean }
export interface BaftBreadcrumbProps {
  items: readonly BaftBreadcrumbItem[]; label?: string; separator?: string; clickableLastItem?: boolean;
  onItemClick?: (item: BaftBreadcrumbItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}
export function BaftBreadcrumb({items, label = 'مسیر صفحه', separator = '/', clickableLastItem = false, onItemClick}: BaftBreadcrumbProps) {
  return <nav aria-label={label}><ol className="bf-breadcrumb">{items.map((item, i) => {
    const last = i === items.length - 1;
    return <li key={i}>{i > 0 && <span aria-hidden="true">{separator}</span>}
      {item.link && !item.disabled && (!last || clickableLastItem)
        ? <a href={item.link} aria-current={last ? 'page' : undefined} onClick={e => onItemClick?.(item,e)}>{item.label}</a>
        : <span aria-current={last ? 'page' : undefined}>{item.label}</span>}</li>;
  })}</ol></nav>;
}
