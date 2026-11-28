import React from 'react';
import {skeletonLines} from '../../shared/skeleton';

/** Decorative placeholder. The loading region owns aria-busy and its status message. */
export function BaftSkeleton({lines = 3}: {lines?: number}) {
  return <div className="bf-skeleton" aria-hidden="true">{skeletonLines(lines).map(i => <span key={i} />)}</div>;
}
