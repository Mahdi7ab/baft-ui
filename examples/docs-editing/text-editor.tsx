import {useState} from 'react';
import {BaftTextEditor, type BaftTextEditorAction} from '../../react';
import '../../styles/tokens.css';
import '../../styles/editor.css';

const initialHtml = '<p>تحویل در <strong>نوبت صبح</strong> انجام می‌شود.</p>';
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];

export default function TextEditorExample() {
  const [html, setHtml] = useState(initialHtml);

  return (
    <div dir="rtl" lang="fa">
      <BaftTextEditor
        label="یادداشت سفارش"
        toolbar={toolbar}
        showCharacterCount={false}
        value={html}
        onChange={setHtml}
      />
      <figure style={{marginInline: 0}}>
        <figcaption>خروجی <bdi dir="ltr" lang="en">HTML</bdi></figcaption>
        {html ? (
          <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}><code>{html}</code></pre>
        ) : <p>خروجی خالی است.</p>}
      </figure>
    </div>
  );
}
