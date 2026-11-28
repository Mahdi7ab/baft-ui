import { useEffect, useState } from 'react';
import { observeBaftSize, type BaftContentSize } from '../../shared/utilities/resize';
export type { BaftContentSize } from '../../shared/utilities/resize';
/** Attach ref to the element; null means that its content box has not been measured. */
export function useBaftElementSize<T extends Element>() {
  const [element,ref] = useState<T|null>(null);
  const [measurement,setMeasurement] = useState<{element:T;size:BaftContentSize}|null>(null);
  useEffect(() => element ? observeBaftSize(element,size => setMeasurement({element,size})) : undefined,[element]);
  return {ref,size:measurement?.element === element ? measurement?.size ?? null : null};
}
