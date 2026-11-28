import React, {useLayoutEffect, useReducer, useRef} from 'react';
import {mountEditor, type EditorOptions} from '../../shared/editor';

export interface BaftTextEditorProps extends EditorOptions {
  value?: string; defaultValue?: string; onChange?: (html: string) => void; onBlur?: () => void;
}

export function BaftTextEditor(props: BaftTextEditorProps) {
  const host = useRef<HTMLDivElement>(null), editor = useRef<ReturnType<typeof mountEditor> | null>(null);
  const current = useRef(props), [, refresh] = useReducer(n => n + 1, 0);
  useLayoutEffect(() => { current.current = props; });
  useLayoutEffect(() => {
    const api = mountEditor(host.current!, html => {
      current.current.onChange?.(html);
      if (current.current.value !== undefined) refresh();
    }, () => current.current.onBlur?.());
    editor.current = api;
    api.write(current.current.value ?? current.current.defaultValue ?? '');
    return () => { api.destroy(); editor.current = null; };
  }, []);
  useLayoutEffect(() => {
    editor.current!.configure(props);
    if (props.value !== undefined) editor.current!.write(props.value);
  });
  return <div ref={host} />;
}

export type {BaftTextEditorAction, BaftTextEditorLabels} from '../../shared/editor/toolbar';
export {BAFT_TEXT_EDITOR_DEFAULT_TOOLBAR} from '../../shared/editor/toolbar';
