import assert from 'node:assert/strict';
import test from 'node:test';
import {existsSync} from 'node:fs';
import {mkdtemp, rm, writeFile, copyFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {build} from 'esbuild';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';

const chrome = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && existsSync(p));
const react = `
import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
import {BaftAppShell} from './react/shell';
const root=createRoot(q('#app')), render=()=>flushSync(()=>root.render(<BaftAppShell {...props} toolbar="Tools" notifications="Inbox" accountActions="Account" splash="Starting" onThemeChange={t=>changed=t}>Body</BaftAppShell>));
const click=el=>flushSync(()=>el.click()), key=el=>flushSync(()=>el.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})));
`;
const angular = `
import '@angular/compiler'; import {createApplication} from '@angular/platform-browser'; import {createComponent,reflectComponentType} from '@angular/core';
import {BaftAppShell} from './angular/shell/index';
const originalMatch = window.matchMedia.bind(window);
let change, override, subscribed;
window.matchMedia = query => {
  if (query !== '(max-width: 48rem)') return originalMatch(query);
  const media = originalMatch(query);
  return {get matches() {return override ?? media.matches},
    addEventListener(type, listener) {if (type === 'change') {change = listener; subscribed = query;}},
    removeEventListener(type, listener) {if (type === 'change' && listener===change) change = undefined;}};
};
const app=await createApplication(), slots={'*':'Body','[baftShellSplash]':'Starting','[baftShellToolbar]':'Tools','[baftShellNotifications]':'Inbox','[baftShellAccountActions]':'Account'};
const ref=createComponent(BaftAppShell,{hostElement:q('#app'),environmentInjector:app.injector,projectableNodes:reflectComponentType(BaftAppShell).ngContentSelectors.map(s=>slots[s]?[document.createTextNode(slots[s])]:[])});
app.attachView(ref.hostView);ref.instance.theme.subscribe(t=>changed=t);
const render=()=>{Object.entries(props).forEach(([k,v])=>ref.setInput(k,v));app.tick()},click=el=>{el.click();app.tick()},key=el=>{el.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));app.tick()};
`;
for (const framework of ['angular','react']) test(`${framework} shell: slots, responsive navigation modes, focus, theme and loading`, {skip: !chrome && 'Set CHROME_BIN to run'}, async()=>{
  const dir=await mkdtemp(join(tmpdir(),'baft-shell-'));
  try {
    if (framework==='angular') {
      const {options}=readConfiguration(resolve('angular/tsconfig.json'));
      const result=performCompilation({rootNames:[resolve('angular/shell/index.ts')],options:{...options,compilationMode:'full',rootDir:resolve('.'),outDir:dir}});
      assert.equal(formatDiagnostics(result.diagnostics),'');
    }
    const adapter=framework==='angular'?angular:react;
    const imports=adapter.split('\n').filter(l=>l.startsWith('import')).join('\n');
    const setup=adapter.split('\n').filter(l=>!l.startsWith('import')).join('\n');
    await build({stdin:{resolveDir:framework==='angular'?dir:process.cwd(),loader:'tsx',contents:`${imports}
      const q=s=>document.querySelector(s), check=(v,s)=>{if(!v)throw Error(s)};
      (async()=>{let changed; const props={groups:[
        {label:'Pages',links:[{href:'#home',label:'Home',badge:'۴',icon:'M2 2h20v20H2z'},{href:'#next',label:'Next'}]},
        {label:'More',badge:'۱',defaultOpen:false,links:[],groups:[
          {label:'History',defaultOpen:false,links:[{href:'#more',label:'Archive'}]},
        ]},
      ],currentRoute:'#home',loading:true,collapsibleNavigation:true,navigationModeLabels:{open:'Open navigation',icons:'Show icons only',closed:'Close navigation'}};
      ${setup}
      render();
      await new Promise(resolve=>requestAnimationFrame(resolve));
      render();
      const trigger=q('.bf-shell-toggle'), nav=q('nav'), visible=el=>!!el.getClientRects().length;
      if ('${framework}' === 'react') {
        const url = location.href;
        q('.bf-shell-skip').click();
        check(location.href === url && document.activeElement === q('main'),'skip without losing hash route');
      }
      check(q('header').textContent.includes('ToolsInboxAccount') && q('main').textContent==='Body','slots');
      check(q('progress') && q('main').getAttribute('aria-busy')==='true','loading');
      const theme=q('.bf-shell-theme'), icon=theme.querySelector('svg');
      const selected=()=>theme.querySelector('input:checked').value;
      check(theme.getAttribute('aria-label')==='حالت نمایش' && selected()==='light' &&
        icon.getAttribute('aria-hidden')==='true' && icon.getAttribute('focusable')==='false' && visible(icon),'named radio group and decorative icons');
      click(theme.querySelector('input[value=dark]'));
      check(changed==='dark' && selected()==='dark' && q('[data-theme]').dataset.theme==='dark','explicit dark theme');
      click(theme.querySelector('input[value=system]'));
      check(changed==='system' && selected()==='system' && q('[data-theme]').dataset.theme===(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),'system mode resolves separately from the emitted preference');
      if ('${framework}' === 'angular') {
        check(subscribed === '(max-width: 48rem)' && typeof change === 'function','uses the native viewport query');
        override = innerWidth > 768; change(); render();
        check(nav.dataset.mode === (override ? 'closed' : 'open'),'responds to media changes');
        override = undefined; change(); render();
        check(document.getElementById(trigger.getAttribute('aria-controls'))===nav,'viewport changes preserve ARIA target');
      }
      if (innerWidth > 768) {
        const side=q('.bf-shell-side'), control=q('.bf-shell-mode-desktop'), home=nav.querySelector('a');
        const width=()=>q('main').getBoundingClientRect().width;
        const openWidth=width();
        check(visible(control) && !visible(trigger) && visible(nav) && nav.dataset.mode==='open','desktop defaults to open');
        check(visible(home.querySelector('svg')) && !visible(nav.querySelector('svg[data-fallback]')),'only explicit icons appear alongside text');
        control.focus(); click(control);
        check(nav.dataset.mode==='icons' && width()>openWidth && document.activeElement===control,'compact rail grows the main pane and preserves focus');
        check(home.title==='Home' && home.querySelector('.bf-menu-label').textContent==='Home' &&
          visible(nav.querySelector('svg[data-fallback]')),'icon-only links retain labels and show fallback icons');
        const compactWidth=width(); click(control); home.focus();
        check(nav.hidden && !visible(side) && width()>compactWidth && document.activeElement===control &&
          control.getAttribute('aria-expanded')==='false' && control.getAttribute('aria-label')==='Open navigation','closed removes navigation and offers a reopen action');
        click(control);
        check(visible(nav) && nav.dataset.mode==='open' && width()===openWidth,'desktop reopens to the original width');
        const other=nav.querySelector('details:nth-of-type(2)'), topic=other.querySelector('details');
        check(!other.open && !topic.open && !topic.querySelector('a').checkVisibility(),'inactive descendants are hidden');
        click(other.firstElementChild); click(topic.firstElementChild);
        check(other.open && topic.open && visible(topic.querySelector('a')),'nested summaries reveal the link');
        click(topic.firstElementChild); click(other.firstElementChild);
        props.currentRoute='#more'; render(); await new Promise(resolve=>requestAnimationFrame(resolve));
        check(other.open && topic.open && topic.querySelector('[aria-current="page"]').hash==='#more','new route reveals all ancestors');
        click(other.firstElementChild); props.loading=false; render();
        check(!other.open && topic.open,'manual collapse survives unrelated render');
        if ('${framework}' === 'angular') { ref.destroy(); check(change === undefined,'removes the media listener on destruction'); }
        q('#result').textContent='passed'; return;
      }
      check(visible(trigger) && !visible(nav) && document.getElementById(trigger.getAttribute('aria-controls'))===nav,'initial disclosure');
      click(trigger);check(visible(nav) && nav.querySelector('[aria-current="page"] > span').textContent==='Home','route');
      check(nav.matches('.bf-menu') && nav.querySelectorAll('ul li a').length===3 &&
        nav.querySelector('.bf-menu-badge').textContent==='۴','shared menu structure');
      const more=nav.querySelectorAll('details')[1], summary=more.querySelector('summary');
      check(!more.open,'initially collapsed group');
      click(summary);check(more.open,'native disclosure opens');
      click(summary);check(!more.open,'native disclosure closes');
      const compact=q('.bf-shell-mode-mobile'); compact.focus(); click(compact);
      check(nav.dataset.mode==='icons' && compact.getAttribute('aria-pressed')==='true' && document.activeElement===compact,'mobile switches to compact mode without losing focus');
      click(compact); check(nav.dataset.mode==='open' && compact.getAttribute('aria-pressed')==='false','mobile switches back to text and icons');
      const link=nav.querySelector('a');link.focus();key(link);check(!visible(nav) && document.activeElement===trigger,'escape focus');
      click(trigger);click(link);check(!visible(nav) && document.activeElement===q('main'),'link focus');
      click(trigger);check(visible(nav),'reopens before host navigation');
      const pages=nav.querySelector('details');
      click(pages.querySelector('summary'));check(!pages.open,'a group with the current page can still be collapsed');
      props.currentRoute='#next';render();
      await new Promise(resolve=>requestAnimationFrame(resolve));
      check(pages.open,'a new page in a manually collapsed group reveals its destination');
      check(!visible(nav) && trigger.getAttribute('aria-expanded')==='false','host route change closes the mobile navigation');
      props.currentRoute='#home';render();check(!visible(nav),'returning to a previous route stays closed');
      click(trigger);check(visible(nav),'can reopen after route change');
      props.currentRoute='#next';props.loading=false;props.showSplash=true;render();check(q('[role=status]').textContent.trim()==='Starting' && !visible(q('main')),'splash');
      props.showSplash=false;render();check(visible(q('main')) && !q('progress') && nav.querySelector('[aria-current]').textContent==='Next','ready');
      props.currentRoute='#more';render();
      click(trigger);check(more.open && nav.querySelector('[aria-current="page"]').hash==='#more','current route reveals its group');
      if ('${framework}' === 'angular') {
        ref.destroy();
        check(change === undefined,'removes the media listener on destruction');
      }
      q('#result').textContent='passed';})().catch(e=>q('#result').textContent=e.message);`},nodePaths:[resolve('node_modules')],bundle:true,outfile:join(dir,'test.js')});
    for (const css of ['shell.css','tokens.css','menu.css']) await copyFile(resolve('styles',css),join(dir,css));
    const html=join(dir,'test.html');await writeFile(html,'<!doctype html><meta charset=utf-8><link rel=stylesheet href=shell.css><div id=app dir=rtl></div><output id=result></output><script src=test.js></script>');
    for (const width of [520, 1200]) {
      const {stdout}=await promisify(execFile)(chrome!,['--headless','--disable-gpu',`--window-size=${width},800`,...(process.getuid?.()===0?['--no-sandbox']:[]),`--user-data-dir=${join(dir,'profile')}`,'--virtual-time-budget=5000','--dump-dom',pathToFileURL(html).href],{timeout:45000});
      assert.equal(stdout.match(/<output id="result">(.*?)<\/output>/)?.[1],'passed',`${framework} shell at width ${width}`);
    }
  } finally {await rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:100});}
});
