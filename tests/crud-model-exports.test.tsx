import assert from 'node:assert/strict';
import test from 'node:test';
import * as legacyForm from '../angular/crud/form-model';
import * as legacyTable from '../angular/crud/table-model';
import * as legacyNumeric from '../angular/crud/numeric-format';
import * as form from '../shared/crud/form-model';
import * as table from '../shared/crud/table-model';
import * as numeric from '../shared/crud/numeric-format';

test('legacy Angular CRUD model paths forward the shared implementations', () => {
  for (const [legacy, shared] of [[legacyForm, form], [legacyTable, table], [legacyNumeric, numeric]]) {
    assert.deepEqual(Object.keys(legacy).sort(), Object.keys(shared).sort());
    for (const [name, value] of Object.entries(shared)) {
      assert.equal((legacy as Record<string, unknown>)[name], value, name);
    }
  }
});
