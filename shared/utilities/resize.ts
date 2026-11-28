export type BaftContentSize = Readonly<{ width:number; height:number }>;
/** Observe only the selected element. Safe on the server and after disposal. */
export function observeBaftSize(target:Element, notify:(size:BaftContentSize)=>void):()=>void {
  const Observer = target.ownerDocument?.defaultView?.ResizeObserver;
  if (!Observer) return () => {};
  let active = true;
  const observer = new Observer(entries => {
    const entry = entries.find(item => item.target === target);
    if (active && entry) notify({width:entry.contentRect.width,height:entry.contentRect.height});
  });
  observer.observe(target);
  return () => { active=false; observer.disconnect(); };
}
