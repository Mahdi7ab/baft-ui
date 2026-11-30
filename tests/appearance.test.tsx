import test from 'node:test';
import assert from 'node:assert/strict';
import {readAppearance, resetAppearance, saveAppearancePreference} from '../examples/appearance';

const defaults = {theme: 'dark', palette: 'blue', direction: 'rtl', font: 'vazir', textSize: 'standard', density: 'standard'};

function memoryStorage(initial: Record<string, string> = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => values.get(key) ?? null,
    removeItem: (key: string) => { values.delete(key); },
    setItem: (key: string, value: string) => { values.set(key, value); },
  };
}

test('defaults are dark, blue, RTL and Vazir; the legacy palette is retained', () => {
  assert.deepEqual(readAppearance(memoryStorage()), defaults);
  assert.deepEqual(readAppearance(memoryStorage({'baft.workbench.palette': 'plum'})), {...defaults, palette: 'plum'});
});

test('appearance changes round-trip independently through storage', () => {
  const storage = memoryStorage();
  saveAppearancePreference('theme', 'light', storage);
  saveAppearancePreference('palette', 'jade', storage);
  saveAppearancePreference('direction', 'ltr', storage);
  saveAppearancePreference('font', 'system', storage);
  assert.deepEqual(readAppearance(storage), {...defaults, theme: 'light', palette: 'jade', direction: 'ltr', font: 'system'});
  saveAppearancePreference('font', 'vazir', storage);
  assert.deepEqual(readAppearance(storage), {...defaults, theme: 'light', palette: 'jade', direction: 'ltr'});
});

test('invalid values fall back independently, and unavailable storage does not throw', () => {
  assert.deepEqual(readAppearance(memoryStorage({
    'baft.workbench.theme': 'obsolete', 'baft.workbench.palette': 'constructor',
    'baft.workbench.density': 'obsolete', 'baft.workbench.text-size': 'invalid',
    'baft.workbench.font': 'unknown', 'baft.workbench.direction': 'ltr',
  })), {...defaults, direction: 'ltr'});
  const blocked = () => { throw new Error('Storage unavailable'); };
  assert.deepEqual(readAppearance({getItem: blocked}), defaults);
  assert.doesNotThrow(() => saveAppearancePreference('theme', 'dark', {setItem: blocked}));
});

test('system theme, text scale and density round-trip; reset only clears appearance preferences', () => {
  const storage = memoryStorage({'baft.docs.framework': 'vue', 'baft.workbench.palette': 'jade'});
  saveAppearancePreference('theme', 'system', storage);
  saveAppearancePreference('textSize', 'extra-large', storage);
  saveAppearancePreference('density', 'compact', storage);
  assert.deepEqual(readAppearance(storage), {...defaults, palette: 'jade', theme: 'system', textSize: 'extra-large', density: 'compact'});
  assert.deepEqual(resetAppearance(storage), defaults);
  assert.deepEqual(readAppearance(storage), defaults);
  assert.equal(storage.getItem('baft.docs.framework'), 'vue');
  assert.deepEqual(resetAppearance({removeItem() { throw new Error('Storage unavailable'); }}), defaults);
});
