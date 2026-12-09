import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {cpSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const lock = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8'));
const env = {...process.env};
delete env.NODE_PATH;

export const hosts = {
  react: {
    label: 'React',
    sources: ['react'],
    runtime: ['react', 'react-dom'],
    tools: ['@types/react', '@types/react-dom'],
    compiler: 'node_modules/typescript/bin/tsc',
    styleMarker: '.bf-button',
  },
  angular: {
    label: 'Angular',
    sources: ['angular'],
    runtime: ['@angular/common', '@angular/core', '@angular/forms', '@angular/platform-browser', '@angular/router', 'rxjs', 'tslib'],
    tools: ['@angular/compiler', '@angular/compiler-cli', '@babel/core'],
    compiler: 'node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js',
    viteConfig: ['--config', 'vite.config.mjs'],
    styleMarker: 'select[app-select]',
  },
  vue: {
    label: 'Vue',
    sources: ['vue'],
    runtime: ['vue'],
    tools: [],
    compiler: 'node_modules/typescript/bin/tsc',
    styleMarker: '.bf-button',
  },
};

function pinned(names) {
  return Object.fromEntries(names.map(name => {
    const version = lock.packages[`node_modules/${name}`]?.version;
    assert.ok(version, `${name} must be pinned in the reference lockfile`);
    return [name, version];
  }));
}

function run(cwd, args) {
  const result = spawnSync(process.execPath, args, {cwd, env, stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) throw Error(`Command failed (${result.signal ?? result.status}): ${args.join(' ')}`);
}

function verifyBuild(dir, styleMarker) {
  const html = readFileSync(join(dir, 'index.html'), 'utf8');
  const script = html.match(/<script\b[^>]*\bsrc="\.\/([^"/]+\/[^"/]+\.js)"/)?.[1];
  const stylesheet = html.match(/<link\b[^>]*\bhref="\.\/([^"/]+\/[^"/]+\.css)"/)?.[1];
  assert.ok(script && stylesheet, 'Built HTML must reference local JS and global CSS assets');
  assert.ok(readFileSync(join(dir, script)).length > 0);
  const css = readFileSync(join(dir, stylesheet), 'utf8');
  for (const marker of ['--ui-control-main:', styleMarker, '.baft-crud', '.baft-pattern-dialog']) {
    assert.ok(css.includes(marker), `Compiled CSS is missing ${marker}`);
  }
  assert.ok(readdirSync(join(dir, 'assets')).some(name => name.endsWith('.woff2')), 'Vite must emit the Baft font');
}

// Pass a fresh directory outside the checkout so Baft never resolves demo dependencies.
export function buildHostFixture(scratch, name) {
  const npm = process.env.npm_execpath;
  if (!npm) throw Error('Run host builds through npm run test:hosts or npm run smoke:browsers.');
  const host = hosts[name];
  const dir = join(scratch, name);
  cpSync(join(root, 'tests', 'fixtures', 'hosts', name), dir, {recursive: true});
  for (const path of ['grid', 'shared', 'styles', ...host.sources]) {
    cpSync(join(root, path), join(dir, 'baft', path), {recursive: true});
  }
  const dependencies = pinned(host.runtime);
  const devDependencies = pinned(['typescript', 'vite', ...host.tools]);
  console.log(`\n=== ${name} fixture ===\n${Object.entries({...dependencies, ...devDependencies})
    .map(([pkg, version]) => `${pkg}@${version}`).join(', ')}`);
  writeFileSync(join(dir, 'package.json'), JSON.stringify({private: true, type: 'module', dependencies, devDependencies}));
  run(dir, [npm, 'install', '--no-package-lock', '--prefer-offline', '--ignore-scripts', '--no-audit', '--no-fund']);
  run(dir, [host.compiler, '-p', 'tsconfig.json', '--pretty', 'false']);
  run(dir, ['node_modules/vite/bin/vite.js', 'build', '--base=./', ...(host.viteConfig ?? [])]);
  verifyBuild(join(dir, 'dist'), host.styleMarker);
  return dir;
}
