import assert from 'node:assert/strict';
import {test} from 'node:test';
import {existsSync} from 'node:fs';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {build} from 'esbuild';
import {createSSRApp, h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {AuditLogTable, BaftDataGrid, BaftKanbanBoard, CrudSimpleForm, CrudWizard, GenericCrudTable, PriceTierDisplay} from '../vue/data';
import {demos} from '../examples/vue-demos/data';

const ssr = (node: ReturnType<typeof h>) => renderToString(createSSRApp({render: () => node}));

test('all Vue DATA demos render standalone with the shared style hooks', async () => {
  const hooks = {
    'filter-builder': 'bf-filter-builder',
    'pivot-table': 'bf-pivot',
    'cohort-table': 'bf-cohort',
    'data-grid': 'ui-data-grid', 'bulk-action-bar': 'bf-bulk-action-bar',
    'crud-table': 'baft-crud-scroll', 'crud-form': 'baft-crud-fields',
    'crud-wizard': 'مرحلهٔ ۱ از ۲', 'price-tier-display': 'baft-pattern-tiers', 'audit-log-table': 'baft-pattern-audit',
    'kanban-board': 'bf-kanban',
  };
  assert.deepEqual(Object.keys(demos), Object.keys(hooks));
  for (const [id, demo] of Object.entries(demos)) {
    assert.match(await ssr(h(demo.component)), new RegExp(hooks[id as keyof typeof hooks]));
    assert.match(demo.code, /<script setup lang="ts">/);
  }
  assert.equal(new Set([BaftDataGrid, GenericCrudTable, CrudSimpleForm, CrudWizard, PriceTierDisplay, AuditLogTable, BaftKanbanBoard]).size, 7);
});

test('price tiers preserve the limit and formatter; audit states expose meaningful content', async () => {
  const tiers = [{minQuantity: 1, unitPrice: 100}, {minQuantity: 2, unitPrice: 75}];
  const html = await ssr(h(PriceTierDisplay, {tiers, limit: 1, formatPrice: p => `price:${p}`}));
  assert.match(html, /price:100/);
  assert.doesNotMatch(html, /price:75/);
  assert.match(html, /۱ قیمت دیگر/);
  assert.doesNotMatch(await ssr(h(PriceTierDisplay, {tiers: []})), /baft-pattern-tiers/);
  assert.match(await ssr(h(AuditLogTable, {isLoading: true, hasError: true})), /role="status"/);
  assert.match(await ssr(h(AuditLogTable, {hasError: true, onRetry: () => {}})), /تلاش دوباره/);
  assert.match(await ssr(h(AuditLogTable, {emptyMessage: 'No activity'})), /No activity/);
  const entry = {id: 1, actorDisplayName: '', action: 'Update', route: '/orders', httpMethod: 'PUT', occurredAt: 'invalid date',
    level: 'error', storeName: 'Store', durationMilliseconds: 1250, statusCode: 500};
  const managed = await ssr(h(AuditLogTable, {entries: [entry], showLevel: true, managementMode: true}));
  for (const text of ['کاربر سیستم', 'فروشگاه: Store', 'خطا (500)', '1.3 ثانیه', 'invalid date']) assert.ok(managed.includes(text));
  const basic = await ssr(h(AuditLogTable, {entries: [entry]}));
  assert.doesNotMatch(basic, /فروشگاه: Store|خطا \(500\)/);
});

// Use the repository's offline installed-browser convention, with no new test dependency.
const browser = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && existsSync(p));

