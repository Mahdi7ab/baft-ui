import {BaftCodeBlock} from '../../react';
import '../../styles/tokens.css';
import '../../styles/code-block.css';

export function CodeBlockDemo() {
  return <div lang="en" dir="ltr" data-example="code-block">
    <BaftCodeBlock label="Sample response" language="TypeScript" locale="en" code={"const shipment = {\n  id: 1042,\n  status: \"ready\"\n};"}/>
  </div>;
}
