import assert from 'node:assert/strict';
import test from 'node:test';
import {existsSync} from 'node:fs';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {build} from 'esbuild';
import {editorLink} from '../shared/editor/html';

test('link policy does not repair ambiguous or unsupported destinations', () => {
  for (const url of ['//other.test','https:///path','a.html','/a\\b','data:text/plain,t','https://t/%','java\nscript:t','mailto:']) assert.equal(editorLink(url),null,url);
  for (const url of ['/home','#section','https://example.test/q?a=b','mailto:a@b.test','tel:+123']) assert.equal(editorLink(` ${url} `),url);
});

const chrome = [process.env.CHROME_BIN,'C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/chromium','/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p=>p && existsSync(p));
test('React editing and Angular value accessor share safe document and selection behavior', {skip:!chrome && 'Set CHROME_BIN to run'}, async () => {
  const dir = await mkdtemp(join(tmpdir(),'baft-editor-'));
  try {
    const {readConfiguration,performCompilation,formatDiagnostics} = await import('@angular/compiler-cli');
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const diagnostics = performCompilation({rootNames:[resolve('angular/editor/index.ts')],options:{...options,compilationMode:'full',rootDir:resolve('.'),outDir:dir}}).diagnostics;
    assert.equal(formatDiagnostics(diagnostics),'');
    await build({stdin:{resolveDir:process.cwd(),loader:'tsx',contents:`
      import '@angular/compiler'; import {createApplication} from '@angular/platform-browser'; import {createComponent} from '@angular/core';
      import {NG_VALUE_ACCESSOR} from '@angular/forms'; import {BaftTextEditorComponent} from ${JSON.stringify(join(dir,'angular/editor/index.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom'; import {BaftTextEditor} from './react/editor';
      const q=s=>document.querySelector(s), check=(b,m)=>{if(!b)throw Error(m)};
      (async()=>{
        const root=createRoot(q('#app')), changes=[];
        const initial='<p dir="rtl" onclick="no()"><strong>alpha</strong><a href="data:test"> beta</a><img src="x"><svg><text>ignored</text></svg></p>';
        const render=p=>flushSync(()=>root.render(<BaftTextEditor label="Body" defaultValue={initial} onChange={v=>changes.push(v)} {...p}/>));
        render({toolbar:['link','strike','link','clear'],labels:{link:'Insert URL',toolbar:'Format',url:'Destination',characters:'letters'}});
        check([...q('.bf-editor-tools').children].map(b=>b.dataset.action).join()==='link,strike,clear','toolbar order or duplicate');
        check(q('.bf-editor-tools').getAttribute('aria-label')==='Format' && q('[data-action=link]').title==='Insert URL' && q('label span').textContent==='Destination' && q('.bf-editor-footer').textContent.endsWith('letters'),'custom messages');
        render({}); const area=q('[role=textbox]'), tool=k=>q('[data-command='+k+']');
        check(area.innerHTML==='<p dir="rtl"><strong>alpha</strong> beta</p>' && area.getAttribute('aria-label')==='Body','unsafe initial document or label');
        area.focus(); const sel=getSelection(), r=document.createRange();r.selectNodeContents(area.querySelector('strong')); sel.removeAllRanges();sel.addRange(r);
        tool('italic').click(); check(changes.at(-1).includes('<i>'),'format selected text');
        area.dispatchEvent(new KeyboardEvent('keydown',{key:'k',ctrlKey:true,bubbles:true})); const url=q('input[type=url]'), apply=q('.bf-editor-link button');
        url.value='data:test'; apply.click(); check(url.getAttribute('aria-invalid')==='true' && !area.querySelector('a'),'invalid link');
        url.value='/ok';apply.click();check(area.querySelector('a')?.textContent==='alpha','lost link selection');
        sel.selectAllChildren(area);sel.collapseToEnd();const clipboardData=new DataTransfer();clipboardData.setData('text/plain','<img>');clipboardData.setData('text/html','<h1>not inserted</h1>');
        const paste=()=>area.dispatchEvent(new ClipboardEvent('paste',{clipboardData,bubbles:true,cancelable:true}));
        paste();check(changes.at(-1).includes('&lt;img&gt;') && !area.querySelector('img,h1'),'paste not literal');
        document.execCommand('undo');check(!area.textContent.includes('<img>'),'undo paste');
        render({readOnly:true}); const before=changes.length;paste();tool('bold').click();check(!area.isContentEditable && changes.length===before,'readonly');
        render({toolbar:['image'],labels:{imageAlt:'Alt text'}});tool('image').click();
        url.value='blob:no';apply.click();check(url.getAttribute('aria-invalid')==='true','image accepted non-http URL');
        url.value='https://example.invalid/p.png';q('.bf-editor-link input:not([type=url])').value='A < B';apply.click();
        const token=area.querySelector('[data-bf-image]');check(token?.textContent==='A < B' && !token.shadowRoot && changes.at(-1).includes('<img src="https://example.invalid/p.png"'),'image model or default preview');
        render({allowRemoteImages:true});check(token.shadowRoot?.querySelector('img')?.alt==='A < B','opt-in preview');
        render({readOnly:true});check(!token.shadowRoot.querySelector('img') && tool('image').disabled,'revoke preview or readonly');
        render({toolbar:['table'],labels:{addRow:'Another row'}});area.focus();sel.selectAllChildren(area);sel.collapseToEnd();tool('table').click();
        const table=area.querySelector('table'), act=k=>q('.bf-editor-table-tools [data-action='+k+']');
        check(table.rows.length===3 && table.querySelectorAll('th').length===3 && !q('.bf-editor-table-tools').hidden,'insert header table');
        check(act('addRow').textContent==='Another row','table labels');act('addRow').click();act('addColumn').click();
        check(table.rows.length===4 && [...table.rows].every(r=>r.cells.length===4) && table.rows[0].cells[1].tagName==='TH','add row/column');
        act('deleteRow').click();act('deleteColumn').click();check(table.rows.length===3 && table.rows[0].cells.length===3 && changes.at(-1).includes('<table>'),'remove row/column');
        render({readOnly:true});act('deleteTable').click();check(table.isConnected && act('deleteTable').disabled,'readonly table');
        render({});act('deleteTable').click();check(!area.querySelector('table') && !changes.at(-1).includes('<table>'),'delete table');
        render({value:'fixed'});area.focus();document.execCommand('insertText',false,'other');await new Promise(r=>setTimeout(r,10));check(area.innerHTML==='fixed','controlled value');root.unmount();
        const app=await createApplication(), ref=createComponent(BaftTextEditorComponent,{environmentInjector:app.injector,hostElement:q('#app')});
        const c=ref.injector.get(NG_VALUE_ACCESSOR)[0], values=[];let touches=0;
        c.registerOnChange(v=>values.push(v)); c.registerOnTouched(()=>touches++);c.writeValue('<b>before view</b>');app.attachView(ref.hostView);app.tick();
        ref.setInput('toolbar',['italic']);ref.setInput('labels',{italic:'Emphasis'});app.tick();check(q('.bf-editor-tools').children.length===1 && q('[data-action=italic]').title==='Emphasis','Angular toolbar inputs');
        const ng=q('[role=textbox]');check(ng.innerHTML==='<b>before view</b>' && !values.length,'CVA write echoed');
        ng.focus();sel.selectAllChildren(ng);document.execCommand('insertText',false,'typed');check(ng.textContent==='typed' && values.at(-1)===ng.innerHTML,'CVA edit');
        q('button').focus();check(!touches,'internal focus touched');q('#outside').focus();check(touches===1,'CVA touched');
        c.setDisabledState(true); check(!ng.isContentEditable && q('button').disabled,'CVA disabled');c.writeValue(null);check(!ng.innerHTML && values.length===1,'CVA reset');
        c.writeValue('<img src="https://example.invalid/p.png" srcset="/other 2x" onload="no()" alt="ng"><img src="data:test">');
        const image=ng.querySelector('[data-bf-image]');check(ng.children.length===1 && !image.shadowRoot,'CVA import or default preview');
        ref.setInput('allowRemoteImages',true);app.tick();const preview=image.shadowRoot.querySelector('img');check(preview.alt==='ng' && !preview.hasAttribute('srcset') && !preview.hasAttribute('onload'),'CVA preview attributes');
        c.writeValue('<table style="background:red"><tbody><tr><td colspan="9" onclick="no()">cell</td></tr></tbody></table>');
        check(ng.innerHTML==='<table><tbody><tr><td>cell</td></tr></tbody></table>','table attribute filtering');
        c.setDisabledState(false);ref.setInput('toolbar',['table']);app.tick();ng.focus();sel.selectAllChildren(ng.querySelector('td'));sel.collapseToStart();document.dispatchEvent(new Event('selectionchange'));
        q('[data-action=deleteColumn]').click();check(!ng.querySelector('table') && !values.at(-1).includes('table'),'last column should remove table via CVA');
        app.destroy();q('#result').textContent='PASSED';
      })().catch(e=>q('#result').textContent='FAILED: '+e.message);
    `},nodePaths:[resolve('node_modules')],bundle:true,outfile:join(dir,'run.js')});
    const page=join(dir,'index.html'); await writeFile(page,'<!doctype html><meta charset="utf-8"><main id="app"></main><button id="outside">outside</button><output id="result"></output><script src="run.js"></script>');
    const {stdout}=await promisify(execFile)(chrome!,['--headless',...(process.getuid?.()===0?['--no-sandbox']:[]),'--disable-gpu','--disable-background-networking',`--user-data-dir=${join(dir,'profile')}`,'--virtual-time-budget=6000','--dump-dom',pathToFileURL(page).href],{timeout:45000});
    assert.equal(stdout.match(/<output id="result">(.*?)<\/output>/)?.[1],'PASSED');
  } finally { await rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:100}); }
});
