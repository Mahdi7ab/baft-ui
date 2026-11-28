import React, {useId, useState, type ReactNode, type SyntheticEvent} from 'react';
import {createAccordionDisclosure} from '../../shared/accordion';

export interface BaftAccordionItem {
  /** Stable and unique within this accordion. */
  id: string;
  /** Visible disclosure text and its accessible name. */
  label: string;
  content?: ReactNode;
}

export interface BaftAccordionProps {
  items: readonly BaftAccordionItem[];
  /** Optional accessible name for the group. */
  label?: string;
  /** Allow multiple panels to be open. In either mode all panels can be closed. */
  multiple?: boolean;
  /** Read on mount. Single mode opens the first matching item in display order. */
  defaultOpenIds?: readonly string[];
  /** Reports the open IDs in display order after a native toggle changes the group. */
  onOpenChange?: (openIds: string[]) => void;
}

export function BaftAccordion({items, label, multiple = false, defaultOpenIds = [], onOpenChange}: BaftAccordionProps) {
  const name = `bf-accordion-react-${useId()}`;
  const [disclosure] = useState(() => createAccordionDisclosure(items, defaultOpenIds, multiple));
  const groupLabel = label?.trim() || undefined;

  function handleToggle(event: SyntheticEvent<HTMLDetailsElement>) {
    const {currentTarget, target} = event;
    if (target !== currentTarget || !currentTarget.parentElement) return;
    const next = disclosure.readChange(currentTarget.parentElement);
    if (next) onOpenChange?.(next);
  }

  return <div className="bf-accordion" role={groupLabel ? 'group' : undefined} aria-label={groupLabel}>
    {items.map(item => <details className="bf-accordion-item" key={item.id} data-baft-accordion-id={item.id}
      name={multiple ? undefined : name} open={disclosure.isInitiallyOpen(item.id)} onToggle={handleToggle}>
      <summary className="bf-accordion-summary">
        <span>{item.label}</span>
        <svg className="bf-accordion-chevron" aria-hidden="true" focusable="false" viewBox="0 0 16 16">
          <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </summary>
      <div className="bf-accordion-panel">{item.content}</div>
    </details>)}
  </div>;
}
