import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
import {resolve} from 'node:path';
import * as react from '../react';

const components = ['BaftAccordion','BaftErrorSummary','BaftRecordDetails','BaftTimeline','BaftSkeleton'] as const;
test('both public entry points expose the workflow components', () => {
  const entry = resolve('angular/index.ts');
  const program = ts.createProgram([entry], {moduleResolution:ts.ModuleResolutionKind.Bundler, module:ts.ModuleKind.ESNext});
  const checker = program.getTypeChecker();
  const module = checker.getSymbolAtLocation(program.getSourceFile(entry)!)!;
  const names = checker.getExportsOfModule(module).map(symbol => symbol.name);
  for (const name of components) {
    assert.ok(names.includes(`${name}Component`), name);
    assert.equal(typeof react[name], 'function', name);
  }
});
test('the shared style entry includes each workflow family', () => {
  const css = readFileSync(new URL('../styles/components.css', import.meta.url), 'utf8');
  for (const family of ['accordion','error-summary','record-views','skeleton']) {
    assert.ok(css.includes(`@import './${family}.css';`), family);
  }
});