test('Vue DATA interactions in an actual DOM', {skip: !browser && 'Set CHROME_BIN to run the browser test', timeout: 50_000}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-vue-data-'));
  try {
    await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
      import {createApp,h,nextTick,shallowRef} from 'vue';
      import {AuditLogTable,BaftDataGrid,CrudSimpleForm,CrudWizard,GenericCrudTable,defaultQuery} from './vue/data';
      const view=shallowRef(()=>null);
      createApp({render:()=>view.value()}).mount('#app');
      const mount=async(C,p)=>{view.value=()=>h(C,p);await nextTick();};
      const q=s=>document.querySelector('#app '+s), all=s=>[...document.querySelectorAll('#app '+s)];
      const button=s=>all('button').find(b=>b.textContent.trim()===s);
      const check=(ok,label)=>{if(!ok) throw Error(label);};
      const click=async el=>{if(!el) throw Error('Missing control'); el.click(); await nextTick();};
      const input=async(el,v,type='input')=>{el.value=v;el.dispatchEvent(new Event(type,{bubbles:true}));await nextTick();};
      const tick=async()=>{await nextTick();await nextTick();};
      const rows=[{id:1,name:'رشت'},{id:2,name:'تهران'},{id:3,name:'شیراز'}], columns=[{field:'id',header:'ID'},{field:'name',header:'City'}], rowKey=r=>r.id;
      const ids=()=>all('tbody tr').filter(r=>r.cells.length>1).map(r=>Array.from(r.cells).find(c=>/^\\d+$/.test(c.textContent.trim()))?.textContent).join(',');
      (async()=>{
        const selections=[],exports=[];
        await mount(BaftDataGrid,{rows,columns,rowKey,sortable:true,filterable:true,selectable:true,paginated:true,pageSize:2,
          'onUpdate:selection':s=>selections.push(s),onExport:r=>exports.push(r)});
        const hasIcon=el=>{const icon=el.querySelector('svg.bf-grid-icon');return !!icon?.querySelector('path').getAttribute('d') &&
        icon.getAttribute('aria-hidden')==='true' && icon.getAttribute('focusable')==='false'};
        check(ids()==='1,2','client first page');
        check(hasIcon(button('دریافت خروجی')) && hasIcon(button('صفحه بعد')) && hasIcon(q('.bf-grid-sort')),'decorative grid icons');
        await click(q('tbody input'));
        check(q('thead input[type=checkbox]').indeterminate,'mixed page selection');
        await click(button('صفحه بعد'));
        await click(q('thead input[type=checkbox]'));
        check(selections.at(-1).keys.join(',')==='1,3','cross-page selection');
        await click(button('انتخاب همه نتایج'));
        await click(q('tbody input'));
        await input(all('.bf-grid-toolbar select')[0],'selected','change');
        await click(button('دریافت خروجی'));
        check(exports.at(-1).scope==='selected' && exports.at(-1).rows.map(rowKey).join(',')==='1,2','selected export excludes unchecked row');
        await click(q('.bf-grid-sort'));
        await click(q('.bf-grid-sort'));
        check(ids()==='3,2' && q('[aria-sort]').getAttribute('aria-sort')==='descending','descending and page reset');
        await click(q('.bf-grid-filters summary'));
        await input(all('.bf-grid-filter')[1],'تهران');
        check(ids()==='2' && selections.at(-1).keys.length===0 && !selections.at(-1).all,'filter and selection reset');

        const requests=[],prefs=[];
        const serverQuery={...defaultQuery(2),page:1,filters:{name:'server-only'}};
        await mount(BaftDataGrid,{key:'server',rows:[rows[2],rows[0]],columns,rowKey,mode:'server',query:serverQuery,totalRows:6,
          filterable:true,paginated:true,configurable:true,columnPreferences:{},'onUpdate:query':r=>requests.push(r),onColumnPreferencesChange:p=>prefs.push(p)});
        check(ids()==='3,1','server rows must not be queried or paged again');
        await click(button('صفحه بعد'));
        check(requests.at(-1).page===2 && ids()==='3,1','server page request');
        await click(q('.bf-grid-filters summary'));
        const serverFilter=all('.bf-grid-filter')[1];
        await input(serverFilter,'not accepted');
        check(requests.at(-1).filters.name==='not accepted' && serverFilter.value==='server-only','controlled filter rejection');
        check(hasIcon(q('.bf-grid-settings summary')),'column settings icon');
        await click(q('.bf-grid-settings summary'));
        await click(q('.bf-grid-settings input[type=checkbox]'));
        check(prefs.at(-1).hidden.includes('id') && q('.bf-grid-settings input[type=checkbox]').checked,'controlled visibility rejection');

        const pending=[], tree={parentKey:r=>r.parent,hasChildren:r=>r.id===1,loadChildren:()=>new Promise(r=>pending.push(r))};
        await mount(BaftDataGrid,{key:'tree',rows,columns,rowKey,tree,renderDetail:(row,{close})=>h('button',{onClick:close},'Close detail')});
        const branch=()=>q('button[aria-label="زیرردیف‌های 1"]');
        await click(branch()); await click(branch()); await click(branch());
        check(pending.length===2,'lazy collapse cancels an in-flight request');
        pending[0]([{id:10,parent:1,name:'Obsolete'}]); await tick();
        check(!q('tbody').textContent.includes('Obsolete'),'stale lazy result ignored');
        pending[1]([{id:11,parent:1,name:'Child'}]); await tick();
        check(q('tbody').textContent.includes('Child'),'active lazy result rendered');
        const toggle=q('.ui-grid-toggle-cell button');
        const closedIcon=toggle.querySelector('path').getAttribute('d');
        await click(toggle);
        check(hasIcon(toggle) && toggle.getAttribute('aria-expanded')==='true' && toggle.querySelector('path').getAttribute('d')!==closedIcon,'expanded row icon');
        await click(button('Close detail'));
        check(!q('.ui-grid-detail') && document.activeElement===toggle,'detail close restores focus');

        const many=Array.from({length:80},(_,i)=>({id:i+1,name:'City'}));
        await mount(BaftDataGrid,{key:'virtual',rows:many,columns,rowKey,virtual:{rowHeight:28,viewportHeight:112,overscan:0}});
        check(all('tbody tr[aria-rowindex]').length < 12,'fixed row window bounds initial rendering');
        const viewport=q('.ui-data-grid');
        viewport.scrollTop=700; viewport.dispatchEvent(new Event('scroll')); await nextTick();
        check(Number(q('tbody tr[aria-rowindex]').getAttribute('aria-rowindex'))>15,'scroll advances the virtual window');

        const actions=[];
        await mount(GenericCrudTable,{rows,columns:[{key:'name',header:'City'}],rowKey,actions:[{id:'edit',label:'Edit',disabled:r=>r.id===2},
          {id:'delete',label:'Delete',visible:r=>r.id===1}],onAction:(id,row)=>actions.push([id,row.id]),onAdd:()=>actions.push('add')});
        await click(button('Add')); await click(button('Delete'));
        check(JSON.stringify(actions)===JSON.stringify(['add',['delete',1]]),'CRUD actions and add');
        await click(button('City'));
        check(q('th[aria-sort="ascending"]'),'CRUD sorting');
        await input(q('input[type=search]'),'تهران');
        check(all('tbody tr').length===1 && button('Edit').disabled && !button('Delete'),'CRUD normalized search, conditional actions');

        const draft=[], saved=[], simple=[{key:'active',type:'toggle'},{key:'amount',type:'price',dependsOn:'active',dependsValue:true,min:1000,required:true},
          {key:'mode',type:'select',options:[{label:'Numeric',value:1},{label:'String',value:'1'}],defaultValue:'1'}];
        await mount(CrudSimpleForm,{fields:simple,'onUpdate:values':v=>draft.push(v),onSave:v=>saved.push(v)});
        check(!q('[inputmode=decimal]') && q('select').selectedIndex===2,'conditional field and typed select default');
        await click(q('input[type=checkbox]')); await click(button('Save'));
        check(q('.baft-crud-field-error').textContent==='Required' && saved.length===0,'required price');
        await input(q('[inputmode=decimal]'),'۱۲۳'); await click(button('Save'));
        check(q('.baft-crud-field-error').textContent==='Minimum: 1000','minimum validation');
        await input(q('[inputmode=decimal]'),'۱۲۳۴');
        check(q('[inputmode=decimal]').value==='1,234' && draft.at(-1).amount===1234,'numeric normalization and callback');
        await click(button('Save'));
        check(saved.at(-1).amount===1234 && saved.at(-1).mode==='1','typed save');

        const wizard=[{key:'name',required:true,step:1},{key:'qty',required:true,type:'number',step:2}];
        const values=shallowRef({name:'First'}); const final=[];
        view.value=()=>h(CrudWizard,{fields:wizard,values:values.value,'onUpdate:values':v=>values.value=v,onSave:v=>final.push(v)}); await nextTick();
        await click(button('Next'));
        values.value={name:'',qty:2}; await nextTick(); await click(button('Save'));
        check(q('[aria-live]').textContent.includes('Step 1 of 2') && q('.baft-crud-field-error') && !final.length,'wizard revalidates earlier steps on save');
        await input(q('input'),'Ready'); await click(button('Next')); await click(button('Save'));
        check(final.at(-1).name==='Ready' && final.at(-1).qty===2,'wizard saves complete draft');

        let retried=0;
        await mount(AuditLogTable,{hasError:true,onRetry:()=>retried++});
        await click(button('تلاش دوباره'));
        check(retried===1,'audit retry');
        document.querySelector('#result').textContent='PASSED';
      })().catch(e=>{document.querySelector('#result').textContent='FAILED: '+e.message;});
    `}, bundle: true, outfile: join(dir, 'run.js'), define: {'process.env.NODE_ENV': '"production"'}});
    await copyFile('styles/data-grid.css', join(dir, 'grid.css'));
    const path = join(dir, 'test.html');
    await writeFile(path, '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="grid.css"><div id="app"></div><output id="result"></output><script src="run.js"></script>');
    const {stdout} = await promisify(execFile)(browser!, ['--headless', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []), '--disable-gpu',
      '--disable-background-networking', `--user-data-dir=${join(dir, 'profile')}`, '--virtual-time-budget=6000', '--dump-dom', pathToFileURL(path).href], {timeout: 45000});
    assert.equal(stdout.match(/<output id="result">([^<]*)<\/output>/)?.[1], 'PASSED');
  } finally {
    await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
  }
});
