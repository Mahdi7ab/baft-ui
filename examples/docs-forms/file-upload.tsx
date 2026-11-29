import {useState} from 'react';
import {BaftFileUpload} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/fields.css';

export default function FileUploadExample() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div dir="rtl" lang="fa">
      <p>تا ۲ تصویر (<bdi dir="ltr"><code>image/*</code></bdi>) با حجم مجموع حداکثر ۲ مِبی‌بایت انتخاب کنید. فایل‌ها ارسال نمی‌شوند.</p>
      <BaftFileUpload
        label="تصاویر پیوست"
        allowedTypes={['image/*']}
        maxFiles={2}
        maxBytes={2 * 1024 ** 2}
        value={files}
        onChange={setFiles}
      />
      <p role="status">تعداد فایل‌های انتخاب‌شده: {files.length.toLocaleString('fa')}</p>
    </div>
  );
}
