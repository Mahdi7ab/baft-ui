import {useState} from 'react';
import {BaftFileList, type BaftFileListItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/file-list.css';

export function FileListDemo() {
  const [files, setFiles] = useState<BaftFileListItem[]>([
    {id: '1', name: 'invoice.pdf', size: 245000, status: 'uploading', progress: 64},
    {id: '2', name: 'receipt.pdf', size: 82000, status: 'error', error: 'ارتباط قطع شد.'},
  ]);
  return <div lang="fa" dir="rtl"><BaftFileList items={files} label="وضعیت فایل‌ها" removable retryable
    onRemove={id => setFiles(current => current.filter(file => file.id !== id))}
    onRetry={id => setFiles(current => current.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file))}/></div>;
}
