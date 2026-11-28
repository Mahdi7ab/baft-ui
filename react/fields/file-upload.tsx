import React, {useEffect, useState} from 'react';
import {addFiles, type BaftFileLimits} from '../../shared/fields/files';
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
  label: string; value: readonly File[]; onChange: (files: File[]) => void; accept?: string; disabled?: boolean;
}
/** Local selection only. The caller constructs FormData and owns submission. */
export function BaftFileUpload({label, value, onChange, accept, disabled, ...limits}: BaftFileUploadProps) {
  const [error,setError] = useState('');
  return <fieldset className="bf-option-field" disabled={disabled}><legend>{label}</legend>
    <label>انتخاب فایل <input type="file" multiple={limits.maxFiles !== 1} accept={accept ?? limits.allowedTypes?.join(',')} onChange={e => {
      const result = addFiles(value, Array.from(e.currentTarget.files ?? []), limits);
      e.currentTarget.value = ''; setError(result.errors.join('؛ '));
      if (result.files.length !== value.length) onChange(result.files);
    }}/></label>
    <span role="status">{error}</span>
    <ul className="bf-file-list">{value.map((f,i) => <li key={JSON.stringify([f.name,f.size,f.lastModified,f.type,i])}>
      {f.type.startsWith('image/') && <ImagePreview file={f}/>}
      <BaftChip text={f.name} onRemove={() => {setError(''); onChange(value.filter((_,j) => j !== i));}} />
    </li>)}</ul>
  </fieldset>;
}
