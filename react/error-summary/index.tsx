import React, { useEffect, useRef } from 'react';
import {
  defaultErrorSummaryHeading, errorSummaryAnnouncement, focusErrorField, type BaftErrorSummaryItem,
} from '../../shared/error-summary';

export type { BaftErrorSummaryItem } from '../../shared/error-summary';

export interface BaftErrorSummaryProps {
  errors: readonly BaftErrorSummaryItem[];
  heading?: string;
  /** Focus when the summary appears or when this prop switches on while visible. */
  autoFocus?: boolean;
}

export function BaftErrorSummary({
  errors, heading = defaultErrorSummaryHeading, autoFocus = false,
}: BaftErrorSummaryProps) {
  const panel = useRef<HTMLElement>(null);
  const hasErrors = errors.length > 0;

  useEffect(() => {
    if (autoFocus && hasErrors) panel.current?.focus();
  }, [autoFocus, hasErrors]);

  return <>
    <div className="bf-error-summary__status" role="status">{errorSummaryAnnouncement(heading, errors)}</div>
    {hasErrors && <section className="bf-error-summary" aria-label={heading} tabIndex={-1} ref={panel}>
      <h2 className="bf-error-summary__heading">{heading}</h2>
      <ul className="bf-error-summary__list">
        {errors.map(({ message, fieldId }, index) => <li key={index}>
          {fieldId?.trim() ? <button className="bf-error-summary__action" type="button"
            onClick={event => focusErrorField(event.currentTarget, fieldId)}>{message}</button> : message}
        </li>)}
      </ul>
    </section>}
  </>;
}
