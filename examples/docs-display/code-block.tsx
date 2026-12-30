import {BaftCodeBlock} from '../../react';
import '../../styles/tokens.css';
import '../../styles/code-block.css';

export function CodeBlockDemo() {
  return <div lang="fa" dir="rtl" data-example="code-block">
    <BaftCodeBlock label="نمونهٔ پاسخ" language="TypeScript" locale="fa" code={"const shipment = {\n  id: 1042,\n  status: \"ready\"\n};"}/>
  </div>;
}
