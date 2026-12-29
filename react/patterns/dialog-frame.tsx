import React, { useEffect, useRef } from 'react';

/** Mount to open; the owner unmounts after accepting an action or dismissal. */
export function DialogFrame({ title, describedBy, lang, onDismiss, children }: {
  title: string; describedBy?: string; lang?: string; onDismiss: () => void; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} className="baft-pattern-dialog" lang={lang} aria-label={title} aria-describedby={describedBy}
    onCancel={event => { event.preventDefault(); onDismiss(); }}>
    <h2>{title}</h2>{children}
  </dialog>;
}
