import {useState} from 'react';
import {BaftFileUpload} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/fields.css';

export default function FileUploadExample() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div dir="ltr" lang="en">
      <p>Choose up to two images (<bdi dir="ltr"><code>image/*</code></bdi>), up to 2 MiB total. Files are not uploaded.</p>
      <BaftFileUpload
        locale="en"
        label="Image attachments"
        allowedTypes={['image/*']}
        maxFiles={2}
        maxBytes={2 * 1024 ** 2}
        value={files}
        onChange={setFiles}
      />
      <p role="status">Selected files: {files.length.toLocaleString('en-US')}</p>
    </div>
  );
}
