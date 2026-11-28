import assert from 'node:assert/strict';
import test from 'node:test';
import { resolve } from 'node:path';
import { formatDiagnostics, performCompilation, readConfiguration } from '@angular/compiler-cli';

test('all standalone navigation exports compile under strict Angular template checks', () => {
  const { options, errors } = readConfiguration(resolve('angular/tsconfig.json'), { noEmit: true });
  const { diagnostics } = performCompilation({ rootNames: [resolve('angular/navigation/index.ts')], options });
  assert.equal(formatDiagnostics([...errors, ...diagnostics]), '');
});
