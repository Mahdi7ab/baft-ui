import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';
import * as react from '../react';
import {componentCatalog, componentCategories, componentCount, formatCatalogCount} from '../examples/component-catalog';
import {samples} from '../examples/gallery';

test('catalog has stable unique IDs and bilingual names in valid categories', () => {
  const ids = new Set<string>();
  const categories = new Set<string>();
  for (const {id, nameFa, nameEn, category, reactExport} of componentCatalog) {
    assert.match(id, /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
    assert.ok(!ids.has(id), `duplicate catalog ID: ${id}`);
    ids.add(id);
    assert.match(nameFa, /\p{Script=Arabic}/u, id);
    assert.match(nameEn, /[A-Za-z]/, id);
    assert.ok(Object.hasOwn(componentCategories, category), `${id}: ${reactExport} has unknown catalog category ${category}`);
    categories.add(category);
  }
  assert.deepEqual(categories, new Set(Object.keys(componentCategories)));
  assert.equal(componentCount, ids.size);
});

test('catalog covers every distinct public React component without counting aliases, helpers or services', () => {
  // The React barrel uses capitalized function names for components; exclude the toast service by identity.
  const components = new Map(Object.entries(react).filter(([name, value]) =>
    /^[A-Z]/.test(name) && typeof value === 'function' && value !== react.ToastQueue,
  ));
  const covered = new Map<(typeof react)[keyof typeof react], string>();
  for (const {id, reactExport} of componentCatalog) {
    const component = components.get(reactExport);
    assert.ok(component, `${id}: ${reactExport} is not a public React component`);
    const previous = covered.get(component);
    assert.ok(!previous, `${id}: ${reactExport} duplicates ${previous}`);
    covered.set(component, `${reactExport} (${id})`);
  }
  const unlisted = [...components].filter(([, component]) => !covered.has(component)).map(([name]) => name).sort();
  assert.equal(unlisted.length, 0, `Unlisted public React component exports: ${unlisted.join(', ')}`);
});

test('catalog retains the gallery and poster sample order', () => {
  assert.deepEqual(componentCatalog.map(({reactExport}) => reactExport), Object.keys(samples));
});

test('README gallery heading and poster alt text use the catalog count', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  const count = formatCatalogCount(componentCount);
  const headings = readme.split(/\r?\n/).filter(line => line.startsWith('## گالری:'));
  const altTexts = [...readme.matchAll(/!\[([^\]\r\n]*)\]\(docs\/components\.png\)/g)].map(([, alt]) => alt);
  assert.deepEqual(headings, [`## گالری: ${count} مستقل`], 'Update the README gallery heading when the catalog count changes');
  assert.deepEqual(altTexts, [`تصویر گالری کامل بافت با ${count}`], 'Update the README poster alt text when the catalog count changes');
});

const angularCatalogExceptions = {
  ExactAmountDirective: 'Opt-in Reactive Forms behavior for a native input; documented in the Angular exact amount guide.',
  BaftFilePreviewComponent: 'Decorative file-upload subcomponent; the React preview is private.',
  UiGridColumnDirective: 'Data-grid column template slot.',
  UiGridDetailRowDirective: 'Data-grid detail-row template slot.',
  BaftResizeDirective: 'Nonvisual resize utility; the React counterpart is a hook.',
};

test('catalog covers the public Angular components and directives except named supporting exports', () => {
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
  const unalias = (symbol: ts.Symbol) => symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
  const corePath = ts.resolveModuleName('@angular/core', entry, options, ts.sys).resolvedModule?.resolvedFileName;
  const core = corePath && program.getSourceFile(corePath);
  assert.ok(core, 'Angular core declarations not loaded');
  const coreModule = checker.getSymbolAtLocation(core);
  assert.ok(coreModule, 'Angular core has no module symbol');
  const decorators = new Set(checker.getExportsOfModule(coreModule)
    .filter(({name}) => name === 'Component' || name === 'Directive').map(unalias));
  assert.equal(decorators.size, 2, 'Angular core should export Component and Directive');

  const components = new Map<string, ts.ClassDeclaration>();
  for (const [name, symbol] of exports) {
    const declaration = unalias(symbol).valueDeclaration;
    if (declaration && ts.isClassDeclaration(declaration) && ts.getDecorators(declaration)?.some(({expression}) => {
      if (!ts.isCallExpression(expression)) return false;
      const decorator = checker.getSymbolAtLocation(expression.expression);
      return decorator && decorators.has(unalias(decorator));
    })) components.set(name, declaration);
  }

  const bindings = new Map<ts.ClassDeclaration, {id: string; angularExport: string}[]>();
  for (const {id, angularExport} of componentCatalog) {
    if (angularExport === null) continue;
    assert.ok(exports.has(angularExport), `${id}: ${angularExport} is not exported by Angular`);
    const declaration = components.get(angularExport);
    assert.ok(declaration, `${id}: ${angularExport} is not an Angular component or directive`);
    const rows = bindings.get(declaration) ?? [];
    rows.push({id, angularExport});
    bindings.set(declaration, rows);
  }
  // Unlike React, Angular uses the same app-input declaration for these two native controls.
  const reused = [...bindings.values()].filter(rows => rows.length > 1);
  assert.deepEqual(reused.map(rows => rows.map(({id}) => id)), [['input', 'textarea']],
    `Unexpected Angular declaration reuse: ${reused.flat().map(({angularExport, id}) => `${angularExport} (${id})`).join(', ')}`);

  const covered = new Set(bindings.keys());
  for (const [name, reason] of Object.entries(angularCatalogExceptions)) {
    const declaration = components.get(name);
    assert.ok(declaration, `${name}: stale Angular catalog exception (${reason})`);
    assert.ok(!covered.has(declaration), `${name}: Angular catalog exception overlaps with another entry (${reason})`);
    covered.add(declaration);
  }
  const unlisted = [...components].filter(([, declaration]) => !covered.has(declaration)).map(([name]) => name).sort();
  assert.equal(unlisted.length, 0, `Unlisted public Angular component/directive exports: ${unlisted.join(', ')}`);
});
