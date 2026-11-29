// Run against the local reference app: node scripts/gallery-image.mjs http://127.0.0.1:4521
import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {once} from 'node:events';
const chrome=[process.env.CHROME_BIN,'C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p=>p && existsSync(p));
if(!chrome) throw Error('Set CHROME_BIN to a Chromium executable');
const target=new URL(process.argv[2]??'http://localhost:5173'); target.searchParams.set('poster','1');target.hash='/gallery';
const profile=await mkdtemp(join(tmpdir(),'baft-gallery-'));
const proc=spawn(chrome,['--headless','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+profile,target.href],{stdio:'ignore',windowsHide:true});
const exited=once(proc,'exit'); let socket;
async function wait(read){for(let n=0;n<150;n++){const value=await read();if(value)return value;await delay(100)}throw Error('Gallery not ready')}
try {
  const port=await wait(()=>readFile(join(profile,'DevToolsActivePort'),'utf8').then(s=>s.split(/\r?\n/)[0]).catch(()=>null));
  const page=await wait(async()=> (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t=>t.url===target.href));
  socket=new WebSocket(page.webSocketDebuggerUrl);await once(socket,'open');
  let id=0;const replies=new Map();socket.onmessage=e=>{const r=JSON.parse(e.data);replies.get(r.id)?.(r);replies.delete(r.id)};
  async function send(method,params){const i=++id;const reply=new Promise(resolve=>replies.set(i,resolve));socket.send(JSON.stringify({id:i,method,params}));const r=await reply;if(r.error)throw Error(r.error.message);return r.result}
  async function evaluate(expression){const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value}
  await send('Emulation.setDeviceMetricsOverride',{width:2200,height:900,deviceScaleFactor:1,mobile:false});
  await wait(()=>evaluate(`document.querySelector('.catalog .bf-editor-content') && [...document.querySelectorAll('.catalog iframe')].every(f=>f.contentDocument?.querySelector('dialog[open]')) ? true : false`));
  await evaluate(`Promise.all([document,...[...document.querySelectorAll('.catalog iframe')].map(f=>f.contentDocument)].map(d=>d.fonts.ready)).then(()=>true)`);
  const clip=await evaluate(`(()=>{const r=document.querySelector('.catalog').getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scale:1}})()`);
  const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});
  await writeFile(new URL('../docs/components.png',import.meta.url),Buffer.from(shot.data,'base64'));
  console.log(await evaluate(`document.querySelector('.catalog header p').textContent`),clip);
} finally {socket?.close();proc.kill();await exited;await rm(profile,{recursive:true,force:true,maxRetries:6,retryDelay:150})}
