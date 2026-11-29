import assert from 'node:assert/strict';
import test from 'node:test';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';
import * as react from '../react';
import {componentCatalog, componentCategories, componentCount} from '../examples/component-catalog';
import {samples} from '../examples/gallery';

test('catalog has stable unique IDs and bilingual names in valid categories', () => {
  const ids = new Set<string>();
  const categories = new Set<string>();
  for (const {id, nameFa, nameEn, category} of componentCatalog) {
    assert.match(id, /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
    assert.ok(!ids.has(id), `duplicate catalog ID: ${id}`);
    ids.add(id);
    assert.match(nameFa, /\p{Script=Arabic}/u, id);
    assert.match(nameEn, /[A-Za-z]/, id);
    assert.ok(Object.hasOwn(componentCategories, category), `${id}: ${category}`);
    categories.add(category);
  }
  assert.deepEqual(categories, new Set(Object.keys(componentCategories)));
  assert.equal(componentCount, ids.size);
});

test('gallery covers every distinct public React component without counting aliases, helpers or services', () => {
  const components = Object.entries(react).filter(([name, value]) =>
    /^[A-Z]/.test(name) && typeof value === 'function' && value !== react.ToastQueue,
  );
  const names = componentCatalog.map(({reactExport}) => reactExport);
  assert.deepEqual(names, Object.keys(samples)); // Keep the original gallery and poster order.
  const shown = names.map(name => react[name]);
  assert.equal(new Set(shown).size, shown.length, 'a component or alias was counted twice');
  assert.deepEqual(new Set(shown), new Set(components.map(([, value]) => value)));
});

test('Angular counterparts resolve to public components or directives, not services or helpers', () => {
  // Inspect declarations without evaluating the Angular barrel in the React demo or Node JIT.
  const configPath = fileURLToPath(new URL('../angular/tsconfig.json', import.meta.url));
  const entry = fileURLToPath(new URL('../angular/index.ts', import.meta.url));
  const config = ts.readConfigFile(configPath, ts.sys.readFile);
  assert.equal(config.error, undefined);
  const {fileNames, options, errors} = ts.parseJsonConfigFileContent(config.config, ts.sys, dirname(configPath));
  assert.deepEqual(errors, []);
  const program = ts.createProgram(fileNames, options);
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(entry);
  assert.ok(source, 'Angular entry not loaded');
  const barrel = checker.getSymbolAtLocation(source);
  assert.ok(barrel, 'Angular entry has no module symbol');
  const exports = new Map(checker.getExportsOfModule(barrel).map(symbol => [symbol.name, symbol]));
  const bindings = new Map<ts.Declaration, string[]>();
  for (const {id, angularExport} of componentCatalog) {
    if (angularExport === null) continue;
    const symbol = exports.get(angularExport);
    assert.ok(symbol, `${id}: ${angularExport} is not exported by Angular`);
    const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    const declaration = target.valueDeclaration;
    assert.ok(declaration && ts.isClassDeclaration(declaration) && ts.getDecorators(declaration)?.some(({expression}) =>
      ts.isCallExpression(expression) && ts.isIdentifier(expression.expression) &&
      ['Component', 'Directive'].includes(expression.expression.text),
    ), `${id}: ${angularExport} is not an Angular component or directive`);
    const ids = bindings.get(declaration) ?? [];
    ids.push(id);
    bindings.set(declaration, ids);
  }
  // Unlike React, Angular uses the same app-input declaration for these two native controls.
  assert.deepEqual([...bindings.values()].filter(ids => ids.length > 1), [['input', 'textarea']]);
});
