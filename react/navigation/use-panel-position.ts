import {useEffect, useLayoutEffect, useRef} from 'react';
import {observeNavigationPanel} from '../../shared/navigation/position';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
export function usePanelPosition<T extends HTMLElement>() {
  const root = useRef<T>(null);
  useBrowserLayoutEffect(() => root.current ? observeNavigationPanel(root.current) : undefined, []);
  return root;
}
