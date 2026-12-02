import React from 'react';
import {skeletonPlaceholder, type BaftSkeletonVariant} from '../../shared/skeleton';
export type {BaftSkeletonVariant} from '../../shared/skeleton';

/** Decorative placeholder. The loading region owns aria-busy and its status message. */
export function BaftSkeleton({lines = 3, variant = 'text'}: {lines?: number; variant?: BaftSkeletonVariant}) {
  const {shape, rows} = skeletonPlaceholder(variant, lines);
  return <div className="bf-skeleton" aria-hidden="true" data-variant={shape}>{rows.map(i => <span key={i} />)}</div>;
}
