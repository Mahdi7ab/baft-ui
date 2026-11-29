import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {build} from 'esbuild';

// Offline DOM integration with the installed browser; no downloads or test-only runtime dependency.
const browser = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && existsSync(p));
test('grid interactions preserve page selection, dispatch scoped exports and ignore stale lazy children', {skip: !browser && 'Set CHROME_BIN to run the browser test'}, async () => {
  const dir = await mkdtemp(join(tmpdir(),'baft-grid-'));
  try {
    await build({stdin:{resolveDir:process.cwd(),loader:'tsx',contents:`
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {BaftDataGrid} from './react/data-grid';
      const root=createRoot(document.getElementById('app')), q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
      const click=el=>flushSync(()=>el.click()), button=name=>all('button').find(b=>b.textContent===name), check=(v,s)=>{if(!v)throw Error(s)};
      const rows=[{id:1},{id:2},{id:3}], columns=[{field:'id',header:'ID'}], rowKey=r=>r.id;
      const pending=[], requests=[], changes=[], props={rows,columns,rowKey,selectable:true,paginated:true,pageSize:1,onExport:r=>requests.push(r),onSelectionChange:s=>changes.push(s)};
      const render=p=>flushSync(()=>root.render(<BaftDataGrid {...p}/>));
      const tick=()=>new Promise(r=>setTimeout(r,10));
      (async()=>{render(props);
        const hasIcon=el=>{const icon=el.querySelector('svg.bf-grid-icon');return !!icon?.querySelector('path').getAttribute('d') &&
        icon.getAttribute('aria-hidden')==='true' && icon.getAttribute('focusable')==='false'};
        check(hasIcon(button('دریافت خروجی')) && hasIcon(button('صفحه بعد')) &&
          button('صفحه بعد').querySelector('svg').hasAttribute('data-directional'),'decorative export and pager icons');
        click(q('thead input'));click(button('صفحه بعد'));click(q('thead input'));
        check(changes.at(-1).keys.join()==='1,2','page toggle lost off-page keys');
        click(button('انتخاب همه نتایج'));click(q('tbody input'));
        check(changes.at(-1).all && changes.at(-1).keys.join()==='2','all-results exclusions');
        const selects=all('.bf-grid-toolbar select');
        flushSync(()=>{selects[0].value='selected';selects[0].dispatchEvent(new Event('change',{bubbles:true}));selects[1].value='xlsx';selects[1].dispatchEvent(new Event('change',{bubbles:true}))});
        click(button('دریافت خروجی')); const out=requests.at(-1);
        check(out.scope==='selected' && out.format==='xlsx' && out.rows.map(rowKey).join()==='1,3','scoped export');
        const prefs=[],queries=[];
        render({...props,sortable:true,configurable:true,columnPreferences:{},query:{page:0,pageSize:1,sort:null,filters:{}},onQueryChange:q=>queries.push(q),onColumnPreferencesChange:p=>prefs.push(p),columns:[...columns,{field:'other',header:'Other'}]});
        check(hasIcon(q('.bf-grid-sort')) && hasIcon(q('.bf-grid-settings summary')),'sortable-header and column-settings icons');
        click(q('.bf-grid-sort'));check(queries.at(-1).sort.direction==='asc' && !q('th[aria-sort]'),'controlled sort');
        click(q('.bf-grid-settings summary'));click(q('.bf-grid-settings input[type=checkbox]'));
        check(prefs.at(-1).hidden.includes('id') && q('.bf-grid-sort').textContent.includes('ID'),'controlled visibility');
        const many=Array.from({length:80},(_,i)=>({id:i+1}));
        render({rows:many,columns,rowKey,virtual:{rowHeight:24,viewportHeight:96,overscan:0}});
        const el=q('.ui-data-grid');flushSync(()=>{el.scrollTop=720;el.dispatchEvent(new Event('scroll'))});
        await tick();check(Number(q('tbody tr[aria-rowindex]').getAttribute('aria-rowindex'))>15,'scroll did not advance the window');
        const tree={parentKey:r=>r.parent,hasChildren:r=>r.id===1,loadChildren:()=>new Promise(resolve=>pending.push(resolve))};
        render({rows,columns,rowKey,tree});const toggle=()=>click(q('tbody button'));
        const branch=q('tbody button'), branchPath=()=>branch.querySelector('path').getAttribute('d');
        const closed=branchPath();check(hasIcon(branch) && branch.getAttribute('aria-expanded')==='false','closed tree icon');
        toggle();check(branchPath()!==closed && branch.getAttribute('aria-expanded')==='true','open tree icon');
        await tick();toggle();await tick();toggle();await tick();
        check(pending.length===2,'lazy request not invalidated');pending[0]([{id:111,parent:1}]);await tick();check(!q('tbody').textContent.includes('111'),'stale child accepted');
        pending[1]([{id:222,parent:1}]);await tick();check(q('tbody').textContent.includes('222'),'current child missing');
        document.getElementById('result').textContent='PASSED';
      })().catch(e=>document.getElementById('result').textContent='FAILED: '+e.message);
    `},bundle:true, outfile:join(dir,'run.js'),define:{'process.env.NODE_ENV':'"production"'}});
    await copyFile('styles/data-grid.css', join(dir,'grid.css'));
    const path = join(dir,'test.html'); await writeFile(path,'<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="grid.css"><main id="app"></main><output id="result"></output><script src="run.js"></script>');
    const {stdout} = await promisify(execFile)(browser!, ['--headless',...(process.getuid?.() === 0 ? ['--no-sandbox'] : []),'--disable-gpu','--disable-background-networking',`--user-data-dir=${join(dir,'profile')}`,'--virtual-time-budget=6000','--dump-dom',pathToFileURL(path).href], {timeout:45000});
    assert.match(stdout, /<output id="result">PASSED<\/output>/);
  } finally { await rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:100}); }
});
