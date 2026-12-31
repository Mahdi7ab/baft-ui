import{b as ee,d as te}from"./widgets-CrPCorvv.js";import{c as ae,p as le,n as ne}from"./outline-band-D3PGB1uL.js";import{e as oe}from"./controls-extra-Dwdf3eiM.js";import{a as ie}from"./action-inline-DG5BUMuO.js";import{t as se}from"./filter-tree-Cu4HrP2W.js";import{u as V,w as H}from"./typed-slots-oC2SFvth.js";import{o as ue,f as re}from"./tabs-DYBoRfFy.js";import{d as I,h as t,r as u,w as E,m as ce,e as T,o as F,a as U,f as _,v as Q,n as P,g as j}from"./runtime-dom.esm-bundler-BamTb3pq.js";import{v as q,aW as de,aX as z,aY as me,aZ as fe,a_ as be,a$ as ve,b0 as pe,b1 as ge,b2 as he,b3 as ye,b4 as ke,b5 as G}from"./index-DVBAIjbM.js";import{o as Se,d as Le,n as we,t as Ce,c as Me}from"./position-Dol2gQaN.js";import"./page-outline-CPPjDEIA.js";import"./control-locale-D8vC6jRV.js";import"./clipboard-BakZGZ_t.js";import"./tree-view-CQLz1hNI.js";import"./tree-view-CgP7uUAO.js";import"./forms-Cef0eGsY.js";import"./messages-CLo2Nvjs.js";import"./numeric-format-CBE_Wl02.js";import"./format-Duav9m_K.js";import"./toolbar-DfyMbQAm.js";import"./report-locales-CEI7TTaw.js";import"./progress-ring-Ba13ejUI.js";import"./anchored-panel-D2T039uY.js";import"./action-menu-BMFR6-6Q.js";import"./filter-builder-BCUqAo1H.js";const $e=I({name:"BaftTabs",inheritAttrs:!1,props:{idPrefix:String,tabs:{type:Array,required:!0},label:{type:String,default:"زبانه‌ها"},disabled:Boolean,selectedIndex:Number,defaultSelectedIndex:{type:Number,default:0},onSelectedIndexChange:Function},emits:{"update:selectedIndex":e=>!0},setup(e,{attrs:a,emit:c}){const{id:s,anchor:n}=V(),m=u(),y=u(e.defaultSelectedIndex),L=T(()=>e.tabs.flatMap((i,v)=>i.disabled?[]:[v])),w=T(()=>{const i=e.selectedIndex??y.value;return L.value.includes(i)?i:L.value[0]});E([w,m],(i,v,b)=>{const S=w.value,r=m.value,p=S===void 0?void 0:r?.children.item(S);r&&p&&b(ue(r,p))},{flush:"post"});function x(i){e.disabled||w.value===i||!L.value.includes(i)||(e.selectedIndex===void 0&&(y.value=i),c("update:selectedIndex",i),e.onSelectedIndexChange?.(i))}function h(i,v){if(i.altKey||i.ctrlKey||i.metaKey||i.shiftKey)return;const b=L.value;if(e.disabled||!b.includes(v))return;let S;if(i.key==="Home")S=b[0];else if(i.key==="End")S=b[b.length-1];else if(i.key==="ArrowLeft"||i.key==="ArrowRight"){const f=i.currentTarget,$=f.ownerDocument.defaultView?.getComputedStyle(f).direction==="rtl",k=i.key==="ArrowRight"!==$?1:-1;S=b[(b.indexOf(v)+k+b.length)%b.length]}else return;i.preventDefault();const r=m.value,p=r?.children.item(S);r&&p&&re(r,p),x(S)}return()=>{const i=e.idPrefix??s;return[t("div",ce(a,{...n,ref:m,class:"bf-tabs",role:"tablist","aria-label":e.label}),e.tabs.map((v,b)=>t("button",{key:b,type:"button",role:"tab",id:`${i}-tab-${b}`,"aria-controls":`${i}-panel-${b}`,"aria-selected":w.value===b,tabindex:!e.disabled&&w.value===b?0:-1,disabled:e.disabled||v.disabled,onClick:()=>x(b),onKeydown:S=>h(S,b)},v.label))),...e.tabs.map((v,b)=>t("div",{key:b,class:"bf-tabpanel",role:"tabpanel",id:`${i}-panel-${b}`,"aria-labelledby":`${i}-tab-${b}`,hidden:w.value!==b,tabindex:0},[v.content]))]}}}),Be=I({name:"BaftStepbar",props:{steps:{type:Array,required:!0},selectedIndex:{type:Number,required:!0},linear:{type:Boolean,default:!0},label:{type:String,default:"مراحل"},onSelectedIndexChange:Function},emits:{"update:selectedIndex":e=>!0},setup(e,{emit:a}){return()=>{const c=e.steps.findIndex(s=>!s.completed&&!s.disabled);return t("nav",{"aria-label":e.label},[t("ol",{class:"bf-stepbar"},e.steps.map((s,n)=>{const m=n===e.selectedIndex,y=s.disabled||e.linear&&n>e.selectedIndex&&c>=0&&n>c;return t("li",{key:n},[t("button",{type:"button","aria-current":m?"step":void 0,disabled:y,onClick:()=>{y||m||(a("update:selectedIndex",n),e.onSelectedIndexChange?.(n))}},[t("span",{"aria-hidden":"true"},`${n+1}. `),s.label])])}))])}}}),xe=I({name:"BaftBreadcrumb",props:{items:{type:Array,required:!0},label:{type:String,default:"مسیر صفحه"},separator:{type:String,default:"/"},clickableLastItem:Boolean,onItemClick:Function},setup(e){return()=>t("nav",{"aria-label":e.label},[t("ol",{class:"bf-breadcrumb"},e.items.map((a,c)=>{const s=c===e.items.length-1,n={"aria-current":s?"page":void 0};return t("li",{key:c},[c>0?t("span",{"aria-hidden":"true"},e.separator):null,a.link&&!a.disabled&&(!s||e.clickableLastItem)?t("a",{...n,href:a.link,onClick:m=>e.onItemClick?.(a,m)},a.label):t("span",n,a.label)])}))])}});function R(e,a=!1){return t("svg",{class:"bf-menu-icon",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false","data-fallback":a?"true":void 0},[t("path",{d:e})])}const Ae=I({name:"BaftMenuGroup",props:{group:{type:Object,required:!0},activeHref:String,icons:Boolean},setup(e,{slots:a}){const c=u(),s=e.group.defaultOpen!==!1||e.activeHref!==void 0;return E(()=>e.activeHref,n=>{n!==void 0&&c.value&&(c.value.open=!0)},{flush:"post"}),()=>t("details",{ref:c,class:"bf-menu-group",open:s},[t("summary",{class:"bf-menu-summary",title:e.icons?e.group.label:void 0},[t("span",{class:"bf-menu-label"},e.group.label),R(e.group.icon||q.folder,!e.group.icon),e.group.badge?t("span",{class:"bf-menu-badge"},e.group.badge):null]),a.default?.()])}}),Y=I({name:"BaftMenu",props:{label:{type:String,required:!0},links:{type:Array,default:()=>[]},groups:{type:Array,default:()=>[]},orientation:{type:String,default:"vertical"},mode:{type:String,default:"open"},currentHref:String,sectionHref:String,hidden:Boolean,onLinkClick:Function},setup(e){const a=s=>t("ul",{class:"bf-menu-list"},s.map(n=>{const m=n.href===e.currentHref;return t("li",{key:n.href},[t("a",{class:"bf-menu-link",href:n.href,"aria-current":m?"page":void 0,"data-menu-section":!m&&n.href===e.sectionHref?"true":void 0,title:e.mode==="icons"?n.label:void 0,onClick:y=>e.onLinkClick?.(n,y)},[t("span",{class:"bf-menu-label"},n.label),R(n.icon||q.link,!n.icon),n.badge?t("span",{class:"bf-menu-badge"},n.badge):null])])})),c=s=>s.map(n=>t(Ae,{key:n.label,group:n,icons:e.mode==="icons",activeHref:de(n,e.currentHref)?e.currentHref:void 0},{default:()=>[n.links.length?a(n.links):null,n.groups?.length?t("div",{class:"bf-menu-subgroups"},c(n.groups)):null]}));return()=>t("nav",{class:"bf-menu","aria-label":e.label,"data-orientation":e.orientation,"data-mode":e.mode,hidden:e.hidden||e.mode==="closed"},[e.links.length?a(e.links):null,...c(e.groups)])}});function K(e){let a;F(()=>{e.value&&(a=Se(e.value))}),U(()=>a?.())}function W(){const e=u(),a=u();K(e);function c(s,n,m){return t("details",{ref:e,class:"ui-nav",onKeydown:y=>{e.value&&Le(y,e.value)}},[t("summary",{ref:a},[s]),t("div",{class:["ui-nav-panel",n]},m)])}return{disclosure:c,summary:a}}const Ie=I({name:"CartMenu",props:{items:{type:Array,default:()=>[]},total:{type:String,default:""},title:{type:String,default:"سبد خرید"},emptyLabel:{type:String,default:"سبد خرید خالی است"},removeLabel:{type:String,default:"حذف"},checkoutLabel:{type:String,default:"مشاهده سبد خرید"},onRemove:Function,onCheckout:Function},setup(e){const{disclosure:a,summary:c}=W();return()=>a(`${e.title} (${e.items.reduce((s,n)=>s+n.quantity,0)})`,"ui-nav-stack",e.items.length?[...e.items.map(s=>t("div",{key:s.id,class:"ui-nav-row"},[s.image?t("img",{src:s.image,alt:""}):null,t("span",[s.name,t("small",`${s.quantity} × ${s.price}`)]),t("button",{type:"button",disabled:!e.onRemove,"aria-label":`${e.removeLabel}: ${s.name}`,onClick:()=>{e.onRemove&&(c.value?.focus(),e.onRemove(s.id))}},e.removeLabel)])),t("footer",{class:"ui-nav-row"},[t("strong",e.total),t("button",{type:"button",disabled:!e.onCheckout,onClick:()=>e.onCheckout?.()},e.checkoutLabel)])]:[t("p",e.emptyLabel)])}}),Te=I({name:"QuickAccessMenu",props:{items:{type:Array,default:()=>[]},title:{type:String,default:"دسترسی سریع"},emptyLabel:{type:String,default:"میان‌بری وجود ندارد"},onAction:Function},setup(e){const{disclosure:a}=W();return()=>a(e.title,"ui-nav-shortcuts",e.items.length?e.items.map(c=>{const s=[c.icon?t("span",{"aria-hidden":"true"},`${c.icon} `):null,c.label];return c.href&&!c.disabled?t("a",{key:c.id,href:c.href},s):t("button",{key:c.id,type:"button",disabled:c.disabled||!e.onAction,onClick:()=>e.onAction?.(c)},s)}):[t("p",e.emptyLabel)])}}),De=I({name:"NotificationMenu",props:{items:{type:Array,default:()=>[]},unreadCount:Number,loading:Boolean,title:{type:String,default:"اعلان‌ها"},markAllLabel:{type:String,default:"خواندن همه"},unreadLabel:{type:String,default:"خوانده نشده"},emptyLabel:{type:String,default:"اعلانی وجود ندارد"},loadingLabel:{type:String,default:"در حال بارگذاری…"},onSelectItem:Function,onMarkAllRead:Function},setup(e){const{disclosure:a,summary:c}=W();return()=>{const s=e.unreadCount??e.items.filter(n=>!n.isRead).length;return a([e.title,s>0?[" ",t("strong",s>99?"۹۹+":String(s))]:null],"ui-nav-stack",[s>0?t("button",{type:"button",disabled:!e.onMarkAllRead,onClick:()=>{e.onMarkAllRead&&(c.value?.focus(),e.onMarkAllRead())}},e.markAllLabel):null,...e.loading?[t("p",{role:"status"},e.loadingLabel)]:e.items.length?e.items.map(n=>t("button",{key:n.id,type:"button",class:"ui-nav-notice",disabled:!e.onSelectItem,onClick:()=>e.onSelectItem?.(n)},[n.workspaceName||n.time?t("small",[n.workspaceName,n.time].filter(Boolean).join(" ")):null,t("strong",n.title),n.isRead?null:t("small",e.unreadLabel),t("span",n.message)])):[t("p",e.emptyLabel)]])}}}),qe=I({name:"WorkspaceMenu",inheritAttrs:!1,props:{allowed:{type:Boolean,required:!0}},setup:(e,{slots:a})=>()=>e.allowed?a.default?.():null}),Ne=I({name:"GlobalSearch",props:{query:String,groups:{type:Array,default:()=>[]},loading:Boolean,open:{type:Boolean,default:void 0},label:{type:String,default:"جستجو"},prompt:{type:String,default:"نام محصول یا تأمین‌کننده را وارد کنید"},emptyLabel:{type:String,default:"نتیجه‌ای یافت نشد"},clearLabel:{type:String,default:"پاک کردن"},loadingLabel:{type:String,default:"در حال جستجو…"},onQueryChange:Function,onOpenChange:Function,onSelectResult:Function},emits:{"update:query":e=>!0,"update:open":e=>!0},setup(e,{emit:a}){const{id:c,anchor:s}=V(),n=`${c}-results`,m=u(),y=u();K(y);let L;F(()=>{y.value&&(L=Ce(y.value))}),U(()=>L?.dispose());const w=u(""),x=u(!0),h=T(()=>e.query??w.value),i=T(()=>e.open??x.value);function v(r){i.value!==r&&(e.open===void 0&&(x.value=r),a("update:open",r),e.onOpenChange?.(r))}function b(r){e.query===void 0&&(w.value=r),a("update:query",r),e.onQueryChange?.(r),v(!0),P(()=>{m.value&&m.value.value!==h.value&&(m.value.value=h.value)})}function S(r){we(r,r.currentTarget,i.value,v)}return()=>t("section",{...s,ref:y,role:"search",class:"ui-nav","aria-label":e.label,onKeydown:S,onFocusout:r=>{L?.onBlur(r.relatedTarget,()=>v(!1))}},[t("div",{class:"ui-nav-row"},[_(t("input",{ref:m,type:"search","aria-label":e.label,"aria-controls":n,placeholder:e.label,onFocus:()=>v(!0),"onUpdate:modelValue":b}),[[Q,h.value]]),h.value?t("button",{type:"button",onClick:()=>{m.value?.focus(),b("")}},e.clearLabel):null]),t("div",{id:n,hidden:!i.value,class:i.value?"ui-nav-panel ui-nav-stack":void 0},i.value?e.loading?[t("p",{role:"status"},e.loadingLabel)]:h.value.trim()?e.groups.some(r=>r.results.length)?e.groups.filter(r=>r.results.length).map(r=>t("section",{key:r.id,class:"ui-nav-stack","aria-label":r.label},[t("strong",r.label),...r.results.map(p=>t("button",{key:p.id,type:"button",disabled:!e.onSelectResult,onClick:()=>{m.value?.focus(),e.onSelectResult?.({groupId:r.id,result:p})}},[p.label,p.detail||p.value?t("small",[p.detail,p.value].filter(Boolean).join(" ")):null]))])):[t("p",{role:"status"},e.emptyLabel)]:[t("p",e.prompt)]:[])])}}),Re=I({name:"SmartGuideAssistant",props:{open:{type:Boolean,default:void 0},title:{type:String,default:"راهنما"},welcome:String,message:String,actions:{type:Array,default:()=>[]},step:Object,command:String,voiceEnabled:Boolean,listening:Boolean,closeLabel:{type:String,default:"بستن"},nextLabel:{type:String,default:"مرحله بعد"},finishLabel:{type:String,default:"پایان"},commandLabel:{type:String,default:"فرمان دستیار"},sendLabel:{type:String,default:"ارسال"},voiceLabel:{type:String,default:"فرمان صوتی"},onOpenChange:Function,onDismissWelcome:Function,onAction:Function,onNextStep:Function,onEndTour:Function,onCommandChange:Function,onSendCommand:Function,onVoiceToggle:Function},emits:{"update:open":e=>!0,"update:command":e=>!0},setup(e,{emit:a}){const{id:c,anchor:s}=V(),n=`${c}-guide`,m=u(!1),y=u(""),L=u(!1),w=u(),x=u();K(x);const h=u(),i=u(),v=T(()=>e.open??m.value),b=T(()=>e.command??y.value);function S(f){e.open===void 0&&(m.value=f),a("update:open",f),e.onOpenChange?.(f),f||w.value?.focus()}function r(f){e.command===void 0&&(y.value=f),a("update:command",f),e.onCommandChange?.(f),P(()=>{h.value&&h.value.value!==b.value&&(h.value.value=b.value)})}function p(f,$){if(!$)return;const k=f.currentTarget,B=k.ownerDocument.activeElement===k;$(),B&&P(()=>{v.value&&(!k.isConnected||k.disabled)&&k.ownerDocument.activeElement===k.ownerDocument.body&&(i.value?.querySelector(":scope > section button:not(:disabled), :scope > button:not(:disabled)")??h.value)?.focus()})}return()=>t("div",{...s,ref:x,class:"ui-nav ui-nav-guide",onKeydown:f=>{Me(f,f.currentTarget,v.value,()=>S(!1))}},[t("button",{ref:w,type:"button","aria-controls":n,"aria-expanded":v.value,onClick:()=>S(!v.value)},e.title),!v.value&&e.welcome&&!L.value?t("aside",{class:"ui-nav-panel"},[t("p",e.welcome),t("button",{type:"button",onClick:()=>{L.value=!0,e.onDismissWelcome?.(),w.value?.focus()}},e.closeLabel)]):null,t("section",{ref:i,id:n,hidden:!v.value,class:v.value?"ui-nav-panel ui-nav-stack":void 0,"aria-label":e.title},v.value?[t("header",{class:"ui-nav-row"},[t("strong",e.title),t("button",{type:"button",onClick:()=>S(!1)},e.closeLabel)]),e.message?t("p",{role:"status"},e.message):null,e.step?t("section",{"aria-live":"polite"},[t("small",`${e.step.position} / ${e.step.total}`),t("strong",e.step.title),t("p",e.step.description),t("div",{class:"ui-nav-row"},[e.step.position<e.step.total?t("button",{type:"button",disabled:!e.onNextStep,onClick:f=>p(f,e.onNextStep)},e.nextLabel):null,t("button",{type:"button",disabled:!e.onEndTour,onClick:f=>p(f,e.onEndTour)},e.finishLabel)])]):e.actions.map(f=>t("button",{key:f.id,type:"button",disabled:!e.onAction,onClick:$=>p($,()=>e.onAction?.(f))},[f.label,f.description?t("small",f.description):null])),t("form",{class:"ui-nav-row",onSubmit:f=>{f.preventDefault();const $=b.value.trim();$&&e.onSendCommand&&(h.value?.focus(),e.onSendCommand($))}},[_(t("input",{ref:h,"aria-label":e.commandLabel,placeholder:e.commandLabel,"onUpdate:modelValue":r}),[[Q,b.value]]),e.voiceEnabled&&e.onVoiceToggle?t("button",{type:"button","aria-pressed":e.listening,onClick:()=>e.onVoiceToggle?.()},e.voiceLabel):null,t("button",{type:"submit",disabled:!b.value.trim()||!e.onSendCommand},e.sendLabel)])]:[])])}}),J=I({name:"BaftThemeToggle",props:{modelValue:String,defaultValue:{type:String,default:"light"},label:{type:String,default:"حالت نمایش"},labels:{type:Object,default:()=>z},onValueChange:Function,iconsOnly:Boolean,disabled:Boolean},emits:{"update:modelValue":e=>!0},setup(e,{emit:a}){const{id:c,anchor:s}=V(),n=u(e.defaultValue);return()=>t("div",{...s,class:"bf-theme-toggle",role:"radiogroup","aria-label":e.label,"data-icons-only":e.iconsOnly?"true":void 0},me.map(m=>t("label",{key:m,class:"bf-theme-option",title:e.iconsOnly?e.labels[m]:void 0},[t("input",{type:"radio",name:c,value:m,checked:(e.modelValue??n.value)===m,disabled:e.disabled,onChange:()=>{e.modelValue===void 0&&(n.value=m),a("update:modelValue",m),e.onValueChange?.(m)}}),t("span",{class:"bf-theme-segment"},[t("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[t("path",{d:fe[m]})]),t("span",{class:"bf-theme-label"},e.labels[m])])])))}}),Ve=H()(I({name:"BaftAppShell",props:{groups:{type:Array,default:()=>[]},currentRoute:String,palette:String,theme:String,onThemeChange:Function,loading:Boolean,showSplash:Boolean,collapsibleNavigation:Boolean,navigationModeLabels:{type:Object,default:()=>be},navigationLabel:{type:String,default:"ناوبری"},themeLabel:{type:String,default:"حالت نمایش"},themeModeLabels:{type:Object,default:()=>z},loadingLabel:{type:String,default:"در حال بارگذاری"},skipLabel:{type:String,default:"رفتن به محتوا"}},emits:{"update:theme":e=>!0},setup(e,{slots:a,emit:c}){const{id:s,anchor:n}=V(),m=`${s}-nav`,y=`${s}-main`,L=u(),w=u(),x=u(),h=u(!1),i=u(!1),v=u("open"),b=u(!1),S=u("light"),r=T(()=>e.theme??S.value),p=u(!1),f=T(()=>ge(r.value,p.value)),$=T(()=>e.collapsibleNavigation?h.value?i.value?b.value?"icons":"open":"closed":v.value:"open");let k,B;const D=()=>{h.value=k?.matches??!1};F(()=>{k=L.value?.ownerDocument.defaultView?.matchMedia?.(he),k&&(D(),k.addEventListener("change",D));const A=L.value?.ownerDocument.defaultView?.matchMedia?.(ye),l=()=>{p.value=A?.matches??!1};l(),B=ke(A,l)}),j(()=>{k?.removeEventListener("change",D),B?.()}),E(()=>e.currentRoute,()=>{i.value&&h.value&&x.value?.contains(x.value.ownerDocument.activeElement)&&w.value?.focus(),i.value=!1});function N(A){!h.value||!i.value||(i.value=!1,A?.focus())}function O(A){e.theme===void 0&&(S.value=A),c("update:theme",A),e.onThemeChange?.(A)}return()=>{const A=ve[v.value],l=e.navigationModeLabels[A],o=e.navigationModeLabels.icons;return t("div",{...n,class:"bf-shell","data-palette":e.palette,"data-theme":f.value},[e.showSplash?t("div",{class:"bf-shell-splash",role:"status"},a.splash?a.splash():e.loadingLabel):null,t("div",{class:"bf-shell-layout",hidden:e.showSplash},[t("a",{class:"bf-shell-skip bf-skip-link",href:`#${y}`,onClick:d=>pe(d,L.value)},e.skipLabel),t("header",{class:"bf-shell-header"},[e.collapsibleNavigation&&e.groups.length?t("button",{type:"button",class:"bf-shell-mode bf-shell-mode-desktop","aria-controls":m,"aria-expanded":v.value!=="closed","aria-label":l,title:l,onClick:()=>{v.value=A}},[R(G[A])]):null,a.brand?.(),a.toolbar?.(),t("div",{class:"bf-shell-actions"},[a.notifications?.(),a.accountActions?.(),t(J,{class:"bf-shell-theme",iconsOnly:!0,label:e.themeLabel,labels:e.themeModeLabels,modelValue:r.value,onValueChange:O})])]),e.loading?t("progress",{class:"bf-shell-progress","aria-label":e.loadingLabel}):null,e.groups.length?t("aside",{ref:x,class:"bf-shell-side","data-mode":$.value,hidden:!h.value&&$.value==="closed",onKeydown:d=>{d.key!=="Escape"||d.defaultPrevented||!h.value||!i.value||(d.preventDefault(),N(w.value))}},[t("div",{class:"bf-shell-mobile-controls"},[t("button",{ref:w,type:"button",class:"bf-shell-toggle","aria-controls":m,"aria-expanded":i.value,onClick:()=>{i.value=!i.value}},[e.collapsibleNavigation?R(q.menu):null,t("span",e.navigationLabel)]),e.collapsibleNavigation&&i.value?t("button",{type:"button",class:"bf-shell-mode bf-shell-mode-mobile","aria-controls":m,"aria-pressed":b.value,"aria-label":o,title:o,onClick:()=>{b.value=!b.value}},[R(G.icons)]):null]),t(Y,{id:m,label:e.navigationLabel,"data-expanded":String(i.value),mode:$.value,hidden:h.value&&!i.value,groups:e.groups,currentHref:e.currentRoute,onLinkClick:(d,g)=>{g.button===0&&!g.defaultPrevented&&!g.ctrlKey&&!g.metaKey&&!g.shiftKey&&!g.altKey&&N(L.value)}})]):null,t("main",{ref:L,class:"bf-shell-main",id:y,tabindex:-1,"aria-busy":e.loading},a.default?.())])])}}})),Oe=H()(I({name:"PlatformAdminPageShell",props:{title:{type:String,required:!0},eyebrow:{type:String,default:"مدیریت پلتفرم"},description:String,showHeader:{type:Boolean,default:!0}},setup:(e,{slots:a})=>()=>t("section",{class:"baft-pattern-admin"},[e.showHeader?t("header",[a.icon?t("span",{"aria-hidden":"true"},a.icon()):null,t("div",[t("h1",e.title),e.eyebrow?t("small",e.eyebrow):null,e.description?t("p",e.description):null]),t("div",{class:"baft-admin-actions"},a.actions?.())]):null,a.default?.()])})),Fe={"نمای کلی":"Overview",سفارش‌ها:"Orders","۳":"3","عملیات انبار":"Warehouse operations"," تومان":" tomans","ارسال امروز":"Shipping today","۳ بسته آمادهٔ تحویل به پیک است.":"Three packages are ready for courier pickup.","ارسال فردا":"Shipping tomorrow","۲ سفارش در صف بسته‌بندی است.":"Two orders are waiting to be packed.",بایگانی:"Archive","ثبت سفارش":"Place order",بازبینی:"Review",ارسال:"Ship","مرحلهٔ جاری: ":"Current step: ","تأیید بازبینی":"Approve review","پروندهٔ ۱۰۲۴":"Case 1024",انبار:"Warehouse","مقصد نمونه: ":"Demo destination: ",پیگیری:"Tracking","نمایش منو":"Menu display","متن و آیکن":"Text and icons","فقط آیکن":"Icons only",بسته:"Closed","ناوبری انبار":"Warehouse navigation","جعبهٔ متوسط":"Medium box","چسب بسته‌بندی":"Packing tape","برای دیدن اقلام، سبد خرید را باز کنید.":"Open the cart to see its items.","کالا از سبد حذف شد.":"Item removed from the cart.","جمع سبد نمونه: ":"Sample cart total: ","بازنشانی سبد":"Reset cart","سبد به حالت اولیه برگشت.":"Cart reset.","میان‌برهای انبار را باز کنید.":"Open the warehouse shortcuts.","به‌روزرسانی وضعیت":"Refresh status","گزارش ماهانه":"Monthly report","«":"“","» در نمونه اجرا شد.":"” ran in this example.","آمادهٔ تحویل به پیک":"Ready for courier pickup","سفارش ۱۰۲۴ بسته‌بندی شد.":"Order 1024 has been packed.","موجودی کم است":"Low stock","فقط ۸ حلقه چسب باقی مانده است.":"Only eight rolls of tape remain.","برای خواندن اعلان‌ها، منو را باز کنید.":"Open the menu to read notifications.","همهٔ اعلان‌ها خوانده شدند.":"All notifications marked as read.","انبار مرکزی":"Central Warehouse","انبار کرج":"Karaj Warehouse","مثلاً «جعبه» یا «چسب» را جست‌وجو کنید.":"Try searching for “box” or “tape”.","کالاهای انبار":"Warehouse inventory","انتخاب شد: ":"Selected: ","سفارش را باز کنید":"Open an order","از نمای سفارش‌ها یک سفارش را انتخاب کنید.":"Select an order from the Orders view.","زمان ارسال را بررسی کنید":"Check the shipping time","زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.":"Find the courier pickup time in the order summary.","راهنمای دو مرحله‌ای ارسال را امتحان کنید.":"Try the two-step shipping tour.","شروع راهنمای ارسال":"Start shipping tour","راهنمای ارسال پایان یافت.":"Shipping tour ended.","فرمان نمونه دریافت شد: ":"Sample command received: "," دسترسی مدیریت انبار":" Warehouse admin access","مدیریت انبار":"Warehouse administration","میان‌بر مدیریت انبار انتخاب شد.":"Warehouse admin shortcut selected.","این انتخاب فقط در همین نمونه اعمال می‌شود.":"Your choice applies only to this example.","میز عملیات ارسال":"Shipping workspace","انبار تهران":"Tehran Warehouse","۳ سفارش آمادهٔ تحویل به پیک است.":"Three orders are ready for courier pickup.","سفارش ۱۰۲۴ در صف ارسال است.":"Order 1024 is queued for shipping.","فضاهای کاری":"Workspaces","فهرست فضاهای کاری پلتفرم":"Platform workspace list","افزودن فضای نمونه":"Add a sample workspace"," فضای کاری در این نمونه":" workspaces in this example"},ct=ee(e=>{const{t:a,lang:c,dir:s}=te(e,Fe),n=e?{label:"Shipping schedule"}:{},m=e?{label:"Order steps"}:{},y=e?{label:"Breadcrumbs"}:{},L=e?{title:"Cart",emptyLabel:"Your cart is empty",removeLabel:"Remove",checkoutLabel:"View cart"}:{},w=e?{title:"Quick access",emptyLabel:"No shortcuts"}:{},x=e?{title:"Notifications",markAllLabel:"Mark all as read",unreadLabel:"Unread",emptyLabel:"No notifications",loadingLabel:"Loading…"}:{},h=e?{label:"Search",emptyLabel:"No results found",clearLabel:"Clear search",loadingLabel:"Searching…"}:{},i=e?{title:"Guide",closeLabel:"Close",nextLabel:"Next step",finishLabel:"Finish",commandLabel:"Assistant command",sendLabel:"Send"}:{},v=e?{label:"Appearance",labels:{light:"Light",dark:"Dark",system:"System"}}:{},b=e?{navigationLabel:"Navigation",navigationModeLabels:{open:"Open navigation",icons:"Show navigation icons only",closed:"Close navigation"},themeLabel:"Appearance",themeModeLabels:{light:"Light",dark:"Dark",system:"System"},skipLabel:"Skip to content"}:{},S=e?{eyebrow:"Platform administration"}:{},r=l=>e?`const labels = ${JSON.stringify(l,null,2)}
`:"",p=()=>e?' v-bind="labels"':"",f=l=>t("div",{lang:c,dir:s},l),$=(l,o)=>t("button",{type:"button",class:"bf-button","data-variant":"secondary",onClick:o},l),k=l=>t("p",{role:"status"},l);function B(l,o,d){const C=d.replace("from '../baft-ui/vue'",`from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'`).replace(/<template>\n([\s\S]*?)\n<\/template>/,(M,X)=>`<template>
  <div lang="${c}" dir="${s}">
${X.split(`
`).map(Z=>`  ${Z}`).join(`
`)}
  </div>
</template>`);return{component:I({name:l,setup:o}),code:a(C)}}const D=[{href:"#vue-nav-home",label:a("نمای کلی"),icon:q.home},{href:"#vue-nav-orders",label:a("سفارش‌ها"),icon:q.list,badge:a("۳")}],N=[{label:a("عملیات انبار"),links:D}],O=new Intl.NumberFormat(e?"en-US":"fa-IR"),A=l=>`${O.format(l)}${a(" تومان")}`;return{...ne(e),pagination:oe("pagination",e),tabs:B("VueTabsDemo",()=>{const l=u(0),o=[{label:a("ارسال امروز"),content:t("p",a("۳ بسته آمادهٔ تحویل به پیک است."))},{label:a("ارسال فردا"),content:t("p",a("۲ سفارش در صف بسته‌بندی است."))},{label:a("بایگانی"),disabled:!0}];return()=>f([t($e,{...n,tabs:o,selectedIndex:l.value,"onUpdate:selectedIndex":d=>{l.value=d}})])},`<script setup lang="ts">
import { ref } from 'vue'
import { BaftTabs } from '../baft-ui/vue'
const selected = ref(0)
const tabs = [{ label: 'ارسال امروز', content: '۳ بسته آمادهٔ تحویل به پیک است.' },
  { label: 'ارسال فردا', content: '۲ سفارش در صف بسته‌بندی است.' }, { label: 'بایگانی', disabled: true }]
${r(n)}<\/script>
<template>
  <BaftTabs${p()} v-model:selected-index="selected" :tabs="tabs" />
</template>`),stepbar:B("VueStepbarDemo",()=>{const l=u(0),o=u(1),d=[a("ثبت سفارش"),a("بازبینی"),a("ارسال")],g=T(()=>d.map((C,M)=>({label:C,completed:M<o.value})));return()=>f([t(Be,{...m,steps:g.value,selectedIndex:l.value,"onUpdate:selectedIndex":C=>{l.value=C}}),k(`${a("مرحلهٔ جاری: ")}${d[l.value]}`),l.value===1&&o.value<2?$(a("تأیید بازبینی"),()=>{o.value=2}):null])},`<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaftStepbar } from '../baft-ui/vue'
const selected = ref(0), reviewed = ref(false)
const steps = computed(() => [{ label: 'ثبت سفارش', completed: true },
  { label: 'بازبینی', completed: reviewed.value }, { label: 'ارسال' }])
${r(m)}<\/script>
<template>
  <BaftStepbar${p()} v-model:selected-index="selected" :steps="steps" />
  <p role="status">مرحلهٔ جاری: {{ steps[selected]?.label }}</p>
  <button v-if="selected === 1 && !reviewed" type="button" class="bf-button" data-variant="secondary" @click="reviewed = true">تأیید بازبینی</button>
</template>`),"page-outline":le(e),breadcrumb:B("VueBreadcrumbDemo",()=>{const l=u(a("پروندهٔ ۱۰۲۴")),o=[{label:a("انبار"),link:"#vue-warehouse"},{label:a("سفارش‌ها"),link:"#vue-order-list"},{label:a("پروندهٔ ۱۰۲۴")}];return()=>f([t(xe,{...y,items:o,onItemClick:(d,g)=>{g.preventDefault(),l.value=d.label}}),k(`${a("مقصد نمونه: ")}${l.value}`)])},`<script setup lang="ts">
import { ref } from 'vue'
import { BaftBreadcrumb, type BaftBreadcrumbItem } from '../baft-ui/vue'
const destination = ref('پروندهٔ ۱۰۲۴')
const items = [{ label: 'انبار', link: '#warehouse' }, { label: 'سفارش‌ها', link: '#orders' }, { label: destination.value }]
function follow(item: BaftBreadcrumbItem, event: MouseEvent) {
  event.preventDefault()
  destination.value = item.label
}
${r(y)}<\/script>
<template>
  <BaftBreadcrumb${p()} :items="items" @item-click="follow" />
  <p role="status">مقصد نمونه: {{ destination }}</p>
</template>`),menu:B("VueMenuDemo",()=>{const l=u("open"),o=u(D[0].href),d=[{...N[0],links:[D[0]],groups:[{label:a("پیگیری"),icon:q.list,defaultOpen:!1,links:[D[1]]}]}];return()=>f([t("label",[a("نمایش منو: "),t("select",{class:"bf-input",value:l.value,onChange:g=>{l.value=g.target.value}},[t("option",{value:"open"},a("متن و آیکن")),t("option",{value:"icons"},a("فقط آیکن")),t("option",{value:"closed"},a("بسته"))])]),t(Y,{label:a("ناوبری انبار"),groups:d,mode:l.value,currentHref:o.value,onLinkClick:(g,C)=>{C.preventDefault(),o.value=g.href}})])},`<script setup lang="ts">
import { ref } from 'vue'
import { BaftMenu, baftMenuIcons, type BaftMenuGroup, type BaftMenuLink, type BaftMenuMode } from '../baft-ui/vue'
const mode = ref<BaftMenuMode>('open'), current = ref('#home')
const groups: BaftMenuGroup[] = [{ label: 'عملیات انبار', icon: baftMenuIcons.folder,
  links: [{ label: 'نمای کلی', href: '#home', icon: baftMenuIcons.home }],
  groups: [{ label: 'پیگیری', icon: baftMenuIcons.list, defaultOpen: false,
    links: [{ label: 'سفارش‌ها', href: '#orders', badge: '۳' }] }],
}]
function follow(link: BaftMenuLink, event: MouseEvent) {
  event.preventDefault()
  current.value = link.href
}
<\/script>
<template>
  <label>نمایش منو
    <select v-model="mode" class="bf-input"><option value="open">متن و آیکن</option><option value="icons">فقط آیکن</option><option value="closed">بسته</option></select>
  </label>
  <BaftMenu label="ناوبری انبار" :groups="groups" :mode="mode" :current-href="current" @link-click="follow" />
</template>`),"action-menu":ie(e),"command-palette":ae(e),"tree-select":se(e),"cart-menu":B("VueCartMenuDemo",()=>{const l=[{id:"box",name:a("جعبهٔ متوسط"),quantity:2,amount:85e3},{id:"tape",name:a("چسب بسته‌بندی"),quantity:1,amount:6e4}],o=u(l),d=u(a("برای دیدن اقلام، سبد خرید را باز کنید.")),g=T(()=>A(o.value.reduce((C,M)=>C+M.quantity*M.amount,0)));return()=>f([t(Ie,{...L,items:o.value.map(C=>({...C,price:A(C.amount)})),total:g.value,onRemove:C=>{o.value=o.value.filter(M=>M.id!==C),d.value=a("کالا از سبد حذف شد.")},onCheckout:()=>{d.value=`${a("جمع سبد نمونه: ")}${g.value}`}}),k(d.value),$(a("بازنشانی سبد"),()=>{o.value=l,d.value=a("سبد به حالت اولیه برگشت.")})])},`<script setup lang="ts">
import { computed, ref } from 'vue'
import { CartMenu } from '../baft-ui/vue'
const initial = [{ id: 'box', name: 'جعبهٔ متوسط', quantity: 2, amount: 85000 },
  { id: 'tape', name: 'چسب بسته‌بندی', quantity: 1, amount: 60000 }]
const items = ref(initial)
const message = ref('برای دیدن اقلام، سبد خرید را باز کنید.')
const number = new Intl.NumberFormat('${e?"en-US":"fa-IR"}')
const price = (amount: number) => number.format(amount) + ' تومان'
const cartItems = computed(() => items.value.map(item => ({ ...item, price: price(item.amount) })))
const total = computed(() => price(items.value.reduce((sum, item) => sum + item.quantity * item.amount, 0)))
function remove(id: string) {
  items.value = items.value.filter(item => item.id !== id)
  message.value = 'کالا از سبد حذف شد.'
}
function reset() {
  items.value = initial
  message.value = 'سبد به حالت اولیه برگشت.'
}
${r(L)}<\/script>
<template>
  <CartMenu${p()} :items="cartItems" :total="total" @remove="remove" @checkout="message = 'جمع سبد نمونه: ' + total" />
  <p role="status">{{ message }}</p>
  <button type="button" class="bf-button" data-variant="secondary" @click="reset">بازنشانی سبد</button>
</template>`),"quick-access-menu":B("VueQuickAccessDemo",()=>{const l=u(a("میان‌برهای انبار را باز کنید."));return()=>f([t(Te,{...w,items:[{id:"refresh",label:a("به‌روزرسانی وضعیت")},{id:"reports",label:a("گزارش ماهانه"),disabled:!0}],onAction:o=>{l.value=`${a("«")}${o.label}${a("» در نمونه اجرا شد.")}`}}),k(l.value)])},`<script setup lang="ts">
import { ref } from 'vue'
import { QuickAccessMenu } from '../baft-ui/vue'
const message = ref('میان‌برهای انبار را باز کنید.')
const items = [{ id: 'refresh', label: 'به‌روزرسانی وضعیت' }, { id: 'reports', label: 'گزارش ماهانه', disabled: true }]
${r(w)}<\/script>
<template>
  <QuickAccessMenu${p()} :items="items" @action="message = '«' + $event.label + '» در نمونه اجرا شد.'" />
  <p role="status">{{ message }}</p>
</template>`),"notification-menu":B("VueNotificationMenuDemo",()=>{const l=u([{id:"dispatch",title:a("آمادهٔ تحویل به پیک"),message:a("سفارش ۱۰۲۴ بسته‌بندی شد."),isRead:!1},{id:"stock",title:a("موجودی کم است"),message:a("فقط ۸ حلقه چسب باقی مانده است."),isRead:!1}]),o=u(a("برای خواندن اعلان‌ها، منو را باز کنید."));return()=>f([t(De,{...x,items:l.value,onSelectItem:d=>{l.value=l.value.map(g=>g.id===d.id?{...g,isRead:!0}:g),o.value=d.message},onMarkAllRead:()=>{l.value=l.value.map(d=>({...d,isRead:!0})),o.value=a("همهٔ اعلان‌ها خوانده شدند.")}}),k(o.value)])},`<script setup lang="ts">
import { ref } from 'vue'
import { NotificationMenu, type NotificationItem } from '../baft-ui/vue'
const items = ref([
  { id: 'dispatch', title: 'آمادهٔ تحویل به پیک', message: 'سفارش ۱۰۲۴ بسته‌بندی شد.', isRead: false },
  { id: 'stock', title: 'موجودی کم است', message: 'فقط ۸ حلقه چسب باقی مانده است.', isRead: false },
])
const message = ref('برای خواندن اعلان‌ها، منو را باز کنید.')
function mark(item?: NotificationItem) {
  items.value = items.value.map(entry => !item || item.id === entry.id ? { ...entry, isRead: true } : entry)
  message.value = item?.message ?? 'همهٔ اعلان‌ها خوانده شدند.'
}
${r(x)}<\/script>
<template>
  <NotificationMenu${p()} :items="items" @select-item="mark" @mark-all-read="mark()" />
  <p role="status">{{ message }}</p>
</template>`),"global-search":B("VueGlobalSearchDemo",()=>{const l=u(""),o=u(!1),d=u(""),g=[{id:"box",label:a("جعبهٔ متوسط"),detail:a("انبار مرکزی")},{id:"tape",label:a("چسب بسته‌بندی"),detail:a("انبار کرج")}],C=T(()=>g.filter(M=>M.label.toLowerCase().includes(l.value.trim().toLowerCase())));return()=>f([t(Ne,{...h,query:l.value,open:o.value,prompt:a("مثلاً «جعبه» یا «چسب» را جست‌وجو کنید."),"onUpdate:query":M=>{l.value=M},"onUpdate:open":M=>{o.value=M},groups:[{id:"inventory",label:a("کالاهای انبار"),results:C.value}],onSelectResult:M=>{d.value=`${a("انتخاب شد: ")}${M.result.label}`}}),k(d.value)])},`<script setup lang="ts">
import { computed, ref } from 'vue'
import { GlobalSearch } from '../baft-ui/vue'
const query = ref(''), open = ref(false), selected = ref('')
const inventory = [{ id: 'box', label: 'جعبهٔ متوسط', detail: 'انبار مرکزی' },
  { id: 'tape', label: 'چسب بسته‌بندی', detail: 'انبار کرج' }]
const results = computed(() => inventory.filter(item => item.label.toLowerCase().includes(query.value.trim().toLowerCase())))
${r(h)}<\/script>
<template>
  <GlobalSearch${p()} v-model:query="query" v-model:open="open" prompt="مثلاً «جعبه» یا «چسب» را جست‌وجو کنید." :groups="[{ id: 'inventory', label: 'کالاهای انبار', results }]"
    @select-result="selected = 'انتخاب شد: ' + $event.result.label" />
  <p role="status">{{ selected }}</p>
</template>`),"smart-guide-assistant":B("VueSmartGuideDemo",()=>{const l=[{title:a("سفارش را باز کنید"),description:a("از نمای سفارش‌ها یک سفارش را انتخاب کنید.")},{title:a("زمان ارسال را بررسی کنید"),description:a("زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.")}],o=u(0),d=u(""),g=u(""),C=T(()=>o.value?{...l[o.value-1],total:l.length,position:o.value}:void 0);return()=>t("div",{lang:c,dir:s,class:"vue-navigation-guide-demo"},[t("style",".vue-navigation-guide-demo .ui-nav > .ui-nav-panel { position: static; inline-size: 100%; max-block-size: none; margin-block-start: var(--ui-space-2); }"),t(Re,{...i,welcome:a("راهنمای دو مرحله‌ای ارسال را امتحان کنید."),actions:[{id:"tour",label:a("شروع راهنمای ارسال")}],step:C.value,command:d.value,message:g.value,"onUpdate:command":M=>{d.value=M},onAction:()=>{o.value=1},onNextStep:()=>{o.value+=1},onEndTour:()=>{o.value=0,g.value=a("راهنمای ارسال پایان یافت.")},onSendCommand:M=>{g.value=`${a("فرمان نمونه دریافت شد: ")}${M}`,d.value=""}})])},`<script setup lang="ts">
import { computed, ref } from 'vue'
import { SmartGuideAssistant, type GuideStep } from '../baft-ui/vue'
const steps = [
  { title: 'سفارش را باز کنید', description: 'از نمای سفارش‌ها یک سفارش را انتخاب کنید.' },
  { title: 'زمان ارسال را بررسی کنید', description: 'زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.' },
]
const position = ref(0), command = ref(''), message = ref('')
const actions = [{ id: 'tour', label: 'شروع راهنمای ارسال' }]
const step = computed<GuideStep | undefined>(() => position.value
  ? { ...steps[position.value - 1], total: steps.length, position: position.value }
  : undefined)
${r(i)}<\/script>
<template>
  <SmartGuideAssistant${p()} v-model:command="command" :message="message" :actions="actions" :step="step"
    welcome="راهنمای دو مرحله‌ای ارسال را امتحان کنید."
    @action="position = 1" @next-step="position++" @end-tour="position = 0; message = 'راهنمای ارسال پایان یافت.'"
    @send-command="message = 'فرمان نمونه دریافت شد: ' + $event; command = ''" />
</template>`),"workspace-menu":B("VueWorkspaceMenuDemo",()=>{const l=u(!1),o=u("");return()=>f([t("label",[t("input",{type:"checkbox",class:"bf-choice",checked:l.value,onChange:d=>{l.value=d.target.checked}}),a(" دسترسی مدیریت انبار")]),t(qe,{allowed:l.value},{default:()=>$(a("مدیریت انبار"),()=>{o.value=a("میان‌بر مدیریت انبار انتخاب شد.")})}),k(o.value)])},`<script setup lang="ts">
import { ref } from 'vue'
import { WorkspaceMenu } from '../baft-ui/vue'
const allowed = ref(false), message = ref('')
<\/script>
<template>
  <label><input type="checkbox" class="bf-choice" v-model="allowed" /> دسترسی مدیریت انبار</label>
  <WorkspaceMenu :allowed="allowed">
    <button type="button" class="bf-button" data-variant="secondary" @click="message = 'میان‌بر مدیریت انبار انتخاب شد.'">مدیریت انبار</button>
  </WorkspaceMenu>
  <p role="status">{{ message }}</p>
</template>`),"theme-toggle":B("VueThemeToggleDemo",()=>{const l=u("system"),o=u(!1);let d;const g=()=>{o.value=d?.matches??!1};return F(()=>{d=window.matchMedia("(prefers-color-scheme: dark)"),g(),d.addEventListener("change",g)}),j(()=>d?.removeEventListener("change",g)),()=>t("div",{dir:s,lang:c,class:"ref-theme-sample","data-theme":l.value==="system"?o.value?"dark":"light":l.value},[t(J,{...v,modelValue:l.value,"onUpdate:modelValue":C=>{l.value=C}}),t("p",a("این انتخاب فقط در همین نمونه اعمال می‌شود."))])},`<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { BaftThemeToggle, type BaftThemeMode } from '../baft-ui/vue'

const mode = ref<BaftThemeMode>('system')
const dark = ref(false)
let media: MediaQueryList | undefined
const sync = () => { dark.value = media?.matches ?? false }
onMounted(() => {
  media = window.matchMedia('(prefers-color-scheme: dark)')
  sync()
  media.addEventListener('change', sync)
})
onUnmounted(() => media?.removeEventListener('change', sync))
const theme = computed(() => mode.value === 'system' ? (dark.value ? 'dark' : 'light') : mode.value)
${r(v)}<\/script>
<template>
  <div :data-theme="theme">
    <BaftThemeToggle${p()} v-model="mode" />
    <p>این انتخاب فقط در همین نمونه اعمال می‌شود.</p>
  </div>
</template>`),"app-shell":B("VueAppShellDemo",()=>{const l=u(D[0].href);return()=>t("div",{dir:s,lang:c,class:"vue-navigation-demo-shell",onClick:o=>{const d=o.target.closest(".bf-shell-side a");d&&(o.preventDefault(),!(o.ctrlKey||o.metaKey||o.altKey||o.shiftKey)&&(l.value=d.getAttribute("href")??l.value,o.currentTarget.querySelector("main")?.focus()))}},[t("style",".vue-navigation-demo-shell .bf-shell-layout { min-block-size: 15rem; }"),t(Ve,{...b,groups:N,currentRoute:l.value,collapsibleNavigation:!0},{brand:()=>t("strong",a("میز عملیات ارسال")),toolbar:()=>t("span",a("انبار تهران")),default:()=>[t("h2",D.find(o=>o.href===l.value)?.label),t("p",l.value===D[0].href?a("۳ سفارش آمادهٔ تحویل به پیک است."):a("سفارش ۱۰۲۴ در صف ارسال است."))]})])},`<script setup lang="ts">
import { ref } from 'vue'
import { BaftAppShell, baftMenuIcons } from '../baft-ui/vue'
const pages = [
  { href: '#warehouse', label: 'نمای کلی', icon: baftMenuIcons.home },
  { href: '#orders', label: 'سفارش‌ها', icon: baftMenuIcons.list, badge: '۳' },
]
const groups = [{ label: 'عملیات انبار', links: pages }]
const current = ref(pages[0].href)
function follow(event: MouseEvent) {
  const link = (event.target as Element).closest('.bf-shell-side a')
  if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
  event.preventDefault()
  current.value = link.getAttribute('href') ?? current.value
  const host = event.currentTarget as HTMLElement
  host.querySelector('main')?.focus()
}
${r(b)}<\/script>
<template>
  <div @click="follow">
    <BaftAppShell${p()} :groups="groups" :current-route="current" collapsible-navigation>
      <template #brand><strong>میز عملیات ارسال</strong></template>
      <template #toolbar>انبار تهران</template>
      <h2>{{ pages.find(page => page.href === current)?.label }}</h2>
      <p>{{ current === pages[0].href ? '۳ سفارش آمادهٔ تحویل به پیک است.' : 'سفارش ۱۰۲۴ در صف ارسال است.' }}</p>
    </BaftAppShell>
  </div>
</template>`),"platform-admin-page-shell":B("VuePlatformAdminPageDemo",()=>{const l=u(2);return()=>f([t(Oe,{...S,title:a("فضاهای کاری"),description:a("فهرست فضاهای کاری پلتفرم")},{actions:()=>$(a("افزودن فضای نمونه"),()=>{l.value+=1}),default:()=>k(`${O.format(l.value)}${a(" فضای کاری در این نمونه")}`)})])},`<script setup lang="ts">
import { ref } from 'vue'
import { PlatformAdminPageShell } from '../baft-ui/vue'
const count = ref(2)
${r(S)}<\/script>
<template>
  <PlatformAdminPageShell${p()} title="فضاهای کاری" description="فهرست فضاهای کاری پلتفرم">
    <template #actions><button type="button" class="bf-button" data-variant="secondary" @click="count++">افزودن فضای نمونه</button></template>
    <p role="status">{{ count }} فضای کاری در این نمونه</p>
  </PlatformAdminPageShell>
</template>`)}});export{ct as demos};
