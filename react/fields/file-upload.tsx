import React, {useEffect, useRef, useState} from 'react';
import {acceptFileDrag, filePickerIconPath, fileStatus, leavesFilePicker, selectFiles, type BaftFileLimits, type FileIssue} from '../../shared/fields/files';
import {fieldMessages, type BaftOptionFieldLocale} from '../../shared/fields/messages';
import {BaftChip} from './chip';

function ImagePreview({file}: {file: File}) {
  const [src,setSrc] = useState('');
  useEffect(() => {
    const url = URL.createObjectURL(file); setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return src ? <img alt="" width="48" height="48" src={src} /> : null;
}
export interface BaftFileUploadProps extends BaftFileLimits {
  locale?: BaftOptionFieldLocale;
  label: string; value: readonly File[]; onChange: (files: File[]) => void; accept?: string; disabled?: boolean;
}
/** Local selection only. The caller constructs FormData and owns submission. */
export function BaftFileUpload({label, value, onChange, accept, disabled, locale = 'fa', ...limits}: BaftFileUploadProps) {
  const picker = useRef<HTMLInputElement>(null);
  const [issues,setIssues] = useState<FileIssue[]>([]);
  const [dragging,setDragging] = useState(false);
  const multiple = limits.maxFiles !== 1;
  const addFiles = (files: readonly File[]) => {
    const result = selectFiles(value, files, limits);
    setIssues(result.issues);
    if (result.files.length !== value.length) onChange(result.files);
  };
  const drag = (event: React.DragEvent<HTMLLabelElement>) => {
    if (acceptFileDrag(event, !!disabled) && !disabled) setDragging(true);
  };
  const pickerLabel = fieldMessages[locale].chooseFile(multiple);
  return <fieldset className="bf-option-field" disabled={disabled}><legend>{label}</legend>
    <label className="bf-file-picker" data-dragging={dragging || undefined} onDragEnter={drag} onDragOver={drag}
      onDragLeave={e => { if (leavesFilePicker(e)) setDragging(false); }} onDrop={e => {
        setDragging(false);
        if (acceptFileDrag(e, !!disabled) && !disabled) addFiles(Array.from(e.dataTransfer.files));
      }}>
      <span className="bf-file-picker-icon"><svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d={filePickerIconPath} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      </svg></span>
      <strong>{pickerLabel}</strong><span className="bf-file-picker-hint">{fieldMessages[locale].dropFile(multiple)}</span>
      <input ref={picker} type="file" aria-label={pickerLabel} multiple={multiple} accept={accept ?? limits.allowedTypes?.join(',')} onChange={e => {
        const files = Array.from(e.currentTarget.files ?? []); e.currentTarget.value = ''; addFiles(files);
      }}/>
    </label>
    <span className="bf-file-status" role="status">{fileStatus(issues, locale)}</span>
    <ul className="bf-file-list">{value.map((f,i) => <li key={JSON.stringify([f.name,f.size,f.lastModified,f.type,i])}>
      {f.type.startsWith('image/') && <ImagePreview file={f}/>}
      <BaftChip text={f.name} locale={locale} onRemove={() => {picker.current?.focus(); setIssues([]); onChange(value.filter((_,j) => j !== i));}} />
    </li>)}</ul>
  </fieldset>;
}
