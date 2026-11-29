import React, {useEffect, useRef} from 'react';
import {createApp, type Component} from 'vue';

/** Give Vue sole ownership of its subtree; React owns the mount point and its lifetime. */
export function VueMount({component, id}: {component: Component; id?: string}) {
  const target = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const app = createApp(component);
    app.mount(target.current!);
    return () => app.unmount();
  }, [component]);
  return <div ref={target} id={id} className="ref-vue-mount" />;
}
