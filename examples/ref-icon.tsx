import React from 'react';
import {baftMenuIcons} from '../shared/menu/icons';

type RefIconProps = ({name: keyof typeof baftMenuIcons; path?: never} | {path: string; name?: never}) & {
  directional?: boolean;
};

/** Decorative only: pair it with visible text or name its interactive parent. */
export function RefIcon({name, path, directional = false}: RefIconProps) {
  return <svg className="bf-menu-icon ref-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"
    data-directional={directional || undefined}>
    <path d={name ? baftMenuIcons[name] : path} />
  </svg>;
}
