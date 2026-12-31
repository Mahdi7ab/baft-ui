import assert from 'node:assert/strict';
import test from 'node:test';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {createSSRApp, h} from 'vue';
import {compileScript, parse} from 'vue/compiler-sfc';
import {renderToString} from 'vue/server-renderer';
import {componentsInCategory, type CatalogComponent} from '../examples/component-catalog';
import * as nav from '../vue/navigation';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const render = (view: () => ReturnType<typeof h>) => renderToString(createSSRApp({render: view}));

test('Vue navigation exports every catalog component and renders without a browser or framework adapter', async () => {
  const examples = {
    BaftPagination: () => h(nav.BaftPagination, {page: 2, totalPages: 5}),
    BaftTabs: () => h(nav.BaftTabs, {tabs: [{label: 'Active', content: 'Tab body'}, {label: 'Other', disabled: true}]}),
    BaftStepbar: () => h(nav.BaftStepbar, {steps: [{label: 'First'}, {label: 'Second'}], selectedIndex: 0}),
    BaftBreadcrumb: () => h(nav.BaftBreadcrumb, {items: [{label: 'Root', link: '/root'}, {label: 'Page'}]}),
    BaftPageOutline: () => h(nav.BaftPageOutline, {label: 'On this page', items: [{id: 'root', label: 'Root'}]}),
    BaftMenu: () => h(nav.BaftMenu, {label: 'Docs', mode: 'icons', links: [{label: 'Root', href: '/root'}, {label: 'Page', href: '/root/page'}],
      sectionHref: '/root', currentHref: '/root/page'}),
    BaftActionMenu: () => h(nav.BaftActionMenu, {label: 'Actions', actions: [{id: 'view', label: 'View'}]}),
    BaftCommandPalette: () => h(nav.BaftCommandPalette, {label: 'Commands', commands: [{id: 'view', label: 'View'}], open: false}),
    BaftTreeView: () => h(nav.BaftTreeView, {label: 'Files', nodes: [{id: 'root', label: 'Root', children: [{id: 'file', label: 'File'}]}],
      expandedIds: ['root'], selectedId: 'file'}),
    BaftTreeSelect: () => h(nav.BaftTreeSelect as any, {label: 'Files', nodes: [{id: 'file', label: 'File'}], selectedId: 'file'}),
    CartMenu: () => h(nav.CartMenu, {emptyLabel: 'Cart is empty'}),
    QuickAccessMenu: () => h(nav.QuickAccessMenu, {items: [{id: 'one', label: 'Orders', href: '/orders'}]}),
    NotificationMenu: () => h(nav.NotificationMenu, {unreadCount: 150, loading: true, loadingLabel: 'Loading notices'}),
    GlobalSearch: () => h(nav.GlobalSearch, {query: 'cart', label: 'Find', emptyLabel: 'No matches'}),
    SmartGuideAssistant: () => h(nav.SmartGuideAssistant, {title: 'Guide', open: true, command: 'help', message: 'Try this'}),
    WorkspaceMenu: () => h(nav.WorkspaceMenu, {allowed: false}, {default: () => h('a', {href: '/private'}, 'Do not render')}),
    BaftThemeToggle: () => h(nav.BaftThemeToggle, {modelValue: 'system', iconsOnly: true}),
    BaftAppShell: () => h(nav.BaftAppShell, {theme: 'dark', loading: true, currentRoute: '/active',
      groups: [{label: 'Initially closed', defaultOpen: false, links: [{label: 'Active page', href: '/active'}]}]}, {default: () => 'Shell body'}),
    PlatformAdminPageShell: () => h(nav.PlatformAdminPageShell, {title: 'Admin'}, {actions: () => h('button', 'Create'), default: () => 'Admin body'}),
  } satisfies Record<Extract<CatalogComponent, {category: 'navigation'}>['reactExport'], () => ReturnType<typeof h>>;
  assert.deepEqual(componentsInCategory('navigation').map(entry => entry.reactExport).sort(), Object.keys(examples).sort());
  const markup = Object.fromEntries(await Promise.all(Object.entries(examples).map(async ([name, view]) => [name, (await render(view)).replaceAll('<!---->', '')])));
  assert.match(markup.BaftTabs, /role="tab"[^>]*aria-selected="true"[^>]*tabindex="0"/);
  assert.match(markup.BaftTabs, /role="tabpanel"[^>]*hidden/);
  assert.match(markup.BaftStepbar, /aria-current="step".*<button type="button" disabled>/);
  assert.match(markup.BaftBreadcrumb, /href="\/root"[^>]*>Root<.*aria-current="page">Page/);
  assert.match(markup.BaftMenu, /data-menu-section="true"[^>]*title="Root".*aria-current="page"/);
  assert.match(markup.BaftMenu, /data-fallback="true"/);
  assert.match(markup.BaftTreeView, /role="tree".*aria-expanded="true".*role="group".*aria-selected="true"/);
  assert.match(markup.BaftTreeSelect, /<details[^>]*><summary>.*Files.*File.*type="search".*role="tree"/);
  assert.doesNotMatch(markup.BaftMenu, /role="menu/);
  assert.match(markup.BaftActionMenu, /aria-haspopup="menu"[^>]*aria-expanded="false".*role="menu".*role="menuitem".*View/);
  assert.match(markup.BaftCommandPalette, /<dialog[^>]*aria-label="Commands".*type="search".*data-command-id="view"/);
  assert.match(markup.CartMenu, /<details[^>]*><summary>.*Cart is empty/);
  assert.match(markup.QuickAccessMenu, /<a href="\/orders">Orders/);
  assert.match(markup.NotificationMenu, /۹۹\+.*role="status">Loading notices/);
  assert.match(markup.GlobalSearch, /role="search".*type="search".*role="status">No matches/);
  assert.match(markup.SmartGuideAssistant, /aria-expanded="true".*role="status">Try this.*<form/);
  assert.doesNotMatch(markup.WorkspaceMenu, /\/private/);
  assert.match(markup.BaftThemeToggle, /role="radiogroup"[^>]*aria-label="حالت نمایش".*value="system" checked/);
  assert.match(markup.BaftAppShell, /data-theme="dark".*<progress.*<details[^>]* open.*aria-current="page".*<main[^>]*aria-busy="true">Shell body/);
  assert.match(markup.PlatformAdminPageShell, /<h1>Admin<\/h1>.*<button>Create<\/button>.*Admin body/);
});

test('Vue navigation: native disclosures, events, RTL tabs, and responsive shell focus in Chromium', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-vue-navigation-'));
  try {
    const bundled = await build({metafile: true, stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
      import {createApp, h, nextTick, reactive} from 'vue';
      import * as nav from './vue/navigation';
      import {demos} from './examples/vue-demos/navigation';
      import {componentsInCategory} from './examples/component-catalog';
      import './styles/shell.css'; import './styles/presentation.css'; import './styles/navigation.css'; import './styles/pattern-admin.css';
      window.navigationDemoCode = Object.fromEntries(Object.entries(demos).map(([id, demo]) => [id, demo.code]));
      const check = (ok, label) => { if (!ok) throw Error(label); };
      const key = (el, value) => el.dispatchEvent(new KeyboardEvent('keydown', {key: value, bubbles: true, cancelable: true}));
      const click = async el => { el.click(); await nextTick(); };
      const visible = el => !!el.getClientRects().length;
      function mount(component, initial, slots) {
        const host = document.createElement('div'); document.querySelector('#app').append(host);
        const props = reactive(initial); const app = createApp({render: () => h(component, {...props}, slots)}); app.mount(host);
        return {host, props, q: selector => host.querySelector(selector), all: selector => [...host.querySelectorAll(selector)]};
      }
      async function shell() {
        const state = mount(nav.BaftAppShell, {
          groups: [{label:'Pages', links:[{href:'#home', label:'Home'}, {href:'#next', label:'Next'}]},
            {label:'More', defaultOpen:false, links:[{href:'#more', label:'Archive'}]}],
          currentRoute:'#home', loading:true, collapsibleNavigation:true, 'onUpdate:theme': value => state.props.theme = value,
        }, {brand:()=>h('strong','Brand'), toolbar:()=>h('span','Tools'), accountActions:()=>h('span','Account'),
          notifications:()=>h('span','Inbox'), default:()=>h('p','Body'), splash:()=>h('span','Starting')});
        const {q, props} = state; await nextTick();
        const sidebar=q('nav'), trigger=q('.bf-shell-toggle'), desktop=q('.bf-shell-mode-desktop'), main=q('main');
        const link=sidebar.querySelector('a');
        check(q('header').textContent.includes('BrandToolsInboxAccount') && main.textContent==='Body','shell slots');
        const hash=location.hash; await click(q('.bf-shell-skip'));
        check(document.activeElement===main && location.hash===hash,'skip focuses main without URL change');
        check(q('progress') && main.getAttribute('aria-busy')==='true','loading semantics');
        const theme=q('.bf-shell-theme'), glyph=theme.querySelector('svg');
        const selected=()=>theme.querySelector('input:checked').value;
        check(theme.getAttribute('aria-label')==='حالت نمایش' && selected()==='light' &&
          glyph.getAttribute('aria-hidden')==='true' && glyph.getAttribute('focusable')==='false','decorative light icon');
        await click(theme.querySelector('input[value=dark]'));
        check(props.theme==='dark' && q('.bf-shell').dataset.theme==='dark' && selected()==='dark','explicit dark preference');
        await click(theme.querySelector('input[value=system]'));
        check(props.theme==='system' && selected()==='system' && q('.bf-shell').dataset.theme===(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),'system preference resolves separately');
        if (innerWidth > 768) {
          check(visible(desktop) && !visible(trigger) && visible(sidebar) && sidebar.dataset.mode==='open','desktop open');
          const width=main.getBoundingClientRect().width;
          desktop.focus(); await click(desktop);
          check(sidebar.dataset.mode==='icons' && link.title==='Home' && visible(link.querySelector('[data-fallback]')) && main.getBoundingClientRect().width>width,'desktop icon rail');
          await click(desktop);
          check(sidebar.hidden && !visible(sidebar) && !visible(q('aside')) && document.activeElement===desktop && desktop.getAttribute('aria-expanded')==='false','desktop closed and focus');
          await click(desktop); check(visible(sidebar) && sidebar.dataset.mode==='open','desktop reopened');
        } else {
          check(visible(trigger) && !visible(desktop) && !visible(sidebar) && trigger.getAttribute('aria-controls')===sidebar.id,'mobile initially closed');
          await click(trigger); check(visible(sidebar) && link.getAttribute('aria-current')==='page','mobile initially active route');
          const compact=q('.bf-shell-mode-mobile'); compact.focus(); await click(compact);
          check(sidebar.dataset.mode==='icons' && document.activeElement===compact && compact.getAttribute('aria-pressed')==='true','mobile icon mode');
          await click(compact); check(sidebar.dataset.mode==='open','mobile text mode');
          const more=q('details:nth-of-type(2)'); check(!more.open,'group starts closed'); await click(more.firstElementChild);
          check(more.open,'summary toggles without JS interception');
          link.focus(); key(link,'Escape'); await nextTick(); check(!visible(sidebar) && document.activeElement===trigger,'Escape returns to trigger');
          await click(trigger);
          // Preserve native modified and cancelled link behavior without opening a tab in the fixture.
          link.addEventListener('click', e=>e.preventDefault(), {once:true});
          link.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,ctrlKey:true})); await nextTick();
          check(visible(sidebar),'modified click does not close');
          await click(link); check(!visible(sidebar) && document.activeElement===main,'plain link closes and focuses main');
          await click(trigger); const primary=q('details'); await click(primary.firstElementChild);
          check(!primary.open,'active group can be collapsed');
          props.theme='light'; await nextTick(); check(!primary.open,'user collapse survives unrelated Vue updates');
          props.currentRoute='#next'; await nextTick();
          check(primary.open && !visible(sidebar) && trigger.getAttribute('aria-expanded')==='false','changed route reveals destination and closes mobile nav');
        }
        props.showSplash=true; props.loading=false; await nextTick();
        check(q('[role=status]').textContent==='Starting' && !visible(main),'splash hides layout');
        props.showSplash=false; await nextTick(); check(visible(main) && !q('progress'),'ready layout');
      }
      async function components() {
        const changes=[];
        const tabs=mount(nav.BaftTabs,{tabs:[{label:'One',content:'First'},{label:'Two',disabled:true},{label:'Three',content:'Last'}],
          'onUpdate:selectedIndex':v=>changes.push(v)});
        const tab=tabs.all('[role=tab]'); tab[0].focus();
        const active = index => {
          const panel=document.getElementById(tab[index].getAttribute('aria-controls'));
          check(document.activeElement===tab[index] && tab[index].tabIndex===0 && tab[index].getAttribute('aria-selected')==='true'
            && !panel.hidden && panel.getAttribute('aria-labelledby')===tab[index].id && tabs.all('[role=tabpanel]:not([hidden])').length===1,'tab focus and selection');
        };
        key(tab[0],'ArrowRight'); await nextTick(); active(2);
        key(tab[2],'ArrowRight'); await nextTick(); active(0);
        key(tab[0],'End'); await nextTick(); active(2);
        key(tab[2],'Home'); await nextTick(); active(0);
        tabs.host.dir='rtl'; key(tab[0],'ArrowLeft'); await nextTick(); active(2);
        await click(tab[1]); check(changes.join()==='2,0,2,0,2','tab disabled skipping and event payloads');
        tabs.props.selectedIndex=0; await nextTick(); check(tab[0].tabIndex===0,'controlled tab selection');
        tabs.props.disabled=true; await nextTick(); check(tab.every(el=>el.tabIndex===-1 && el.disabled),'globally disabled tabs');
        const step=mount(nav.BaftStepbar,{steps:[{label:'Plan',completed:true},{label:'Review'},{label:'Done'}],selectedIndex:0,
          'onUpdate:selectedIndex':i=>step.props.selectedIndex=i});
        const steps=step.all('button'); check(steps[2].disabled,'step gating'); await click(steps[1]);
        check(steps[1].getAttribute('aria-current')==='step','step change');
        const crumb=mount(nav.BaftBreadcrumb,{items:[{label:'Root',link:'#root'},{label:'Disabled',link:'#disabled',disabled:true},{label:'Here',link:'#here'}],
          onItemClick:(item,event)=>{event.preventDefault(); changes.push(item.label);}});
        check(crumb.all('a').length===1 && crumb.q('[aria-current]').tagName==='SPAN','breadcrumb defaults');
        crumb.props.clickableLastItem=true; await nextTick(); await click(crumb.q('a[aria-current]'));
        check(changes.at(-1)==='Here' && location.hash!=='#here','breadcrumb click is cancelable');
        const cart=mount(nav.CartMenu,{items:[{id:'box',name:'Box',quantity:2,price:'5'}],total:'10', checkoutLabel:'Checkout',
          onRemove:id=>{changes.push(id); cart.props.items=[];},onCheckout:()=>changes.push('checkout')});
        await click(cart.q('summary')); check(cart.q('details').open && cart.q('summary').textContent.endsWith('(2)'),'cart quantity and native disclosure');
        await click(cart.q('footer button')); check(changes.at(-1)==='checkout','cart checkout');
        const remove=cart.q('button[aria-label]'); remove.focus(); await click(remove);
        check(changes.at(-1)==='box' && document.activeElement===cart.q('summary') && !cart.q('footer'),'cart remove payload and focus');
        const shortcut=mount(nav.QuickAccessMenu,{items:[{id:'link',label:'Orders',href:'#orders'},{id:'action',label:'Pin'},
          {id:'disabled',label:'Disabled',href:'#disabled',disabled:true}],onAction:item=>changes.push(item.id)});
        await click(shortcut.q('summary')); const buttons=shortcut.all('button'); await click(buttons[0]);
        check(shortcut.all('a').length===1 && buttons[1].disabled && changes.at(-1)==='action','shortcuts native links/actions');
        buttons[0].focus(); key(buttons[0],'Escape'); check(!shortcut.q('details').open && document.activeElement===shortcut.q('summary'),'disclosure Escape');
        const notice=mount(nav.NotificationMenu,{items:[{id:'n',title:'Update',message:'Test',isRead:false}],
          onSelectItem:item=>changes.push(item.id),onMarkAllRead:()=>notice.props.items=notice.props.items.map(item=>({...item,isRead:true}))});
        await click(notice.q('summary')); await click(notice.q('.ui-nav-notice')); check(changes.at(-1)==='n','notification selection');
        await click(notice.q('button')); check(!notice.q('summary strong') && document.activeElement===notice.q('summary'),'mark all read restores focus');
        const search=mount(nav.GlobalSearch,{groups:[{id:'products',label:'Products',results:[{id:'box',label:'Box'}]}],
          query:'', 'onUpdate:query':v=>search.props.query=v, onSelectResult:({groupId,result})=>changes.push(groupId+':'+result.id)});
        const input=search.q('input'); input.focus(); input.value='bo'; input.dispatchEvent(new Event('input',{bubbles:true})); await nextTick();
        check(search.props.query==='bo','search input updates model'); key(input,'ArrowDown'); await nextTick();
        check(document.activeElement.textContent==='Box','search ArrowDown focuses result');
        await click(document.activeElement); check(changes.at(-1)==='products:box','grouped search payload');
        key(document.activeElement,'Escape'); await nextTick();
        check(document.activeElement===input && document.getElementById(input.getAttribute('aria-controls')).hidden,'search Escape closes results and focuses input');
        const guide=mount(nav.SmartGuideAssistant,{title:'Guide',welcome:'Welcome',voiceEnabled:true, commandLabel:'Command',
          actions:[{id:'intro',label:'Start'}], onAction:action=>changes.push(action.id), onVoiceToggle:()=>guide.props.listening=true,
          onSendCommand:value=>changes.push(value), onNextStep:()=>guide.props.step={...guide.props.step,position:2}, onEndTour:()=>guide.props.step=undefined});
        const guideTrigger=guide.q('button'); await click(guide.q('aside button')); check(!guide.q('aside') && document.activeElement===guideTrigger,'guide dismiss welcome');
        await click(guideTrigger); await click(guide.q('.ui-nav-panel > button')); check(changes.at(-1)==='intro','guide action');
        const voice=guide.q('[aria-pressed]'); await click(voice); check(voice.getAttribute('aria-pressed')==='true','voice event');
        const command=guide.q('input'); command.value='  find stock  '; command.dispatchEvent(new Event('input',{bubbles:true})); await nextTick();
        guide.q('form').requestSubmit(); check(changes.at(-1)==='find stock','guide submit trims command');
        guide.props.step={position:1,total:2,title:'Step',description:'Read this'}; await nextTick();
        await click(guide.q('[aria-live] button')); check(guide.q('[aria-live] small').textContent==='2 / 2','guide advances');
        await click(guide.q('[aria-live] button')); check(!guide.q('[aria-live]'),'guide finishes');
        command.focus(); key(command,'Escape'); await nextTick(); check(guide.q('section').hidden && document.activeElement===guideTrigger,'guide Escape');
        const workspace=mount(nav.WorkspaceMenu,{allowed:false},{default:()=>h('a',{href:'#private'},'Private')});
        check(!workspace.q('a'),'denied workspace absent'); workspace.props.allowed=true; await nextTick(); check(workspace.q('a'),'allowed workspace mounted');
        const admin=mount(nav.PlatformAdminPageShell,{title:'Admin'}, {actions:()=>h('button',{type:'button'},'Create'),default:()=>h('p','Content')});
        check(admin.q('h1').textContent==='Admin' && admin.q('header button').textContent==='Create','admin heading and actions');
        admin.props.showHeader=false; await nextTick(); check(!admin.q('header') && admin.q('p').textContent==='Content','admin optional header');
      }
      async function liveDemos() {
        const entries = componentsInCategory('navigation');
        check(Object.keys(demos).length===entries.length,'demo category count');
        const mounted = new Map();
        for (const {id, reactExport} of entries) {
          check(demos[id]?.code.includes(reactExport) && demos[id].code.includes('<template>'),'SFC snippet for '+id);
          const demo = mount(demos[id].component, {});
          check(demo.q('[dir=rtl]') && (demo.host.textContent.trim() || demo.q('input[aria-label]')),'mounted demo '+id);
          demo.host.dataset.demo = id;
          mounted.set(id,demo);
        }
        const firstToggle = mount(nav.BaftThemeToggle, {defaultValue: 'dark'});
        const secondToggle = mount(nav.BaftThemeToggle, {defaultValue: 'system', disabled: true});
        check(firstToggle.q('input').name!==secondToggle.q('input').name, 'theme instances have distinct native radio groups');
        await click(firstToggle.q('input[value=light]'));
        await click(secondToggle.q('input[value=dark]'));
        check(firstToggle.q('input:checked').value==='light' && secondToggle.q('input:checked').value==='system' &&
          secondToggle.all('input:disabled').length===3, 'native radio selection stays within its own group and respects disabled');
        const nested = mount(nav.BaftMenu,{label:'Nested',currentHref:'#first',groups:[
          {label:'Category', badge:'۲', defaultOpen:false, links:[], groups:[
            {label:'Topic', defaultOpen:false, links:[{label:'First',href:'#first'},{label:'Second',href:'#second'}]},
          ]},
        ]});
        const branch = nested.q('details'), topic = branch.querySelector('details');
        check(branch.open && topic.open && branch.querySelector('.bf-menu-badge').textContent==='۲','Vue initially opens current ancestors');
        await click(topic.firstElementChild); await click(branch.firstElementChild);
        nested.props.mode='icons'; await nextTick();
        check(!branch.open && !topic.open,'Vue preserves nested manual toggles in compact mode');
        nested.props.currentHref='#second'; await nextTick();
        check(branch.open && topic.open && topic.querySelector('[aria-current="page"]').hash==='#second','Vue reopens nested destination');
        const menu = mounted.get('menu');
        const mode = menu.q('select'); mode.value='icons'; mode.dispatchEvent(new Event('change',{bubbles:true})); await nextTick();
        check(menu.q('nav').dataset.mode==='icons','live menu mode selector');
        const model = mounted.get('global-search'), input = model.q('input'); input.focus(); input.value='جعبه';
        input.dispatchEvent(new Event('input',{bubbles:true})); await nextTick();
        await click(model.q('.ui-nav-panel button')); check(model.q('[role=status]').textContent.includes('جعبه'),'live demo searches and selects');
        const assistant = mounted.get('smart-guide-assistant'); await click(assistant.q('button[aria-expanded]'));
        const action = assistant.q('.ui-nav-panel > button'); action.focus(); await click(action);
        const next = assistant.q('[aria-live] button');
        check(next===document.activeElement,'tour action transfers focus to step controls');
        await click(next); check(assistant.q('[aria-live] small').textContent==='2 / 2'
          && assistant.q('[aria-live] button')===document.activeElement,'last tour step restores focus');
      }
      (async()=>{await shell(); if (innerWidth > 768) {await components(); await liveDemos();} document.querySelector('output').textContent='PASS';})()
        .catch(error=>{document.querySelector('output').textContent=error.message;});
    `}, bundle: true, loader: {'.woff2': 'file'}, outfile: join(dir, 'app.js'), define: {'process.env.NODE_ENV': '"development"'}});
    assert.ok(Object.keys(bundled.metafile.inputs).every(path => !/(?:^|\/)(?:react|react-dom|angular|@angular)\//.test(path)), 'bundle contains no React or Angular runtime');
    const fixture = join(dir, 'index.html');
    await writeFile(fixture, '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="app.css"><div id="app"></div><output></output><script src="app.js"></script>');
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Page.enable');
      for (const width of [520, 1200]) {
        await send('Emulation.setDeviceMetricsOverride', {width, height: 800, deviceScaleFactor: 1, mobile: false});
        await send('Page.navigate', {url: `${pathToFileURL(fixture).href}?width=${width}`});
        const outcome = await waitFor(`navigation fixture at ${width}px`, () => evaluate(`
          location.search === '?width=${width}' ? document.querySelector('output')?.textContent || undefined : undefined`));
        assert.equal(outcome, 'PASS', `Viewport ${width}px`);
      }
      const snippets: Record<string, string> = await evaluate('window.navigationDemoCode');
      for (const {id, reactExport} of componentsInCategory('navigation')) {
        const filename = `${id}.vue`;
        const {descriptor, errors} = parse(snippets[id], {filename});
        assert.deepEqual(errors, [], filename);
        assert.ok(descriptor.template);
        const script = compileScript(descriptor, {id, inlineTemplate: true});
        assert.ok(script.bindings?.[reactExport], `${filename} imports its adapter`);
      }
      const quick = '[data-demo="quick-access-menu"]';
      await evaluate(`document.querySelector('${quick} summary').focus()`);
      await pressReferenceKey(send, 'Enter');
      assert.equal(await evaluate(`document.querySelector('${quick} details').open`), true, 'native Enter opens details');
      await pressReferenceKey(send, 'Tab');
      assert.equal(await evaluate(`document.activeElement.matches('${quick} button:not(:disabled)')`), true, 'Tab reaches the first enabled action');
      await pressReferenceKey(send, 'Escape');
      assert.equal(await evaluate(`document.activeElement.matches('${quick} summary') && !document.querySelector('${quick} details').open`), true);
      await pressReferenceKey(send, ' ');
      assert.equal(await evaluate(`document.querySelector('${quick} details').open`), true, 'native Space opens details');
    });
  } finally {
    // The test only cleans up the unique absolute directory created by mkdtemp.
    await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
  }
});
