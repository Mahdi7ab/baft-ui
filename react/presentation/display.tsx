import React, {useState, type ReactNode} from 'react';

export interface BaftAvatarProps { name: string; imageUrl?: string; onAvatarClick?: () => void }
function AvatarFace({name, imageUrl}: BaftAvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = name.trim().split(/\s+/).slice(0,2).map(word => Array.from(word)[0]).join('');
  return imageUrl && !failed ? <img src={imageUrl} alt="" onError={() => setFailed(true)}/> : <span aria-hidden="true">{initials || '•'}</span>;
}
export function BaftAvatar({name, imageUrl, onAvatarClick}: BaftAvatarProps) {
  const face = <AvatarFace key={imageUrl} name={name} imageUrl={imageUrl}/>;
  return onAvatarClick ? <button className="bf-avatar" type="button" aria-label={name} onClick={onAvatarClick}>{face}</button>
    : <span className="bf-avatar" role="img" aria-label={name}>{face}</span>;
}
export interface BaftCountBadgeProps { count: number; max?: number; showZero?: boolean }
export function BaftCountBadge({count,max = 99,showZero = false}: BaftCountBadgeProps) {
  if (!Number.isSafeInteger(count) || count < 0 || (!showZero && !count)) return null;
  const capped = Number.isSafeInteger(max) && max >= 0 && count > max;
  return <span className="bf-count-badge"><bdi aria-hidden="true">{capped ? `${max}+` : count}</bdi><span className="bf-count-value">{count}</span></span>;
}
export interface BaftCardProps { cardTitle?: string; children?: ReactNode }
export function BaftCard({cardTitle, children}: BaftCardProps) {
  return <section className="bf-presentation-card">{cardTitle && <h2>{cardTitle}</h2>}{children}</section>;
}
