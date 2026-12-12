import React, {useEffect, useState} from 'react';
import {fileStatus, selectFiles, type BaftFileLimits, type FileIssue} from '../../shared/fields/files';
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
  const [issues,setIssues] = useState<FileIssue[]>([]);
  const multiple = limits.maxFiles !== 1;
  return <fieldset className="bf-option-field" disabled={disabled}><legend>{label}</legend>
    <label>{fieldMessages[locale].chooseFile(multiple)} <input type="file" multiple={multiple} accept={accept ?? limits.allowedTypes?.join(',')} onChange={e => {
      const result = selectFiles(value, Array.from(e.currentTarget.files ?? []), limits);
      e.currentTarget.value = ''; setIssues(result.issues);
      if (result.files.length !== value.length) onChange(result.files);
    }}/></label>
    <span role="status">{fileStatus(issues, locale)}</span>
    <ul className="bf-file-list">{value.map((f,i) => <li key={JSON.stringify([f.name,f.size,f.lastModified,f.type,i])}>
      {f.type.startsWith('image/') && <ImagePreview file={f}/>}
      <BaftChip text={f.name} locale={locale} onRemove={() => {setIssues([]); onChange(value.filter((_,j) => j !== i));}} />
    </li>)}</ul>
  </fieldset>;
}
