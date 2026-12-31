import React, {useSyncExternalStore} from 'react';
import {passwordRequirementsModel, type BaftPasswordPolicy} from '../shared/password-requirements';
export type {BaftPasswordPolicy} from '../shared/password-requirements';

export interface BaftPasswordRequirementsProps {
  value: string; policy?: BaftPasswordPolicy; label?: string; descriptionId?: string; locale?: string; dir?: 'rtl' | 'ltr';
}
const subscribe = () => () => {};
const client = () => true;
const server = () => false;
export function BaftPasswordRequirements({value, policy, label, descriptionId, locale = 'fa', dir}: BaftPasswordRequirementsProps) {
  // Keep password-derived state out of server-rendered HTML and hydrate with the same initial state.
  const mounted = useSyncExternalStore(subscribe, client, server);
  const m = passwordRequirementsModel(mounted ? value : '', policy, locale);
  return <div className="bf-password-requirements" id={descriptionId} lang={locale} dir={dir}>
    <p><strong>{label || m.text.title}</strong></p>
    {m.error !== null ? <p role="status">{m.error}</p> : <>
      <span className="bf-password-requirements__summary" role="status" aria-atomic="true">{m.summary}</span>
      <progress value={m.met} max={m.checks.length} aria-hidden="true"/>
      <ul>{m.checks.map(check => <li key={check.id} data-met={check.met}>
        <i aria-hidden="true">{check.met ? '✓' : '○'}</i><span>{check.label}</span><small>{check.met ? m.text.met : m.text.pending}</small>
      </li>)}</ul>
    </>}
  </div>;
}
