import {useState} from 'react';
import {BaftTextEditor, type BaftTextEditorAction, type BaftTextEditorLabels} from '../../react';
import '../../styles/tokens.css';
import '../../styles/editor.css';

const initialHtml = '<p>Delivery is scheduled for <strong>the morning</strong>.</p>';
const labels = {
  toolbar: 'Text formatting',
  bold: 'Bold', italic: 'Italic', link: 'Insert or edit link', table: 'Insert table',
  url: 'URL', apply: 'Apply', cancel: 'Cancel', invalidUrl: 'Enter a valid, supported URL.',
  addRow: 'Add row', addColumn: 'Add column', deleteRow: 'Delete row',
  deleteColumn: 'Delete column', deleteTable: 'Delete table',
} satisfies Partial<BaftTextEditorLabels>;
const toolbar: readonly BaftTextEditorAction[] = ['bold', 'italic', 'link', 'table'];

export default function TextEditorExample() {
  const [html, setHtml] = useState(initialHtml);

  return (
    <div dir="ltr" lang="en">
      <BaftTextEditor
        label="Order note"
        labels={labels}
        dir="ltr"
        toolbar={toolbar}
        showCharacterCount={false}
        value={html}
        onChange={setHtml}
      />
      <figure style={{marginInline: 0}}>
        <figcaption>HTML output</figcaption>
        {html ? (
          <pre dir="ltr" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', textAlign: 'start'}}><code>{html}</code></pre>
        ) : <p>The output is empty.</p>}
      </figure>
    </div>
  );
}
