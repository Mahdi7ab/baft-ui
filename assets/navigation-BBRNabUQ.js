import{b as X,d as Z}from"./bilingual-pPIYdkgx.js";import{n as ee}from"./new-components-BCzg848_.js";import{e as te}from"./controls-extra-CdpPa4Fd.js";import{u as N}from"./ids-D4X0Zd5m.js";import{o as ae}from"./tabs-DDIEm6ar.js";import{d as I,h as t,r as c,w as E,m as le,c as T,o as K,a as ne,e as W,n as F,g as H}from"./runtime-core.esm-bundler-BlLSn97R.js";import{x as q,az as oe,aA as U,aB as ie,aC as se,aD as ue,aE as re,aF as ce,aG as de,aH as me,aI as fe,aJ as be,aK as G}from"./index-qqhVGVyR.js";import{d as ve,n as pe,t as ge}from"./keyboard-5gu3Pe09.js";import{c as Q}from"./runtime-dom.esm-bundler-CpSsLE96.js";import{w as _}from"./typed-slots-Cw9ZSx3P.js";import"./status-BJEobu0M.js";import"./tree-view-D_TY_Bxt.js";import"./control-locale-BDvF_iUQ.js";import"./progress-ring-CGgpVCwT.js";const he=I({name:"BaftTabs",inheritAttrs:!1,props:{idPrefix:String,tabs:{type:Array,required:!0},label:{type:String,default:"زبانه‌ها"},disabled:Boolean,selectedIndex:Number,defaultSelectedIndex:{type:Number,default:0},onSelectedIndexChange:Function},emits:{"update:selectedIndex":e=>!0},setup(e,{attrs:a,emit:d}){const{id:u,anchor:n}=N(),f=c(),g=c(e.defaultSelectedIndex),k=T(()=>e.tabs.flatMap((o,p)=>o.disabled?[]:[p])),S=T(()=>{const o=e.selectedIndex??g.value;return k.value.includes(o)?o:k.value[0]});E([S,f],(o,p,b)=>{const L=S.value,r=f.value,i=L===void 0?void 0:r?.children.item(L);r&&i&&b(ae(r,i))},{flush:"post"});function C(o){e.disabled||S.value===o||!k.value.includes(o)||(e.selectedIndex===void 0&&(g.value=o),d("update:selectedIndex",o),e.onSelectedIndexChange?.(o))}function y(o,p){if(o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const b=k.value;if(e.disabled||!b.includes(p))return;let L;if(o.key==="Home")L=b[0];else if(o.key==="End")L=b[b.length-1];else if(o.key==="ArrowLeft"||o.key==="ArrowRight"){const r=o.currentTarget,i=r.ownerDocument.defaultView?.getComputedStyle(r).direction==="rtl",h=o.key==="ArrowRight"!==i?1:-1;L=b[(b.indexOf(p)+h+b.length)%b.length]}else return;o.preventDefault(),f.value?.children.item(L)?.focus(),C(L)}return()=>{const o=e.idPrefix??u;return[t("div",le(a,{...n,ref:f,class:"bf-tabs",role:"tablist","aria-label":e.label}),e.tabs.map((p,b)=>t("button",{key:b,type:"button",role:"tab",id:`${o}-tab-${b}`,"aria-controls":`${o}-panel-${b}`,"aria-selected":S.value===b,tabindex:!e.disabled&&S.value===b?0:-1,disabled:e.disabled||p.disabled,onClick:()=>C(b),onKeydown:L=>y(L,b)},p.label))),...e.tabs.map((p,b)=>t("div",{key:b,role:"tabpanel",id:`${o}-panel-${b}`,"aria-labelledby":`${o}-tab-${b}`,hidden:S.value!==b,tabindex:0},[p.content]))]}}}),ye=I({name:"BaftStepbar",props:{steps:{type:Array,required:!0},selectedIndex:{type:Number,required:!0},linear:{type:Boolean,default:!0},label:{type:String,default:"مراحل"},onSelectedIndexChange:Function},emits:{"update:selectedIndex":e=>!0},setup(e,{emit:a}){return()=>{const d=e.steps.findIndex(u=>!u.completed&&!u.disabled);return t("nav",{"aria-label":e.label},[t("ol",{class:"bf-stepbar"},e.steps.map((u,n)=>{const f=n===e.selectedIndex,g=u.disabled||e.linear&&n>e.selectedIndex&&d>=0&&n>d;return t("li",{key:n},[t("button",{type:"button","aria-current":f?"step":void 0,disabled:g,onClick:()=>{g||f||(a("update:selectedIndex",n),e.onSelectedIndexChange?.(n))}},[t("span",{"aria-hidden":"true"},`${n+1}. `),u.label])])}))])}}}),ke=I({name:"BaftBreadcrumb",props:{items:{type:Array,required:!0},label:{type:String,default:"مسیر صفحه"},separator:{type:String,default:"/"},clickableLastItem:Boolean,onItemClick:Function},setup(e){return()=>t("nav",{"aria-label":e.label},[t("ol",{class:"bf-breadcrumb"},e.items.map((a,d)=>{const u=d===e.items.length-1,n={"aria-current":u?"page":void 0};return t("li",{key:d},[d>0?t("span",{"aria-hidden":"true"},e.separator):null,a.link&&!a.disabled&&(!u||e.clickableLastItem)?t("a",{...n,href:a.link,onClick:f=>e.onItemClick?.(a,f)},a.label):t("span",n,a.label)])}))])}});function V(e,a=!1){return t("svg",{class:"bf-menu-icon",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false","data-fallback":a?"true":void 0},[t("path",{d:e})])}const Se=I({name:"BaftMenuGroup",props:{group:{type:Object,required:!0},activeHref:String,icons:Boolean},setup(e,{slots:a}){const d=c(),u=e.group.defaultOpen!==!1||e.activeHref!==void 0;return E(()=>e.activeHref,n=>{n!==void 0&&d.value&&(d.value.open=!0)},{flush:"post"}),()=>t("details",{ref:d,class:"bf-menu-group",open:u},[t("summary",{class:"bf-menu-summary",title:e.icons?e.group.label:void 0},[t("span",{class:"bf-menu-label"},e.group.label),V(e.group.icon||q.folder,!e.group.icon),e.group.badge?t("span",{class:"bf-menu-badge"},e.group.badge):null]),a.default?.()])}}),j=I({name:"BaftMenu",props:{label:{type:String,required:!0},links:{type:Array,default:()=>[]},groups:{type:Array,default:()=>[]},orientation:{type:String,default:"vertical"},mode:{type:String,default:"open"},currentHref:String,sectionHref:String,hidden:Boolean,onLinkClick:Function},setup(e){const a=u=>t("ul",{class:"bf-menu-list"},u.map(n=>{const f=n.href===e.currentHref;return t("li",{key:n.href},[t("a",{class:"bf-menu-link",href:n.href,"aria-current":f?"page":void 0,"data-menu-section":!f&&n.href===e.sectionHref?"true":void 0,title:e.mode==="icons"?n.label:void 0,onClick:g=>e.onLinkClick?.(n,g)},[t("span",{class:"bf-menu-label"},n.label),V(n.icon||q.link,!n.icon),n.badge?t("span",{class:"bf-menu-badge"},n.badge):null])])})),d=u=>u.map(n=>t(Se,{key:n.label,group:n,icons:e.mode==="icons",activeHref:oe(n,e.currentHref)?e.currentHref:void 0},{default:()=>[n.links.length?a(n.links):null,n.groups?.length?t("div",{class:"bf-menu-subgroups"},d(n.groups)):null]}));return()=>t("nav",{class:"bf-menu","aria-label":e.label,"data-orientation":e.orientation,"data-mode":e.mode,hidden:e.hidden||e.mode==="closed"},[e.links.length?a(e.links):null,...d(e.groups)])}});function P(){const e=c(),a=c();function d(u,n,f){return t("details",{ref:e,class:"ui-nav",onKeydown:g=>{e.value&&ve(g,e.value)}},[t("summary",{ref:a},[u]),t("div",{class:["ui-nav-panel",n]},f)])}return{disclosure:d,summary:a}}const Le=I({name:"CartMenu",props:{items:{type:Array,default:()=>[]},total:{type:String,default:""},title:{type:String,default:"سبد خرید"},emptyLabel:{type:String,default:"سبد خرید خالی است"},removeLabel:{type:String,default:"حذف"},checkoutLabel:{type:String,default:"مشاهده سبد خرید"},onRemove:Function,onCheckout:Function},setup(e){const{disclosure:a,summary:d}=P();return()=>a(`${e.title} (${e.items.reduce((u,n)=>u+n.quantity,0)})`,"ui-nav-stack",e.items.length?[...e.items.map(u=>t("div",{key:u.id,class:"ui-nav-row"},[u.image?t("img",{src:u.image,alt:""}):null,t("span",[u.name,t("small",`${u.quantity} × ${u.price}`)]),t("button",{type:"button",disabled:!e.onRemove,"aria-label":`${e.removeLabel}: ${u.name}`,onClick:()=>{e.onRemove&&(d.value?.focus(),e.onRemove(u.id))}},e.removeLabel)])),t("footer",{class:"ui-nav-row"},[t("strong",e.total),t("button",{type:"button",disabled:!e.onCheckout,onClick:()=>e.onCheckout?.()},e.checkoutLabel)])]:[t("p",e.emptyLabel)])}}),we=I({name:"QuickAccessMenu",props:{items:{type:Array,default:()=>[]},title:{type:String,default:"دسترسی سریع"},emptyLabel:{type:String,default:"میان‌بری وجود ندارد"},onAction:Function},setup(e){const{disclosure:a}=P();return()=>a(e.title,"ui-nav-shortcuts",e.items.length?e.items.map(d=>{const u=[d.icon?t("span",{"aria-hidden":"true"},`${d.icon} `):null,d.label];return d.href&&!d.disabled?t("a",{key:d.id,href:d.href},u):t("button",{key:d.id,type:"button",disabled:d.disabled||!e.onAction,onClick:()=>e.onAction?.(d)},u)}):[t("p",e.emptyLabel)])}}),Ce=I({name:"NotificationMenu",props:{items:{type:Array,default:()=>[]},unreadCount:Number,loading:Boolean,title:{type:String,default:"اعلان‌ها"},markAllLabel:{type:String,default:"خواندن همه"},unreadLabel:{type:String,default:"خوانده نشده"},emptyLabel:{type:String,default:"اعلانی وجود ندارد"},loadingLabel:{type:String,default:"در حال بارگذاری…"},onSelectItem:Function,onMarkAllRead:Function},setup(e){const{disclosure:a,summary:d}=P();return()=>{const u=e.unreadCount??e.items.filter(n=>!n.isRead).length;return a([e.title,u>0?[" ",t("strong",u>99?"۹۹+":String(u))]:null],"ui-nav-stack",[u>0?t("button",{type:"button",disabled:!e.onMarkAllRead,onClick:()=>{e.onMarkAllRead&&(d.value?.focus(),e.onMarkAllRead())}},e.markAllLabel):null,...e.loading?[t("p",{role:"status"},e.loadingLabel)]:e.items.length?e.items.map(n=>t("button",{key:n.id,type:"button",class:"ui-nav-notice",disabled:!e.onSelectItem,onClick:()=>e.onSelectItem?.(n)},[n.workspaceName||n.time?t("small",[n.workspaceName,n.time].filter(Boolean).join(" ")):null,t("strong",n.title),n.isRead?null:t("small",e.unreadLabel),t("span",n.message)])):[t("p",e.emptyLabel)]])}}}),Me=I({name:"WorkspaceMenu",inheritAttrs:!1,props:{allowed:{type:Boolean,required:!0}},setup:(e,{slots:a})=>()=>e.allowed?a.default?.():null}),Be=I({name:"GlobalSearch",props:{query:String,groups:{type:Array,default:()=>[]},loading:Boolean,open:{type:Boolean,default:void 0},label:{type:String,default:"جستجو"},prompt:{type:String,default:"نام محصول یا تأمین‌کننده را وارد کنید"},emptyLabel:{type:String,default:"نتیجه‌ای یافت نشد"},clearLabel:{type:String,default:"پاک کردن"},loadingLabel:{type:String,default:"در حال جستجو…"},onQueryChange:Function,onOpenChange:Function,onSelectResult:Function},emits:{"update:query":e=>!0,"update:open":e=>!0},setup(e,{emit:a}){const{id:d,anchor:u}=N(),n=`${d}-results`,f=c(),g=c();let k;K(()=>{g.value&&(k=ge(g.value))}),ne(()=>k?.dispose());const S=c(""),C=c(!0),y=T(()=>e.query??S.value),o=T(()=>e.open??C.value);function p(r){o.value!==r&&(e.open===void 0&&(C.value=r),a("update:open",r),e.onOpenChange?.(r))}function b(r){e.query===void 0&&(S.value=r),a("update:query",r),e.onQueryChange?.(r),p(!0),F(()=>{f.value&&f.value.value!==y.value&&(f.value.value=y.value)})}function L(r){pe(r,r.currentTarget,o.value,p)}return()=>t("section",{...u,ref:g,role:"search",class:"ui-nav","aria-label":e.label,onKeydown:L,onFocusout:r=>{k?.onBlur(r.relatedTarget,()=>p(!1))}},[t("div",{class:"ui-nav-row"},[W(t("input",{ref:f,type:"search","aria-label":e.label,"aria-controls":n,placeholder:e.label,onFocus:()=>p(!0),"onUpdate:modelValue":b}),[[Q,y.value]]),y.value?t("button",{type:"button",onClick:()=>{f.value?.focus(),b("")}},e.clearLabel):null]),t("div",{id:n,hidden:!o.value,class:o.value?"ui-nav-panel ui-nav-stack":void 0},o.value?e.loading?[t("p",{role:"status"},e.loadingLabel)]:y.value.trim()?e.groups.some(r=>r.results.length)?e.groups.filter(r=>r.results.length).map(r=>t("section",{key:r.id,class:"ui-nav-stack","aria-label":r.label},[t("strong",r.label),...r.results.map(i=>t("button",{key:i.id,type:"button",disabled:!e.onSelectResult,onClick:()=>{f.value?.focus(),e.onSelectResult?.({groupId:r.id,result:i})}},[i.label,i.detail||i.value?t("small",[i.detail,i.value].filter(Boolean).join(" ")):null]))])):[t("p",{role:"status"},e.emptyLabel)]:[t("p",e.prompt)]:[])])}}),$e=I({name:"SmartGuideAssistant",props:{open:{type:Boolean,default:void 0},title:{type:String,default:"راهنما"},welcome:String,message:String,actions:{type:Array,default:()=>[]},step:Object,command:String,voiceEnabled:Boolean,listening:Boolean,closeLabel:{type:String,default:"بستن"},nextLabel:{type:String,default:"مرحله بعد"},finishLabel:{type:String,default:"پایان"},commandLabel:{type:String,default:"فرمان دستیار"},sendLabel:{type:String,default:"ارسال"},voiceLabel:{type:String,default:"فرمان صوتی"},onOpenChange:Function,onDismissWelcome:Function,onAction:Function,onNextStep:Function,onEndTour:Function,onCommandChange:Function,onSendCommand:Function,onVoiceToggle:Function},emits:{"update:open":e=>!0,"update:command":e=>!0},setup(e,{emit:a}){const{id:d,anchor:u}=N(),n=`${d}-guide`,f=c(!1),g=c(""),k=c(!1),S=c(),C=c(),y=c(),o=T(()=>e.open??f.value),p=T(()=>e.command??g.value);function b(i){e.open===void 0&&(f.value=i),a("update:open",i),e.onOpenChange?.(i),i||S.value?.focus()}function L(i){e.command===void 0&&(g.value=i),a("update:command",i),e.onCommandChange?.(i),F(()=>{C.value&&C.value.value!==p.value&&(C.value.value=p.value)})}function r(i,h){if(!h)return;const x=i.currentTarget,$=x.ownerDocument.activeElement===x;h(),$&&F(()=>{o.value&&(!x.isConnected||x.disabled)&&x.ownerDocument.activeElement===x.ownerDocument.body&&(y.value?.querySelector(":scope > section button:not(:disabled), :scope > button:not(:disabled)")??C.value)?.focus()})}return()=>t("div",{...u,class:"ui-nav ui-nav-guide",onKeydown:i=>{i.key!=="Escape"||i.defaultPrevented||i.isComposing||!o.value||(i.preventDefault(),b(!1))}},[t("button",{ref:S,type:"button","aria-controls":n,"aria-expanded":o.value,onClick:()=>b(!o.value)},e.title),!o.value&&e.welcome&&!k.value?t("aside",{class:"ui-nav-panel"},[t("p",e.welcome),t("button",{type:"button",onClick:()=>{k.value=!0,e.onDismissWelcome?.(),S.value?.focus()}},e.closeLabel)]):null,t("section",{ref:y,id:n,hidden:!o.value,class:o.value?"ui-nav-panel ui-nav-stack":void 0,"aria-label":e.title},o.value?[t("header",{class:"ui-nav-row"},[t("strong",e.title),t("button",{type:"button",onClick:()=>b(!1)},e.closeLabel)]),e.message?t("p",{role:"status"},e.message):null,e.step?t("section",{"aria-live":"polite"},[t("small",`${e.step.position} / ${e.step.total}`),t("strong",e.step.title),t("p",e.step.description),t("div",{class:"ui-nav-row"},[e.step.position<e.step.total?t("button",{type:"button",disabled:!e.onNextStep,onClick:i=>r(i,e.onNextStep)},e.nextLabel):null,t("button",{type:"button",disabled:!e.onEndTour,onClick:i=>r(i,e.onEndTour)},e.finishLabel)])]):e.actions.map(i=>t("button",{key:i.id,type:"button",disabled:!e.onAction,onClick:h=>r(h,()=>e.onAction?.(i))},[i.label,i.description?t("small",i.description):null])),t("form",{class:"ui-nav-row",onSubmit:i=>{i.preventDefault();const h=p.value.trim();h&&e.onSendCommand&&(C.value?.focus(),e.onSendCommand(h))}},[W(t("input",{ref:C,"aria-label":e.commandLabel,placeholder:e.commandLabel,"onUpdate:modelValue":L}),[[Q,p.value]]),e.voiceEnabled&&e.onVoiceToggle?t("button",{type:"button","aria-pressed":e.listening,onClick:()=>e.onVoiceToggle?.()},e.voiceLabel):null,t("button",{type:"submit",disabled:!p.value.trim()||!e.onSendCommand},e.sendLabel)])]:[])])}}),z=I({name:"BaftThemeToggle",props:{modelValue:String,defaultValue:{type:String,default:"light"},label:{type:String,default:"حالت نمایش"},labels:{type:Object,default:()=>U},onValueChange:Function,iconsOnly:Boolean,disabled:Boolean},emits:{"update:modelValue":e=>!0},setup(e,{emit:a}){const{id:d,anchor:u}=N(),n=c(e.defaultValue);return()=>t("div",{...u,class:"bf-theme-toggle",role:"radiogroup","aria-label":e.label,"data-icons-only":e.iconsOnly?"true":void 0},ie.map(f=>t("label",{key:f,class:"bf-theme-option",title:e.iconsOnly?e.labels[f]:void 0},[t("input",{type:"radio",name:d,value:f,checked:(e.modelValue??n.value)===f,disabled:e.disabled,onChange:()=>{e.modelValue===void 0&&(n.value=f),a("update:modelValue",f),e.onValueChange?.(f)}}),t("span",{class:"bf-theme-segment"},[t("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[t("path",{d:se[f]})]),t("span",{class:"bf-theme-label"},e.labels[f])])])))}}),xe=_()(I({name:"BaftAppShell",props:{groups:{type:Array,default:()=>[]},currentRoute:String,palette:String,theme:String,onThemeChange:Function,loading:Boolean,showSplash:Boolean,collapsibleNavigation:Boolean,navigationModeLabels:{type:Object,default:()=>ue},navigationLabel:{type:String,default:"ناوبری"},themeLabel:{type:String,default:"حالت نمایش"},themeModeLabels:{type:Object,default:()=>U},loadingLabel:{type:String,default:"در حال بارگذاری"},skipLabel:{type:String,default:"رفتن به محتوا"}},emits:{"update:theme":e=>!0},setup(e,{slots:a,emit:d}){const{id:u,anchor:n}=N(),f=`${u}-nav`,g=`${u}-main`,k=c(),S=c(),C=c(),y=c(!1),o=c(!1),p=c("open"),b=c(!1),L=c("light"),r=T(()=>e.theme??L.value),i=c(!1),h=T(()=>de(r.value,i.value)),x=T(()=>e.collapsibleNavigation?y.value?o.value?b.value?"icons":"open":"closed":p.value:"open");let $,B;const D=()=>{y.value=$?.matches??!1};K(()=>{$=k.value?.ownerDocument.defaultView?.matchMedia?.(me),$&&(D(),$.addEventListener("change",D));const A=k.value?.ownerDocument.defaultView?.matchMedia?.(fe),l=()=>{i.value=A?.matches??!1};l(),B=be(A,l)}),H(()=>{$?.removeEventListener("change",D),B?.()}),E(()=>e.currentRoute,()=>{o.value&&y.value&&C.value?.contains(C.value.ownerDocument.activeElement)&&S.value?.focus(),o.value=!1});function R(A){!y.value||!o.value||(o.value=!1,A?.focus())}function O(A){e.theme===void 0&&(L.value=A),d("update:theme",A),e.onThemeChange?.(A)}return()=>{const A=re[p.value],l=e.navigationModeLabels[A],s=e.navigationModeLabels.icons;return t("div",{...n,class:"bf-shell","data-palette":e.palette,"data-theme":h.value},[e.showSplash?t("div",{class:"bf-shell-splash",role:"status"},a.splash?a.splash():e.loadingLabel):null,t("div",{class:"bf-shell-layout",hidden:e.showSplash},[t("a",{class:"bf-shell-skip bf-skip-link",href:`#${g}`,onClick:m=>ce(m,k.value)},e.skipLabel),t("header",{class:"bf-shell-header"},[e.collapsibleNavigation&&e.groups.length?t("button",{type:"button",class:"bf-shell-mode bf-shell-mode-desktop","aria-controls":f,"aria-expanded":p.value!=="closed","aria-label":l,title:l,onClick:()=>{p.value=A}},[V(G[A])]):null,a.brand?.(),a.toolbar?.(),t("div",{class:"bf-shell-actions"},[a.notifications?.(),a.accountActions?.(),t(z,{class:"bf-shell-theme",iconsOnly:!0,label:e.themeLabel,labels:e.themeModeLabels,modelValue:r.value,onValueChange:O})])]),e.loading?t("progress",{class:"bf-shell-progress","aria-label":e.loadingLabel}):null,e.groups.length?t("aside",{ref:C,class:"bf-shell-side","data-mode":x.value,hidden:!y.value&&x.value==="closed",onKeydown:m=>{m.key!=="Escape"||m.defaultPrevented||!y.value||!o.value||(m.preventDefault(),R(S.value))}},[t("div",{class:"bf-shell-mobile-controls"},[t("button",{ref:S,type:"button",class:"bf-shell-toggle","aria-controls":f,"aria-expanded":o.value,onClick:()=>{o.value=!o.value}},[e.collapsibleNavigation?V(q.menu):null,t("span",e.navigationLabel)]),e.collapsibleNavigation&&o.value?t("button",{type:"button",class:"bf-shell-mode bf-shell-mode-mobile","aria-controls":f,"aria-pressed":b.value,"aria-label":s,title:s,onClick:()=>{b.value=!b.value}},[V(G.icons)]):null]),t(j,{id:f,label:e.navigationLabel,"data-expanded":String(o.value),mode:x.value,hidden:y.value&&!o.value,groups:e.groups,currentHref:e.currentRoute,onLinkClick:(m,v)=>{v.button===0&&!v.defaultPrevented&&!v.ctrlKey&&!v.metaKey&&!v.shiftKey&&!v.altKey&&R(k.value)}})]):null,t("main",{ref:k,class:"bf-shell-main",id:g,tabindex:-1,"aria-busy":e.loading},a.default?.())])])}}})),Ae=_()(I({name:"PlatformAdminPageShell",props:{title:{type:String,required:!0},eyebrow:{type:String,default:"مدیریت پلتفرم"},description:String,showHeader:{type:Boolean,default:!0}},setup:(e,{slots:a})=>()=>t("section",{class:"baft-pattern-admin"},[e.showHeader?t("header",[a.icon?t("span",{"aria-hidden":"true"},a.icon()):null,t("div",[t("h1",e.title),e.eyebrow?t("small",e.eyebrow):null,e.description?t("p",e.description):null]),t("div",{class:"baft-admin-actions"},a.actions?.())]):null,a.default?.()])})),Ie={"نمای کلی":"Overview",سفارش‌ها:"Orders","۳":"3","عملیات انبار":"Warehouse operations"," تومان":" tomans","ارسال امروز":"Shipping today","۳ بسته آمادهٔ تحویل به پیک است.":"Three packages are ready for courier pickup.","ارسال فردا":"Shipping tomorrow","۲ سفارش در صف بسته‌بندی است.":"Two orders are waiting to be packed.",بایگانی:"Archive","ثبت سفارش":"Place order",بازبینی:"Review",ارسال:"Ship","مرحلهٔ جاری: ":"Current step: ","تأیید بازبینی":"Approve review","پروندهٔ ۱۰۲۴":"Case 1024",انبار:"Warehouse","مقصد نمونه: ":"Demo destination: ",پیگیری:"Tracking","نمایش منو":"Menu display","متن و آیکن":"Text and icons","فقط آیکن":"Icons only",بسته:"Closed","ناوبری انبار":"Warehouse navigation","جعبهٔ متوسط":"Medium box","چسب بسته‌بندی":"Packing tape","برای دیدن اقلام، سبد خرید را باز کنید.":"Open the cart to see its items.","کالا از سبد حذف شد.":"Item removed from the cart.","جمع سبد نمونه: ":"Sample cart total: ","بازنشانی سبد":"Reset cart","سبد به حالت اولیه برگشت.":"Cart reset.","میان‌برهای انبار را باز کنید.":"Open the warehouse shortcuts.","به‌روزرسانی وضعیت":"Refresh status","گزارش ماهانه":"Monthly report","«":"“","» در نمونه اجرا شد.":"” ran in this example.","آمادهٔ تحویل به پیک":"Ready for courier pickup","سفارش ۱۰۲۴ بسته‌بندی شد.":"Order 1024 has been packed.","موجودی کم است":"Low stock","فقط ۸ حلقه چسب باقی مانده است.":"Only eight rolls of tape remain.","برای خواندن اعلان‌ها، منو را باز کنید.":"Open the menu to read notifications.","همهٔ اعلان‌ها خوانده شدند.":"All notifications marked as read.","انبار مرکزی":"Central Warehouse","انبار کرج":"Karaj Warehouse","مثلاً «جعبه» یا «چسب» را جست‌وجو کنید.":"Try searching for “box” or “tape”.","کالاهای انبار":"Warehouse inventory","انتخاب شد: ":"Selected: ","سفارش را باز کنید":"Open an order","از نمای سفارش‌ها یک سفارش را انتخاب کنید.":"Select an order from the Orders view.","زمان ارسال را بررسی کنید":"Check the shipping time","زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.":"Find the courier pickup time in the order summary.","راهنمای دو مرحله‌ای ارسال را امتحان کنید.":"Try the two-step shipping tour.","شروع راهنمای ارسال":"Start shipping tour","راهنمای ارسال پایان یافت.":"Shipping tour ended.","فرمان نمونه دریافت شد: ":"Sample command received: "," دسترسی مدیریت انبار":" Warehouse admin access","مدیریت انبار":"Warehouse administration","میان‌بر مدیریت انبار انتخاب شد.":"Warehouse admin shortcut selected.","این انتخاب فقط در همین نمونه اعمال می‌شود.":"Your choice applies only to this example.","میز عملیات ارسال":"Shipping workspace","انبار تهران":"Tehran Warehouse","۳ سفارش آمادهٔ تحویل به پیک است.":"Three orders are ready for courier pickup.","سفارش ۱۰۲۴ در صف ارسال است.":"Order 1024 is queued for shipping.","فضاهای کاری":"Workspaces","فهرست فضاهای کاری پلتفرم":"Platform workspace list","افزودن فضای نمونه":"Add a sample workspace"," فضای کاری در این نمونه":" workspaces in this example"},Ue=X(e=>{const{t:a,lang:d,dir:u}=Z(e,Ie),n=e?{label:"Shipping schedule"}:{},f=e?{label:"Order steps"}:{},g=e?{label:"Breadcrumbs"}:{},k=e?{title:"Cart",emptyLabel:"Your cart is empty",removeLabel:"Remove",checkoutLabel:"View cart"}:{},S=e?{title:"Quick access",emptyLabel:"No shortcuts"}:{},C=e?{title:"Notifications",markAllLabel:"Mark all as read",unreadLabel:"Unread",emptyLabel:"No notifications",loadingLabel:"Loading…"}:{},y=e?{label:"Search",emptyLabel:"No results found",clearLabel:"Clear search",loadingLabel:"Searching…"}:{},o=e?{title:"Guide",closeLabel:"Close",nextLabel:"Next step",finishLabel:"Finish",commandLabel:"Assistant command",sendLabel:"Send"}:{},p=e?{label:"Appearance",labels:{light:"Light",dark:"Dark",system:"System"}}:{},b=e?{navigationLabel:"Navigation",navigationModeLabels:{open:"Open navigation",icons:"Show navigation icons only",closed:"Close navigation"},themeLabel:"Appearance",themeModeLabels:{light:"Light",dark:"Dark",system:"System"},skipLabel:"Skip to content"}:{},L=e?{eyebrow:"Platform administration"}:{},r=l=>e?`const labels = ${JSON.stringify(l,null,2)}
`:"",i=()=>e?' v-bind="labels"':"",h=l=>t("div",{lang:d,dir:u},l),x=(l,s)=>t("button",{type:"button",class:"bf-button","data-variant":"secondary",onClick:s},l),$=l=>t("p",{role:"status"},l);function B(l,s,m){const w=m.replace("from '../baft-ui/vue'",`from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'`).replace(/<template>\n([\s\S]*?)\n<\/template>/,(M,J)=>`<template>
  <div lang="${d}" dir="${u}">
${J.split(`
`).map(Y=>`  ${Y}`).join(`
`)}
  </div>
</template>`);return{component:I({name:l,setup:s}),code:a(w)}}const D=[{href:"#vue-nav-home",label:a("نمای کلی"),icon:q.home},{href:"#vue-nav-orders",label:a("سفارش‌ها"),icon:q.list,badge:a("۳")}],R=[{label:a("عملیات انبار"),links:D}],O=new Intl.NumberFormat(e?"en-US":"fa-IR"),A=l=>`${O.format(l)}${a(" تومان")}`;return{...ee(e),pagination:te("pagination",e),tabs:B("VueTabsDemo",()=>{const l=c(0),s=[{label:a("ارسال امروز"),content:t("p",a("۳ بسته آمادهٔ تحویل به پیک است."))},{label:a("ارسال فردا"),content:t("p",a("۲ سفارش در صف بسته‌بندی است."))},{label:a("بایگانی"),disabled:!0}];return()=>h([t(he,{...n,tabs:s,selectedIndex:l.value,"onUpdate:selectedIndex":m=>{l.value=m}})])},`<script setup lang="ts">
import { ref } from 'vue'
import { BaftTabs } from '../baft-ui/vue'
const selected = ref(0)
const tabs = [{ label: 'ارسال امروز', content: '۳ بسته آمادهٔ تحویل به پیک است.' },
  { label: 'ارسال فردا', content: '۲ سفارش در صف بسته‌بندی است.' }, { label: 'بایگانی', disabled: true }]
${r(n)}<\/script>
<template>
  <BaftTabs${i()} v-model:selected-index="selected" :tabs="tabs" />
</template>`),stepbar:B("VueStepbarDemo",()=>{const l=c(0),s=c(1),m=[a("ثبت سفارش"),a("بازبینی"),a("ارسال")],v=T(()=>m.map((w,M)=>({label:w,completed:M<s.value})));return()=>h([t(ye,{...f,steps:v.value,selectedIndex:l.value,"onUpdate:selectedIndex":w=>{l.value=w}}),$(`${a("مرحلهٔ جاری: ")}${m[l.value]}`),l.value===1&&s.value<2?x(a("تأیید بازبینی"),()=>{s.value=2}):null])},`<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaftStepbar } from '../baft-ui/vue'
const selected = ref(0), reviewed = ref(false)
const steps = computed(() => [{ label: 'ثبت سفارش', completed: true },
  { label: 'بازبینی', completed: reviewed.value }, { label: 'ارسال' }])
${r(f)}<\/script>
<template>
  <BaftStepbar${i()} v-model:selected-index="selected" :steps="steps" />
  <p role="status">مرحلهٔ جاری: {{ steps[selected]?.label }}</p>
  <button v-if="selected === 1 && !reviewed" type="button" class="bf-button" data-variant="secondary" @click="reviewed = true">تأیید بازبینی</button>
</template>`),breadcrumb:B("VueBreadcrumbDemo",()=>{const l=c(a("پروندهٔ ۱۰۲۴")),s=[{label:a("انبار"),link:"#vue-warehouse"},{label:a("سفارش‌ها"),link:"#vue-order-list"},{label:a("پروندهٔ ۱۰۲۴")}];return()=>h([t(ke,{...g,items:s,onItemClick:(m,v)=>{v.preventDefault(),l.value=m.label}}),$(`${a("مقصد نمونه: ")}${l.value}`)])},`<script setup lang="ts">
import { ref } from 'vue'
import { BaftBreadcrumb, type BaftBreadcrumbItem } from '../baft-ui/vue'
const destination = ref('پروندهٔ ۱۰۲۴')
const items = [{ label: 'انبار', link: '#warehouse' }, { label: 'سفارش‌ها', link: '#orders' }, { label: destination.value }]
function follow(item: BaftBreadcrumbItem, event: MouseEvent) {
  event.preventDefault()
  destination.value = item.label
}
${r(g)}<\/script>
<template>
  <BaftBreadcrumb${i()} :items="items" @item-click="follow" />
  <p role="status">مقصد نمونه: {{ destination }}</p>
</template>`),menu:B("VueMenuDemo",()=>{const l=c("open"),s=c(D[0].href),m=[{...R[0],links:[D[0]],groups:[{label:a("پیگیری"),icon:q.list,defaultOpen:!1,links:[D[1]]}]}];return()=>h([t("label",[a("نمایش منو: "),t("select",{class:"bf-input",value:l.value,onChange:v=>{l.value=v.target.value}},[t("option",{value:"open"},a("متن و آیکن")),t("option",{value:"icons"},a("فقط آیکن")),t("option",{value:"closed"},a("بسته"))])]),t(j,{label:a("ناوبری انبار"),groups:m,mode:l.value,currentHref:s.value,onLinkClick:(v,w)=>{w.preventDefault(),s.value=v.href}})])},`<script setup lang="ts">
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
</template>`),"cart-menu":B("VueCartMenuDemo",()=>{const l=[{id:"box",name:a("جعبهٔ متوسط"),quantity:2,amount:85e3},{id:"tape",name:a("چسب بسته‌بندی"),quantity:1,amount:6e4}],s=c(l),m=c(a("برای دیدن اقلام، سبد خرید را باز کنید.")),v=T(()=>A(s.value.reduce((w,M)=>w+M.quantity*M.amount,0)));return()=>h([t(Le,{...k,items:s.value.map(w=>({...w,price:A(w.amount)})),total:v.value,onRemove:w=>{s.value=s.value.filter(M=>M.id!==w),m.value=a("کالا از سبد حذف شد.")},onCheckout:()=>{m.value=`${a("جمع سبد نمونه: ")}${v.value}`}}),$(m.value),x(a("بازنشانی سبد"),()=>{s.value=l,m.value=a("سبد به حالت اولیه برگشت.")})])},`<script setup lang="ts">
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
${r(k)}<\/script>
<template>
  <CartMenu${i()} :items="cartItems" :total="total" @remove="remove" @checkout="message = 'جمع سبد نمونه: ' + total" />
  <p role="status">{{ message }}</p>
  <button type="button" class="bf-button" data-variant="secondary" @click="reset">بازنشانی سبد</button>
</template>`),"quick-access-menu":B("VueQuickAccessDemo",()=>{const l=c(a("میان‌برهای انبار را باز کنید."));return()=>h([t(we,{...S,items:[{id:"refresh",label:a("به‌روزرسانی وضعیت")},{id:"reports",label:a("گزارش ماهانه"),disabled:!0}],onAction:s=>{l.value=`${a("«")}${s.label}${a("» در نمونه اجرا شد.")}`}}),$(l.value)])},`<script setup lang="ts">
import { ref } from 'vue'
import { QuickAccessMenu } from '../baft-ui/vue'
const message = ref('میان‌برهای انبار را باز کنید.')
const items = [{ id: 'refresh', label: 'به‌روزرسانی وضعیت' }, { id: 'reports', label: 'گزارش ماهانه', disabled: true }]
${r(S)}<\/script>
<template>
  <QuickAccessMenu${i()} :items="items" @action="message = '«' + $event.label + '» در نمونه اجرا شد.'" />
  <p role="status">{{ message }}</p>
</template>`),"notification-menu":B("VueNotificationMenuDemo",()=>{const l=c([{id:"dispatch",title:a("آمادهٔ تحویل به پیک"),message:a("سفارش ۱۰۲۴ بسته‌بندی شد."),isRead:!1},{id:"stock",title:a("موجودی کم است"),message:a("فقط ۸ حلقه چسب باقی مانده است."),isRead:!1}]),s=c(a("برای خواندن اعلان‌ها، منو را باز کنید."));return()=>h([t(Ce,{...C,items:l.value,onSelectItem:m=>{l.value=l.value.map(v=>v.id===m.id?{...v,isRead:!0}:v),s.value=m.message},onMarkAllRead:()=>{l.value=l.value.map(m=>({...m,isRead:!0})),s.value=a("همهٔ اعلان‌ها خوانده شدند.")}}),$(s.value)])},`<script setup lang="ts">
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
${r(C)}<\/script>
<template>
  <NotificationMenu${i()} :items="items" @select-item="mark" @mark-all-read="mark()" />
  <p role="status">{{ message }}</p>
</template>`),"global-search":B("VueGlobalSearchDemo",()=>{const l=c(""),s=c(!1),m=c(""),v=[{id:"box",label:a("جعبهٔ متوسط"),detail:a("انبار مرکزی")},{id:"tape",label:a("چسب بسته‌بندی"),detail:a("انبار کرج")}],w=T(()=>v.filter(M=>M.label.toLowerCase().includes(l.value.trim().toLowerCase())));return()=>h([t(Be,{...y,query:l.value,open:s.value,prompt:a("مثلاً «جعبه» یا «چسب» را جست‌وجو کنید."),"onUpdate:query":M=>{l.value=M},"onUpdate:open":M=>{s.value=M},groups:[{id:"inventory",label:a("کالاهای انبار"),results:w.value}],onSelectResult:M=>{m.value=`${a("انتخاب شد: ")}${M.result.label}`}}),$(m.value)])},`<script setup lang="ts">
import { computed, ref } from 'vue'
import { GlobalSearch } from '../baft-ui/vue'
const query = ref(''), open = ref(false), selected = ref('')
const inventory = [{ id: 'box', label: 'جعبهٔ متوسط', detail: 'انبار مرکزی' },
  { id: 'tape', label: 'چسب بسته‌بندی', detail: 'انبار کرج' }]
const results = computed(() => inventory.filter(item => item.label.toLowerCase().includes(query.value.trim().toLowerCase())))
${r(y)}<\/script>
<template>
  <GlobalSearch${i()} v-model:query="query" v-model:open="open" prompt="مثلاً «جعبه» یا «چسب» را جست‌وجو کنید." :groups="[{ id: 'inventory', label: 'کالاهای انبار', results }]"
    @select-result="selected = 'انتخاب شد: ' + $event.result.label" />
  <p role="status">{{ selected }}</p>
</template>`),"smart-guide-assistant":B("VueSmartGuideDemo",()=>{const l=[{title:a("سفارش را باز کنید"),description:a("از نمای سفارش‌ها یک سفارش را انتخاب کنید.")},{title:a("زمان ارسال را بررسی کنید"),description:a("زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.")}],s=c(0),m=c(""),v=c(""),w=T(()=>s.value?{...l[s.value-1],total:l.length,position:s.value}:void 0);return()=>t("div",{lang:d,dir:u,class:"vue-navigation-guide-demo"},[t("style",".vue-navigation-guide-demo .ui-nav > .ui-nav-panel { position: static; inline-size: 100%; max-block-size: none; margin-block-start: var(--ui-space-2); }"),t($e,{...o,welcome:a("راهنمای دو مرحله‌ای ارسال را امتحان کنید."),actions:[{id:"tour",label:a("شروع راهنمای ارسال")}],step:w.value,command:m.value,message:v.value,"onUpdate:command":M=>{m.value=M},onAction:()=>{s.value=1},onNextStep:()=>{s.value+=1},onEndTour:()=>{s.value=0,v.value=a("راهنمای ارسال پایان یافت.")},onSendCommand:M=>{v.value=`${a("فرمان نمونه دریافت شد: ")}${M}`,m.value=""}})])},`<script setup lang="ts">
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
${r(o)}<\/script>
<template>
  <SmartGuideAssistant${i()} v-model:command="command" :message="message" :actions="actions" :step="step"
    welcome="راهنمای دو مرحله‌ای ارسال را امتحان کنید."
    @action="position = 1" @next-step="position++" @end-tour="position = 0; message = 'راهنمای ارسال پایان یافت.'"
    @send-command="message = 'فرمان نمونه دریافت شد: ' + $event; command = ''" />
</template>`),"workspace-menu":B("VueWorkspaceMenuDemo",()=>{const l=c(!1),s=c("");return()=>h([t("label",[t("input",{type:"checkbox",class:"bf-choice",checked:l.value,onChange:m=>{l.value=m.target.checked}}),a(" دسترسی مدیریت انبار")]),t(Me,{allowed:l.value},{default:()=>x(a("مدیریت انبار"),()=>{s.value=a("میان‌بر مدیریت انبار انتخاب شد.")})}),$(s.value)])},`<script setup lang="ts">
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
</template>`),"theme-toggle":B("VueThemeToggleDemo",()=>{const l=c("system"),s=c(!1);let m;const v=()=>{s.value=m?.matches??!1};return K(()=>{m=window.matchMedia("(prefers-color-scheme: dark)"),v(),m.addEventListener("change",v)}),H(()=>m?.removeEventListener("change",v)),()=>t("div",{dir:u,lang:d,class:"ref-theme-sample","data-theme":l.value==="system"?s.value?"dark":"light":l.value},[t(z,{...p,modelValue:l.value,"onUpdate:modelValue":w=>{l.value=w}}),t("p",a("این انتخاب فقط در همین نمونه اعمال می‌شود."))])},`<script setup lang="ts">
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
${r(p)}<\/script>
<template>
  <div :data-theme="theme">
    <BaftThemeToggle${i()} v-model="mode" />
    <p>این انتخاب فقط در همین نمونه اعمال می‌شود.</p>
  </div>
</template>`),"app-shell":B("VueAppShellDemo",()=>{const l=c(D[0].href);return()=>t("div",{dir:u,lang:d,class:"vue-navigation-demo-shell",onClick:s=>{const m=s.target.closest(".bf-shell-side a");m&&(s.preventDefault(),!(s.ctrlKey||s.metaKey||s.altKey||s.shiftKey)&&(l.value=m.getAttribute("href")??l.value,s.currentTarget.querySelector("main")?.focus()))}},[t("style",".vue-navigation-demo-shell .bf-shell-layout { min-block-size: 15rem; }"),t(xe,{...b,groups:R,currentRoute:l.value,collapsibleNavigation:!0},{brand:()=>t("strong",a("میز عملیات ارسال")),toolbar:()=>t("span",a("انبار تهران")),default:()=>[t("h2",D.find(s=>s.href===l.value)?.label),t("p",l.value===D[0].href?a("۳ سفارش آمادهٔ تحویل به پیک است."):a("سفارش ۱۰۲۴ در صف ارسال است."))]})])},`<script setup lang="ts">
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
    <BaftAppShell${i()} :groups="groups" :current-route="current" collapsible-navigation>
      <template #brand><strong>میز عملیات ارسال</strong></template>
      <template #toolbar>انبار تهران</template>
      <h2>{{ pages.find(page => page.href === current)?.label }}</h2>
      <p>{{ current === pages[0].href ? '۳ سفارش آمادهٔ تحویل به پیک است.' : 'سفارش ۱۰۲۴ در صف ارسال است.' }}</p>
    </BaftAppShell>
  </div>
</template>`),"platform-admin-page-shell":B("VuePlatformAdminPageDemo",()=>{const l=c(2);return()=>h([t(Ae,{...L,title:a("فضاهای کاری"),description:a("فهرست فضاهای کاری پلتفرم")},{actions:()=>x(a("افزودن فضای نمونه"),()=>{l.value+=1}),default:()=>$(`${O.format(l.value)}${a(" فضای کاری در این نمونه")}`)})])},`<script setup lang="ts">
import { ref } from 'vue'
import { PlatformAdminPageShell } from '../baft-ui/vue'
const count = ref(2)
${r(L)}<\/script>
<template>
  <PlatformAdminPageShell${i()} title="فضاهای کاری" description="فهرست فضاهای کاری پلتفرم">
    <template #actions><button type="button" class="bf-button" data-variant="secondary" @click="count++">افزودن فضای نمونه</button></template>
    <p role="status">{{ count }} فضای کاری در این نمونه</p>
  </PlatformAdminPageShell>
</template>`)}});export{Ue as demos};
