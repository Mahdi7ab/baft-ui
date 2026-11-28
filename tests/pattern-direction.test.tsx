import assert from 'node:assert/strict';
import test from 'node:test';
import { readdirSync, readFileSync } from 'node:fs';

// Walk both adapters, including the dialog frame: static markup tests alone would
// miss an Angular template or a direction override on the second picker screen.
for (const adapter of ['angular', 'react']) {
  test(`${adapter} patterns inherit the surrounding writing direction`, () => {
    const folder = new URL(`../${adapter}/patterns/`, import.meta.url);
    for (const file of readdirSync(folder).filter(name => /\.tsx?$/.test(name))) {
      const source = readFileSync(new URL(file,folder),'utf8');
      assert.doesNotMatch(source,/\bdir\s*=\s*["']rtl["']/i,file);
      // An explicitly LTR phone number or HTTP route is inline data, not layout.
      assert.doesNotMatch(source,/<(?:dialog|section|div|table|header|footer)\b[^>]*\bdir\s*=\s*["']ltr["']/i,file);
    }
  });
}
