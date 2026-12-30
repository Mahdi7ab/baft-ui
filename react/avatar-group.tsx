import React from 'react';
import {BaftAvatar} from './presentation/display';
import {avatarGroupLimit, avatarGroupText, type BaftAvatarGroupMember} from '../shared/record-views/avatar-group';
export type {BaftAvatarGroupMember} from '../shared/record-views/avatar-group';

export interface BaftAvatarGroupProps {
  members: readonly BaftAvatarGroupMember[]; maxVisible?: number; label?: string; locale?: string;
}

export function BaftAvatarGroup({members, maxVisible, label, locale = 'fa'}: BaftAvatarGroupProps) {
  const t = avatarGroupText(locale), limit = avatarGroupLimit(maxVisible), remaining = members.slice(limit);
  return <section className="bf-avatar-group" lang={locale} aria-label={label || t.title}>
    {members.length ? <div className="bf-avatar-group__row">
      <ul className="bf-avatar-group__faces">{members.slice(0, limit).map(member =>
        <li key={member.id} title={member.name}><BaftAvatar name={member.name} imageUrl={member.imageUrl}/></li>)}</ul>
      {!!remaining.length && <details className="bf-avatar-group__more">
        <summary aria-label={t.more(remaining.length)}><bdi>{t.count(remaining.length)}</bdi></summary>
        <ul>{remaining.map(member => <li key={member.id}><bdi>{member.name}</bdi></li>)}</ul>
      </details>}
    </div> : <p className="bf-avatar-group__empty">{t.empty}</p>}
  </section>;
}
