import React from 'react';
import {gridIcons} from '../../grid/icons';

export function GridIcon({name}: {name: keyof typeof gridIcons}) {
  return <svg className="bf-grid-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false"
    data-directional={name === 'previous' || name === 'next' || undefined}><path d={gridIcons[name]} /></svg>;
}
