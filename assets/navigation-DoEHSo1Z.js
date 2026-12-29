import{b as X,d as Z}from"./bilingual-pPIYdkgx.js";import{u as O}from"./ids-BkWgLYT0.js";import{d as I,h as t,r,m as ee,c as T,w as G,o as E,a as te,e as W,n as F,g as H}from"./runtime-core.esm-bundler-B-ubnvtg.js";import{x as q,ay as ae,az as U,aA as le,aB as ne,aC as oe,aD as ie,aE as se,aF as ue,aG as re,aH as ce,aI as K,aJ as de}from"./index-DLEJgOXt.js";import{d as me,n as fe,t as be}from"./keyboard-5gu3Pe09.js";import{c as Q}from"./runtime-dom.esm-bundler-grk9dm7P.js";import{w as _}from"./typed-slots-Cw9ZSx3P.js";const ve=I({name:"BaftTabs",inheritAttrs:!1,props:{idPrefix:String,tabs:{type:Array,required:!0},label:{type:String,default:"زبانه‌ها"},disabled:Boolean,selectedIndex:Number,defaultSelectedIndex:{type:Number,default:0},onSelectedIndexChange:Function},emits:{"update:selectedIndex":e=>!0},setup(e,{attrs:a,emit:c}){const{id:s,anchor:n}=O(),f=r(),g=r(e.defaultSelectedIndex),k=T(()=>e.tabs.flatMap((o,p)=>o.disabled?[]:[p])),C=T(()=>{const o=e.selectedIndex??g.value;return k.value.includes(o)?o:k.value[0]});function L(o){e.disabled||C.value===o||!k.value.includes(o)||(e.selectedIndex===void 0&&(g.value=o),c("update:selectedIndex",o),e.onSelectedIndexChange?.(o))}function y(o,p){if(o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const b=k.value;if(e.disabled||!b.includes(p))return;let M;if(o.key==="Home")M=b[0];else if(o.key==="End")M=b[b.length-1];else if(o.key==="ArrowLeft"||o.key==="ArrowRight"){const d=o.currentTarget,u=d.ownerDocument.defaultView?.getComputedStyle(d).direction==="rtl",h=o.key==="ArrowRight"!==u?1:-1;M=b[(b.indexOf(p)+h+b.length)%b.length]}else return;o.preventDefault(),f.value?.children.item(M)?.focus(),L(M)}return()=>{const o=e.idPrefix??s;return[t("div",ee(a,{...n,ref:f,class:"bf-tabs",role:"tablist","aria-label":e.label}),e.tabs.map((p,b)=>t("button",{key:b,type:"button",role:"tab",id:`${o}-tab-${b}`,"aria-controls":`${o}-panel-${b}`,"aria-selected":C.value===b,tabindex:!e.disabled&&C.value===b?0:-1,disabled:e.disabled||p.disabled,onClick:()=>L(b),onKeydown:M=>y(M,b)},p.label))),...e.tabs.map((p,b)=>t("div",{key:b,role:"tabpanel",id:`${o}-panel-${b}`,"aria-labelledby":`${o}-tab-${b}`,hidden:C.value!==b,tabindex:0},[p.content]))]}}}),pe=I({name:"BaftStepbar",props:{steps:{type:Array,required:!0},selectedIndex:{type:Number,required:!0},linear:{type:Boolean,default:!0},label:{type:String,default:"مراحل"},onSelectedIndexChange:Function},emits:{"update:selectedIndex":e=>!0},setup(e,{emit:a}){return()=>{const c=e.steps.findIndex(s=>!s.completed&&!s.disabled);return t("nav",{"aria-label":e.label},[t("ol",{class:"bf-stepbar"},e.steps.map((s,n)=>{const f=n===e.selectedIndex,g=s.disabled||e.linear&&n>e.selectedIndex&&c>=0&&n>c;return t("li",{key:n},[t("button",{type:"button","aria-current":f?"step":void 0,disabled:g,onClick:()=>{g||f||(a("update:selectedIndex",n),e.onSelectedIndexChange?.(n))}},[t("span",{"aria-hidden":"true"},`${n+1}. `),s.label])])}))])}}}),ge=I({name:"BaftBreadcrumb",props:{items:{type:Array,required:!0},label:{type:String,default:"مسیر صفحه"},separator:{type:String,default:"/"},clickableLastItem:Boolean,onItemClick:Function},setup(e){return()=>t("nav",{"aria-label":e.label},[t("ol",{class:"bf-breadcrumb"},e.items.map((a,c)=>{const s=c===e.items.length-1,n={"aria-current":s?"page":void 0};return t("li",{key:c},[c>0?t("span",{"aria-hidden":"true"},e.separator):null,a.link&&!a.disabled&&(!s||e.clickableLastItem)?t("a",{...n,href:a.link,onClick:f=>e.onItemClick?.(a,f)},a.label):t("span",n,a.label)])}))])}});function V(e,a=!1){return t("svg",{class:"bf-menu-icon",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false","data-fallback":a?"true":void 0},[t("path",{d:e})])}const he=I({name:"BaftMenuGroup",props:{group:{type:Object,required:!0},activeHref:String,icons:Boolean},setup(e,{slots:a}){const c=r(),s=e.group.defaultOpen!==!1||e.activeHref!==void 0;return G(()=>e.activeHref,n=>{n!==void 0&&c.value&&(c.value.open=!0)},{flush:"post"}),()=>t("details",{ref:c,class:"bf-menu-group",open:s},[t("summary",{class:"bf-menu-summary",title:e.icons?e.group.label:void 0},[t("span",{class:"bf-menu-label"},e.group.label),V(e.group.icon||q.folder,!e.group.icon),e.group.badge?t("span",{class:"bf-menu-badge"},e.group.badge):null]),a.default?.()])}}),j=I({name:"BaftMenu",props:{label:{type:String,required:!0},links:{type:Array,default:()=>[]},groups:{type:Array,default:()=>[]},orientation:{type:String,default:"vertical"},mode:{type:String,default:"open"},currentHref:String,sectionHref:String,hidden:Boolean,onLinkClick:Function},setup(e){const a=s=>t("ul",{class:"bf-menu-list"},s.map(n=>{const f=n.href===e.currentHref;return t("li",{key:n.href},[t("a",{class:"bf-menu-link",href:n.href,"aria-current":f?"page":void 0,"data-menu-section":!f&&n.href===e.sectionHref?"true":void 0,title:e.mode==="icons"?n.label:void 0,onClick:g=>e.onLinkClick?.(n,g)},[t("span",{class:"bf-menu-label"},n.label),V(n.icon||q.link,!n.icon),n.badge?t("span",{class:"bf-menu-badge"},n.badge):null])])})),c=s=>s.map(n=>t(he,{key:n.label,group:n,icons:e.mode==="icons",activeHref:ae(n,e.currentHref)?e.currentHref:void 0},{default:()=>[n.links.length?a(n.links):null,n.groups?.length?t("div",{class:"bf-menu-subgroups"},c(n.groups)):null]}));return()=>t("nav",{class:"bf-menu","aria-label":e.label,"data-orientation":e.orientation,"data-mode":e.mode,hidden:e.hidden||e.mode==="closed"},[e.links.length?a(e.links):null,...c(e.groups)])}});function P(){const e=r(),a=r();function c(s,n,f){return t("details",{ref:e,class:"ui-nav",onKeydown:g=>{e.value&&me(g,e.value)}},[t("summary",{ref:a},[s]),t("div",{class:["ui-nav-panel",n]},f)])}return{disclosure:c,summary:a}}const ye=I({name:"CartMenu",props:{items:{type:Array,default:()=>[]},total:{type:String,default:""},title:{type:String,default:"سبد خرید"},emptyLabel:{type:String,default:"سبد خرید خالی است"},removeLabel:{type:String,default:"حذف"},checkoutLabel:{type:String,default:"مشاهده سبد خرید"},onRemove:Function,onCheckout:Function},setup(e){const{disclosure:a,summary:c}=P();return()=>a(`${e.title} (${e.items.reduce((s,n)=>s+n.quantity,0)})`,"ui-nav-stack",e.items.length?[...e.items.map(s=>t("div",{key:s.id,class:"ui-nav-row"},[s.image?t("img",{src:s.image,alt:""}):null,t("span",[s.name,t("small",`${s.quantity} × ${s.price}`)]),t("button",{type:"button",disabled:!e.onRemove,"aria-label":`${e.removeLabel}: ${s.name}`,onClick:()=>{e.onRemove&&(c.value?.focus(),e.onRemove(s.id))}},e.removeLabel)])),t("footer",{class:"ui-nav-row"},[t("strong",e.total),t("button",{type:"button",disabled:!e.onCheckout,onClick:()=>e.onCheckout?.()},e.checkoutLabel)])]:[t("p",e.emptyLabel)])}}),ke=I({name:"QuickAccessMenu",props:{items:{type:Array,default:()=>[]},title:{type:String,default:"دسترسی سریع"},emptyLabel:{type:String,default:"میان‌بری وجود ندارد"},onAction:Function},setup(e){const{disclosure:a}=P();return()=>a(e.title,"ui-nav-shortcuts",e.items.length?e.items.map(c=>{const s=[c.icon?t("span",{"aria-hidden":"true"},`${c.icon} `):null,c.label];return c.href&&!c.disabled?t("a",{key:c.id,href:c.href},s):t("button",{key:c.id,type:"button",disabled:c.disabled||!e.onAction,onClick:()=>e.onAction?.(c)},s)}):[t("p",e.emptyLabel)])}}),Se=I({name:"NotificationMenu",props:{items:{type:Array,default:()=>[]},unreadCount:Number,loading:Boolean,title:{type:String,default:"اعلان‌ها"},markAllLabel:{type:String,default:"خواندن همه"},unreadLabel:{type:String,default:"خوانده نشده"},emptyLabel:{type:String,default:"اعلانی وجود ندارد"},loadingLabel:{type:String,default:"در حال بارگذاری…"},onSelectItem:Function,onMarkAllRead:Function},setup(e){const{disclosure:a,summary:c}=P();return()=>{const s=e.unreadCount??e.items.filter(n=>!n.isRead).length;return a([e.title,s>0?[" ",t("strong",s>99?"۹۹+":String(s))]:null],"ui-nav-stack",[s>0?t("button",{type:"button",disabled:!e.onMarkAllRead,onClick:()=>{e.onMarkAllRead&&(c.value?.focus(),e.onMarkAllRead())}},e.markAllLabel):null,...e.loading?[t("p",{role:"status"},e.loadingLabel)]:e.items.length?e.items.map(n=>t("button",{key:n.id,type:"button",class:"ui-nav-notice",disabled:!e.onSelectItem,onClick:()=>e.onSelectItem?.(n)},[n.workspaceName||n.time?t("small",[n.workspaceName,n.time].filter(Boolean).join(" ")):null,t("strong",n.title),n.isRead?null:t("small",e.unreadLabel),t("span",n.message)])):[t("p",e.emptyLabel)]])}}}),Le=I({name:"WorkspaceMenu",inheritAttrs:!1,props:{allowed:{type:Boolean,required:!0}},setup:(e,{slots:a})=>()=>e.allowed?a.default?.():null}),we=I({name:"GlobalSearch",props:{query:String,groups:{type:Array,default:()=>[]},loading:Boolean,open:{type:Boolean,default:void 0},label:{type:String,default:"جستجو"},prompt:{type:String,default:"نام محصول یا تأمین‌کننده را وارد کنید"},emptyLabel:{type:String,default:"نتیجه‌ای یافت نشد"},clearLabel:{type:String,default:"پاک کردن"},loadingLabel:{type:String,default:"در حال جستجو…"},onQueryChange:Function,onOpenChange:Function,onSelectResult:Function},emits:{"update:query":e=>!0,"update:open":e=>!0},setup(e,{emit:a}){const{id:c,anchor:s}=O(),n=`${c}-results`,f=r(),g=r();let k;E(()=>{g.value&&(k=be(g.value))}),te(()=>k?.dispose());const C=r(""),L=r(!0),y=T(()=>e.query??C.value),o=T(()=>e.open??L.value);function p(d){o.value!==d&&(e.open===void 0&&(L.value=d),a("update:open",d),e.onOpenChange?.(d))}function b(d){e.query===void 0&&(C.value=d),a("update:query",d),e.onQueryChange?.(d),p(!0),F(()=>{f.value&&f.value.value!==y.value&&(f.value.value=y.value)})}function M(d){fe(d,d.currentTarget,o.value,p)}return()=>t("section",{...s,ref:g,role:"search",class:"ui-nav","aria-label":e.label,onKeydown:M,onFocusout:d=>{k?.onBlur(d.relatedTarget,()=>p(!1))}},[t("div",{class:"ui-nav-row"},[W(t("input",{ref:f,type:"search","aria-label":e.label,"aria-controls":n,placeholder:e.label,onFocus:()=>p(!0),"onUpdate:modelValue":b}),[[Q,y.value]]),y.value?t("button",{type:"button",onClick:()=>{f.value?.focus(),b("")}},e.clearLabel):null]),t("div",{id:n,hidden:!o.value,class:o.value?"ui-nav-panel ui-nav-stack":void 0},o.value?e.loading?[t("p",{role:"status"},e.loadingLabel)]:y.value.trim()?e.groups.some(d=>d.results.length)?e.groups.filter(d=>d.results.length).map(d=>t("section",{key:d.id,class:"ui-nav-stack","aria-label":d.label},[t("strong",d.label),...d.results.map(u=>t("button",{key:u.id,type:"button",disabled:!e.onSelectResult,onClick:()=>{f.value?.focus(),e.onSelectResult?.({groupId:d.id,result:u})}},[u.label,u.detail||u.value?t("small",[u.detail,u.value].filter(Boolean).join(" ")):null]))])):[t("p",{role:"status"},e.emptyLabel)]:[t("p",e.prompt)]:[])])}}),Ce=I({name:"SmartGuideAssistant",props:{open:{type:Boolean,default:void 0},title:{type:String,default:"راهنما"},welcome:String,message:String,actions:{type:Array,default:()=>[]},step:Object,command:String,voiceEnabled:Boolean,listening:Boolean,closeLabel:{type:String,default:"بستن"},nextLabel:{type:String,default:"مرحله بعد"},finishLabel:{type:String,default:"پایان"},commandLabel:{type:String,default:"فرمان دستیار"},sendLabel:{type:String,default:"ارسال"},voiceLabel:{type:String,default:"فرمان صوتی"},onOpenChange:Function,onDismissWelcome:Function,onAction:Function,onNextStep:Function,onEndTour:Function,onCommandChange:Function,onSendCommand:Function,onVoiceToggle:Function},emits:{"update:open":e=>!0,"update:command":e=>!0},setup(e,{emit:a}){const{id:c,anchor:s}=O(),n=`${c}-guide`,f=r(!1),g=r(""),k=r(!1),C=r(),L=r(),y=r(),o=T(()=>e.open??f.value),p=T(()=>e.command??g.value);function b(u){e.open===void 0&&(f.value=u),a("update:open",u),e.onOpenChange?.(u),u||C.value?.focus()}function M(u){e.command===void 0&&(g.value=u),a("update:command",u),e.onCommandChange?.(u),F(()=>{L.value&&L.value.value!==p.value&&(L.value.value=p.value)})}function d(u,h){if(!h)return;const x=u.currentTarget,$=x.ownerDocument.activeElement===x;h(),$&&F(()=>{o.value&&(!x.isConnected||x.disabled)&&x.ownerDocument.activeElement===x.ownerDocument.body&&(y.value?.querySelector(":scope > section button:not(:disabled), :scope > button:not(:disabled)")??L.value)?.focus()})}return()=>t("div",{...s,class:"ui-nav ui-nav-guide",onKeydown:u=>{u.key!=="Escape"||u.defaultPrevented||u.isComposing||!o.value||(u.preventDefault(),b(!1))}},[t("button",{ref:C,type:"button","aria-controls":n,"aria-expanded":o.value,onClick:()=>b(!o.value)},e.title),!o.value&&e.welcome&&!k.value?t("aside",{class:"ui-nav-panel"},[t("p",e.welcome),t("button",{type:"button",onClick:()=>{k.value=!0,e.onDismissWelcome?.(),C.value?.focus()}},e.closeLabel)]):null,t("section",{ref:y,id:n,hidden:!o.value,class:o.value?"ui-nav-panel ui-nav-stack":void 0,"aria-label":e.title},o.value?[t("header",{class:"ui-nav-row"},[t("strong",e.title),t("button",{type:"button",onClick:()=>b(!1)},e.closeLabel)]),e.message?t("p",{role:"status"},e.message):null,e.step?t("section",{"aria-live":"polite"},[t("small",`${e.step.position} / ${e.step.total}`),t("strong",e.step.title),t("p",e.step.description),t("div",{class:"ui-nav-row"},[e.step.position<e.step.total?t("button",{type:"button",disabled:!e.onNextStep,onClick:u=>d(u,e.onNextStep)},e.nextLabel):null,t("button",{type:"button",disabled:!e.onEndTour,onClick:u=>d(u,e.onEndTour)},e.finishLabel)])]):e.actions.map(u=>t("button",{key:u.id,type:"button",disabled:!e.onAction,onClick:h=>d(h,()=>e.onAction?.(u))},[u.label,u.description?t("small",u.description):null])),t("form",{class:"ui-nav-row",onSubmit:u=>{u.preventDefault();const h=p.value.trim();h&&e.onSendCommand&&(L.value?.focus(),e.onSendCommand(h))}},[W(t("input",{ref:L,"aria-label":e.commandLabel,placeholder:e.commandLabel,"onUpdate:modelValue":M}),[[Q,p.value]]),e.voiceEnabled&&e.onVoiceToggle?t("button",{type:"button","aria-pressed":e.listening,onClick:()=>e.onVoiceToggle?.()},e.voiceLabel):null,t("button",{type:"submit",disabled:!p.value.trim()||!e.onSendCommand},e.sendLabel)])]:[])])}}),z=I({name:"BaftThemeToggle",props:{modelValue:String,defaultValue:{type:String,default:"light"},label:{type:String,default:"حالت نمایش"},labels:{type:Object,default:()=>U},onValueChange:Function,iconsOnly:Boolean,disabled:Boolean},emits:{"update:modelValue":e=>!0},setup(e,{emit:a}){const{id:c,anchor:s}=O(),n=r(e.defaultValue);return()=>t("div",{...s,class:"bf-theme-toggle",role:"radiogroup","aria-label":e.label,"data-icons-only":e.iconsOnly?"true":void 0},le.map(f=>t("label",{key:f,class:"bf-theme-option",title:e.iconsOnly?e.labels[f]:void 0},[t("input",{type:"radio",name:c,value:f,checked:(e.modelValue??n.value)===f,disabled:e.disabled,onChange:()=>{e.modelValue===void 0&&(n.value=f),a("update:modelValue",f),e.onValueChange?.(f)}}),t("span",{class:"bf-theme-segment"},[t("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},[t("path",{d:ne[f]})]),t("span",{class:"bf-theme-label"},e.labels[f])])])))}}),Me=_()(I({name:"BaftAppShell",props:{groups:{type:Array,default:()=>[]},currentRoute:String,palette:String,theme:String,onThemeChange:Function,loading:Boolean,showSplash:Boolean,collapsibleNavigation:Boolean,navigationModeLabels:{type:Object,default:()=>oe},navigationLabel:{type:String,default:"ناوبری"},themeLabel:{type:String,default:"حالت نمایش"},themeModeLabels:{type:Object,default:()=>U},loadingLabel:{type:String,default:"در حال بارگذاری"},skipLabel:{type:String,default:"رفتن به محتوا"}},emits:{"update:theme":e=>!0},setup(e,{slots:a,emit:c}){const{id:s,anchor:n}=O(),f=`${s}-nav`,g=`${s}-main`,k=r(),C=r(),L=r(),y=r(!1),o=r(!1),p=r("open"),b=r(!1),M=r("light"),d=T(()=>e.theme??M.value),u=r(!1),h=T(()=>de(d.value,u.value)),x=T(()=>e.collapsibleNavigation?y.value?o.value?b.value?"icons":"open":"closed":p.value:"open");let $,B;const D=()=>{y.value=$?.matches??!1};E(()=>{$=k.value?.ownerDocument.defaultView?.matchMedia?.(ie),$&&(D(),$.addEventListener("change",D));const A=k.value?.ownerDocument.defaultView?.matchMedia?.(se),l=()=>{u.value=A?.matches??!1};l(),B=ue(A,l)}),H(()=>{$?.removeEventListener("change",D),B?.()}),G(()=>e.currentRoute,()=>{o.value&&y.value&&L.value?.contains(L.value.ownerDocument.activeElement)&&C.value?.focus(),o.value=!1});function R(A){!y.value||!o.value||(o.value=!1,A?.focus())}function N(A){e.theme===void 0&&(M.value=A),c("update:theme",A),e.onThemeChange?.(A)}return()=>{const A=re[p.value],l=e.navigationModeLabels[A],i=e.navigationModeLabels.icons;return t("div",{...n,class:"bf-shell","data-palette":e.palette,"data-theme":h.value},[e.showSplash?t("div",{class:"bf-shell-splash",role:"status"},a.splash?a.splash():e.loadingLabel):null,t("div",{class:"bf-shell-layout",hidden:e.showSplash},[t("a",{class:"bf-shell-skip bf-skip-link",href:`#${g}`,onClick:m=>ce(m,k.value)},e.skipLabel),t("header",{class:"bf-shell-header"},[e.collapsibleNavigation&&e.groups.length?t("button",{type:"button",class:"bf-shell-mode bf-shell-mode-desktop","aria-controls":f,"aria-expanded":p.value!=="closed","aria-label":l,title:l,onClick:()=>{p.value=A}},[V(K[A])]):null,a.brand?.(),a.toolbar?.(),t("div",{class:"bf-shell-actions"},[a.notifications?.(),a.accountActions?.(),t(z,{class:"bf-shell-theme",iconsOnly:!0,label:e.themeLabel,labels:e.themeModeLabels,modelValue:d.value,onValueChange:N})])]),e.loading?t("progress",{class:"bf-shell-progress","aria-label":e.loadingLabel}):null,e.groups.length?t("aside",{ref:L,class:"bf-shell-side","data-mode":x.value,hidden:!y.value&&x.value==="closed",onKeydown:m=>{m.key!=="Escape"||m.defaultPrevented||!y.value||!o.value||(m.preventDefault(),R(C.value))}},[t("div",{class:"bf-shell-mobile-controls"},[t("button",{ref:C,type:"button",class:"bf-shell-toggle","aria-controls":f,"aria-expanded":o.value,onClick:()=>{o.value=!o.value}},[e.collapsibleNavigation?V(q.menu):null,t("span",e.navigationLabel)]),e.collapsibleNavigation&&o.value?t("button",{type:"button",class:"bf-shell-mode bf-shell-mode-mobile","aria-controls":f,"aria-pressed":b.value,"aria-label":i,title:i,onClick:()=>{b.value=!b.value}},[V(K.icons)]):null]),t(j,{id:f,label:e.navigationLabel,"data-expanded":String(o.value),mode:x.value,hidden:y.value&&!o.value,groups:e.groups,currentHref:e.currentRoute,onLinkClick:(m,v)=>{v.button===0&&!v.defaultPrevented&&!v.ctrlKey&&!v.metaKey&&!v.shiftKey&&!v.altKey&&R(k.value)}})]):null,t("main",{ref:k,class:"bf-shell-main",id:g,tabindex:-1,"aria-busy":e.loading},a.default?.())])])}}})),Be=_()(I({name:"PlatformAdminPageShell",props:{title:{type:String,required:!0},eyebrow:{type:String,default:"مدیریت پلتفرم"},description:String,showHeader:{type:Boolean,default:!0}},setup:(e,{slots:a})=>()=>t("section",{class:"baft-pattern-admin"},[e.showHeader?t("header",[a.icon?t("span",{"aria-hidden":"true"},a.icon()):null,t("div",[t("h1",e.title),e.eyebrow?t("small",e.eyebrow):null,e.description?t("p",e.description):null]),t("div",{class:"baft-admin-actions"},a.actions?.())]):null,a.default?.()])})),$e={"نمای کلی":"Overview",سفارش‌ها:"Orders","۳":"3","عملیات انبار":"Warehouse operations"," تومان":" tomans","ارسال امروز":"Shipping today","۳ بسته آمادهٔ تحویل به پیک است.":"Three packages are ready for courier pickup.","ارسال فردا":"Shipping tomorrow","۲ سفارش در صف بسته‌بندی است.":"Two orders are waiting to be packed.",بایگانی:"Archive","ثبت سفارش":"Place order",بازبینی:"Review",ارسال:"Ship","مرحلهٔ جاری: ":"Current step: ","تأیید بازبینی":"Approve review","پروندهٔ ۱۰۲۴":"Case 1024",انبار:"Warehouse","مقصد نمونه: ":"Demo destination: ",پیگیری:"Tracking","نمایش منو":"Menu display","متن و آیکن":"Text and icons","فقط آیکن":"Icons only",بسته:"Closed","ناوبری انبار":"Warehouse navigation","جعبهٔ متوسط":"Medium box","چسب بسته‌بندی":"Packing tape","برای دیدن اقلام، سبد خرید را باز کنید.":"Open the cart to see its items.","کالا از سبد حذف شد.":"Item removed from the cart.","جمع سبد نمونه: ":"Sample cart total: ","بازنشانی سبد":"Reset cart","سبد به حالت اولیه برگشت.":"Cart reset.","میان‌برهای انبار را باز کنید.":"Open the warehouse shortcuts.","به‌روزرسانی وضعیت":"Refresh status","گزارش ماهانه":"Monthly report","«":"“","» در نمونه اجرا شد.":"” ran in this example.","آمادهٔ تحویل به پیک":"Ready for courier pickup","سفارش ۱۰۲۴ بسته‌بندی شد.":"Order 1024 has been packed.","موجودی کم است":"Low stock","فقط ۸ حلقه چسب باقی مانده است.":"Only eight rolls of tape remain.","برای خواندن اعلان‌ها، منو را باز کنید.":"Open the menu to read notifications.","همهٔ اعلان‌ها خوانده شدند.":"All notifications marked as read.","انبار مرکزی":"Central Warehouse","انبار کرج":"Karaj Warehouse","مثلاً «جعبه» یا «چسب» را جست‌وجو کنید.":"Try searching for “box” or “tape”.","کالاهای انبار":"Warehouse inventory","انتخاب شد: ":"Selected: ","سفارش را باز کنید":"Open an order","از نمای سفارش‌ها یک سفارش را انتخاب کنید.":"Select an order from the Orders view.","زمان ارسال را بررسی کنید":"Check the shipping time","زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.":"Find the courier pickup time in the order summary.","راهنمای دو مرحله‌ای ارسال را امتحان کنید.":"Try the two-step shipping tour.","شروع راهنمای ارسال":"Start shipping tour","راهنمای ارسال پایان یافت.":"Shipping tour ended.","فرمان نمونه دریافت شد: ":"Sample command received: "," دسترسی مدیریت انبار":" Warehouse admin access","مدیریت انبار":"Warehouse administration","میان‌بر مدیریت انبار انتخاب شد.":"Warehouse admin shortcut selected.","این انتخاب فقط در همین نمونه اعمال می‌شود.":"Your choice applies only to this example.","میز عملیات ارسال":"Shipping workspace","انبار تهران":"Tehran Warehouse","۳ سفارش آمادهٔ تحویل به پیک است.":"Three orders are ready for courier pickup.","سفارش ۱۰۲۴ در صف ارسال است.":"Order 1024 is queued for shipping.","فضاهای کاری":"Workspaces","فهرست فضاهای کاری پلتفرم":"Platform workspace list","افزودن فضای نمونه":"Add a sample workspace"," فضای کاری در این نمونه":" workspaces in this example"},Ve=X(e=>{const{t:a,lang:c,dir:s}=Z(e,$e),n=e?{label:"Shipping schedule"}:{},f=e?{label:"Order steps"}:{},g=e?{label:"Breadcrumbs"}:{},k=e?{title:"Cart",emptyLabel:"Your cart is empty",removeLabel:"Remove",checkoutLabel:"View cart"}:{},C=e?{title:"Quick access",emptyLabel:"No shortcuts"}:{},L=e?{title:"Notifications",markAllLabel:"Mark all as read",unreadLabel:"Unread",emptyLabel:"No notifications",loadingLabel:"Loading…"}:{},y=e?{label:"Search",emptyLabel:"No results found",clearLabel:"Clear search",loadingLabel:"Searching…"}:{},o=e?{title:"Guide",closeLabel:"Close",nextLabel:"Next step",finishLabel:"Finish",commandLabel:"Assistant command",sendLabel:"Send"}:{},p=e?{label:"Appearance",labels:{light:"Light",dark:"Dark",system:"System"}}:{},b=e?{navigationLabel:"Navigation",navigationModeLabels:{open:"Open navigation",icons:"Show navigation icons only",closed:"Close navigation"},themeLabel:"Appearance",themeModeLabels:{light:"Light",dark:"Dark",system:"System"},skipLabel:"Skip to content"}:{},M=e?{eyebrow:"Platform administration"}:{},d=l=>e?`const labels = ${JSON.stringify(l,null,2)}
`:"",u=()=>e?' v-bind="labels"':"",h=l=>t("div",{lang:c,dir:s},l),x=(l,i)=>t("button",{type:"button",onClick:i},l),$=l=>t("p",{role:"status"},l);function B(l,i,m){const S=m.replace("from '../baft-ui/vue'",`from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'`).replace(/<template>\n([\s\S]*?)\n<\/template>/,(w,J)=>`<template>
  <div lang="${c}" dir="${s}">
${J.split(`
`).map(Y=>`  ${Y}`).join(`
`)}
  </div>
</template>`);return{component:I({name:l,setup:i}),code:a(S)}}const D=[{href:"#vue-nav-home",label:a("نمای کلی"),icon:q.home},{href:"#vue-nav-orders",label:a("سفارش‌ها"),icon:q.list,badge:a("۳")}],R=[{label:a("عملیات انبار"),links:D}],N=new Intl.NumberFormat(e?"en-US":"fa-IR"),A=l=>`${N.format(l)}${a(" تومان")}`;return{tabs:B("VueTabsDemo",()=>{const l=r(0),i=[{label:a("ارسال امروز"),content:t("p",a("۳ بسته آمادهٔ تحویل به پیک است."))},{label:a("ارسال فردا"),content:t("p",a("۲ سفارش در صف بسته‌بندی است."))},{label:a("بایگانی"),disabled:!0}];return()=>h([t(ve,{...n,tabs:i,selectedIndex:l.value,"onUpdate:selectedIndex":m=>{l.value=m}})])},`<script setup lang="ts">
import { ref } from 'vue'
import { BaftTabs } from '../baft-ui/vue'
const selected = ref(0)
const tabs = [{ label: 'ارسال امروز', content: '۳ بسته آمادهٔ تحویل به پیک است.' },
  { label: 'ارسال فردا', content: '۲ سفارش در صف بسته‌بندی است.' }, { label: 'بایگانی', disabled: true }]
${d(n)}<\/script>
<template>
  <BaftTabs${u()} v-model:selected-index="selected" :tabs="tabs" />
</template>`),stepbar:B("VueStepbarDemo",()=>{const l=r(0),i=r(1),m=[a("ثبت سفارش"),a("بازبینی"),a("ارسال")],v=T(()=>m.map((S,w)=>({label:S,completed:w<i.value})));return()=>h([t(pe,{...f,steps:v.value,selectedIndex:l.value,"onUpdate:selectedIndex":S=>{l.value=S}}),$(`${a("مرحلهٔ جاری: ")}${m[l.value]}`),l.value===1&&i.value<2?x(a("تأیید بازبینی"),()=>{i.value=2}):null])},`<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaftStepbar } from '../baft-ui/vue'
const selected = ref(0), reviewed = ref(false)
const steps = computed(() => [{ label: 'ثبت سفارش', completed: true },
  { label: 'بازبینی', completed: reviewed.value }, { label: 'ارسال' }])
${d(f)}<\/script>
<template>
  <BaftStepbar${u()} v-model:selected-index="selected" :steps="steps" />
  <p role="status">مرحلهٔ جاری: {{ steps[selected]?.label }}</p>
  <button v-if="selected === 1 && !reviewed" type="button" @click="reviewed = true">تأیید بازبینی</button>
</template>`),breadcrumb:B("VueBreadcrumbDemo",()=>{const l=r(a("پروندهٔ ۱۰۲۴")),i=[{label:a("انبار"),link:"#vue-warehouse"},{label:a("سفارش‌ها"),link:"#vue-order-list"},{label:a("پروندهٔ ۱۰۲۴")}];return()=>h([t(ge,{...g,items:i,onItemClick:(m,v)=>{v.preventDefault(),l.value=m.label}}),$(`${a("مقصد نمونه: ")}${l.value}`)])},`<script setup lang="ts">
import { ref } from 'vue'
import { BaftBreadcrumb, type BaftBreadcrumbItem } from '../baft-ui/vue'
const destination = ref('پروندهٔ ۱۰۲۴')
const items = [{ label: 'انبار', link: '#warehouse' }, { label: 'سفارش‌ها', link: '#orders' }, { label: destination.value }]
function follow(item: BaftBreadcrumbItem, event: MouseEvent) {
  event.preventDefault()
  destination.value = item.label
}
${d(g)}<\/script>
<template>
  <BaftBreadcrumb${u()} :items="items" @item-click="follow" />
  <p role="status">مقصد نمونه: {{ destination }}</p>
</template>`),menu:B("VueMenuDemo",()=>{const l=r("open"),i=r(D[0].href),m=[{...R[0],links:[D[0]],groups:[{label:a("پیگیری"),icon:q.list,defaultOpen:!1,links:[D[1]]}]}];return()=>h([t("label",[a("نمایش منو: "),t("select",{value:l.value,onChange:v=>{l.value=v.target.value}},[t("option",{value:"open"},a("متن و آیکن")),t("option",{value:"icons"},a("فقط آیکن")),t("option",{value:"closed"},a("بسته"))])]),t(j,{label:a("ناوبری انبار"),groups:m,mode:l.value,currentHref:i.value,onLinkClick:(v,S)=>{S.preventDefault(),i.value=v.href}})])},`<script setup lang="ts">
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
    <select v-model="mode"><option value="open">متن و آیکن</option><option value="icons">فقط آیکن</option><option value="closed">بسته</option></select>
  </label>
  <BaftMenu label="ناوبری انبار" :groups="groups" :mode="mode" :current-href="current" @link-click="follow" />
</template>`),"cart-menu":B("VueCartMenuDemo",()=>{const l=[{id:"box",name:a("جعبهٔ متوسط"),quantity:2,amount:85e3},{id:"tape",name:a("چسب بسته‌بندی"),quantity:1,amount:6e4}],i=r(l),m=r(a("برای دیدن اقلام، سبد خرید را باز کنید.")),v=T(()=>A(i.value.reduce((S,w)=>S+w.quantity*w.amount,0)));return()=>h([t(ye,{...k,items:i.value.map(S=>({...S,price:A(S.amount)})),total:v.value,onRemove:S=>{i.value=i.value.filter(w=>w.id!==S),m.value=a("کالا از سبد حذف شد.")},onCheckout:()=>{m.value=`${a("جمع سبد نمونه: ")}${v.value}`}}),$(m.value),x(a("بازنشانی سبد"),()=>{i.value=l,m.value=a("سبد به حالت اولیه برگشت.")})])},`<script setup lang="ts">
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
${d(k)}<\/script>
<template>
  <CartMenu${u()} :items="cartItems" :total="total" @remove="remove" @checkout="message = 'جمع سبد نمونه: ' + total" />
  <p role="status">{{ message }}</p>
  <button type="button" @click="reset">بازنشانی سبد</button>
</template>`),"quick-access-menu":B("VueQuickAccessDemo",()=>{const l=r(a("میان‌برهای انبار را باز کنید."));return()=>h([t(ke,{...C,items:[{id:"refresh",label:a("به‌روزرسانی وضعیت")},{id:"reports",label:a("گزارش ماهانه"),disabled:!0}],onAction:i=>{l.value=`${a("«")}${i.label}${a("» در نمونه اجرا شد.")}`}}),$(l.value)])},`<script setup lang="ts">
import { ref } from 'vue'
import { QuickAccessMenu } from '../baft-ui/vue'
const message = ref('میان‌برهای انبار را باز کنید.')
const items = [{ id: 'refresh', label: 'به‌روزرسانی وضعیت' }, { id: 'reports', label: 'گزارش ماهانه', disabled: true }]
${d(C)}<\/script>
<template>
  <QuickAccessMenu${u()} :items="items" @action="message = '«' + $event.label + '» در نمونه اجرا شد.'" />
  <p role="status">{{ message }}</p>
</template>`),"notification-menu":B("VueNotificationMenuDemo",()=>{const l=r([{id:"dispatch",title:a("آمادهٔ تحویل به پیک"),message:a("سفارش ۱۰۲۴ بسته‌بندی شد."),isRead:!1},{id:"stock",title:a("موجودی کم است"),message:a("فقط ۸ حلقه چسب باقی مانده است."),isRead:!1}]),i=r(a("برای خواندن اعلان‌ها، منو را باز کنید."));return()=>h([t(Se,{...L,items:l.value,onSelectItem:m=>{l.value=l.value.map(v=>v.id===m.id?{...v,isRead:!0}:v),i.value=m.message},onMarkAllRead:()=>{l.value=l.value.map(m=>({...m,isRead:!0})),i.value=a("همهٔ اعلان‌ها خوانده شدند.")}}),$(i.value)])},`<script setup lang="ts">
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
${d(L)}<\/script>
<template>
  <NotificationMenu${u()} :items="items" @select-item="mark" @mark-all-read="mark()" />
  <p role="status">{{ message }}</p>
</template>`),"global-search":B("VueGlobalSearchDemo",()=>{const l=r(""),i=r(!1),m=r(""),v=[{id:"box",label:a("جعبهٔ متوسط"),detail:a("انبار مرکزی")},{id:"tape",label:a("چسب بسته‌بندی"),detail:a("انبار کرج")}],S=T(()=>v.filter(w=>w.label.toLowerCase().includes(l.value.trim().toLowerCase())));return()=>h([t(we,{...y,query:l.value,open:i.value,prompt:a("مثلاً «جعبه» یا «چسب» را جست‌وجو کنید."),"onUpdate:query":w=>{l.value=w},"onUpdate:open":w=>{i.value=w},groups:[{id:"inventory",label:a("کالاهای انبار"),results:S.value}],onSelectResult:w=>{m.value=`${a("انتخاب شد: ")}${w.result.label}`}}),$(m.value)])},`<script setup lang="ts">
import { computed, ref } from 'vue'
import { GlobalSearch } from '../baft-ui/vue'
const query = ref(''), open = ref(false), selected = ref('')
const inventory = [{ id: 'box', label: 'جعبهٔ متوسط', detail: 'انبار مرکزی' },
  { id: 'tape', label: 'چسب بسته‌بندی', detail: 'انبار کرج' }]
const results = computed(() => inventory.filter(item => item.label.toLowerCase().includes(query.value.trim().toLowerCase())))
${d(y)}<\/script>
<template>
  <GlobalSearch${u()} v-model:query="query" v-model:open="open" prompt="مثلاً «جعبه» یا «چسب» را جست‌وجو کنید." :groups="[{ id: 'inventory', label: 'کالاهای انبار', results }]"
    @select-result="selected = 'انتخاب شد: ' + $event.result.label" />
  <p role="status">{{ selected }}</p>
</template>`),"smart-guide-assistant":B("VueSmartGuideDemo",()=>{const l=[{title:a("سفارش را باز کنید"),description:a("از نمای سفارش‌ها یک سفارش را انتخاب کنید.")},{title:a("زمان ارسال را بررسی کنید"),description:a("زمان تحویل به پیک را در خلاصهٔ سفارش ببینید.")}],i=r(0),m=r(""),v=r(""),S=T(()=>i.value?{...l[i.value-1],total:l.length,position:i.value}:void 0);return()=>t("div",{lang:c,dir:s,class:"vue-navigation-guide-demo"},[t("style",".vue-navigation-guide-demo .ui-nav > .ui-nav-panel { position: static; inline-size: 100%; max-block-size: none; margin-block-start: var(--ui-space-2); }"),t(Ce,{...o,welcome:a("راهنمای دو مرحله‌ای ارسال را امتحان کنید."),actions:[{id:"tour",label:a("شروع راهنمای ارسال")}],step:S.value,command:m.value,message:v.value,"onUpdate:command":w=>{m.value=w},onAction:()=>{i.value=1},onNextStep:()=>{i.value+=1},onEndTour:()=>{i.value=0,v.value=a("راهنمای ارسال پایان یافت.")},onSendCommand:w=>{v.value=`${a("فرمان نمونه دریافت شد: ")}${w}`,m.value=""}})])},`<script setup lang="ts">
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
${d(o)}<\/script>
<template>
  <SmartGuideAssistant${u()} v-model:command="command" :message="message" :actions="actions" :step="step"
    welcome="راهنمای دو مرحله‌ای ارسال را امتحان کنید."
    @action="position = 1" @next-step="position++" @end-tour="position = 0; message = 'راهنمای ارسال پایان یافت.'"
    @send-command="message = 'فرمان نمونه دریافت شد: ' + $event; command = ''" />
</template>`),"workspace-menu":B("VueWorkspaceMenuDemo",()=>{const l=r(!1),i=r("");return()=>h([t("label",[t("input",{type:"checkbox",checked:l.value,onChange:m=>{l.value=m.target.checked}}),a(" دسترسی مدیریت انبار")]),t(Le,{allowed:l.value},{default:()=>x(a("مدیریت انبار"),()=>{i.value=a("میان‌بر مدیریت انبار انتخاب شد.")})}),$(i.value)])},`<script setup lang="ts">
import { ref } from 'vue'
import { WorkspaceMenu } from '../baft-ui/vue'
const allowed = ref(false), message = ref('')
<\/script>
<template>
  <label><input type="checkbox" v-model="allowed" /> دسترسی مدیریت انبار</label>
  <WorkspaceMenu :allowed="allowed">
    <button type="button" @click="message = 'میان‌بر مدیریت انبار انتخاب شد.'">مدیریت انبار</button>
  </WorkspaceMenu>
  <p role="status">{{ message }}</p>
</template>`),"theme-toggle":B("VueThemeToggleDemo",()=>{const l=r("system"),i=r(!1);let m;const v=()=>{i.value=m?.matches??!1};return E(()=>{m=window.matchMedia("(prefers-color-scheme: dark)"),v(),m.addEventListener("change",v)}),H(()=>m?.removeEventListener("change",v)),()=>t("div",{dir:s,lang:c,class:"ref-theme-sample","data-theme":l.value==="system"?i.value?"dark":"light":l.value},[t(z,{...p,modelValue:l.value,"onUpdate:modelValue":S=>{l.value=S}}),t("p",a("این انتخاب فقط در همین نمونه اعمال می‌شود."))])},`<script setup lang="ts">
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
${d(p)}<\/script>
<template>
  <div :data-theme="theme">
    <BaftThemeToggle${u()} v-model="mode" />
    <p>این انتخاب فقط در همین نمونه اعمال می‌شود.</p>
  </div>
</template>`),"app-shell":B("VueAppShellDemo",()=>{const l=r(D[0].href);return()=>t("div",{dir:s,lang:c,class:"vue-navigation-demo-shell",onClick:i=>{const m=i.target.closest(".bf-shell-side a");m&&(i.preventDefault(),!(i.ctrlKey||i.metaKey||i.altKey||i.shiftKey)&&(l.value=m.getAttribute("href")??l.value,i.currentTarget.querySelector("main")?.focus()))}},[t("style",".vue-navigation-demo-shell .bf-shell-layout { min-block-size: 15rem; }"),t(Me,{...b,groups:R,currentRoute:l.value,collapsibleNavigation:!0},{brand:()=>t("strong",a("میز عملیات ارسال")),toolbar:()=>t("span",a("انبار تهران")),default:()=>[t("h2",D.find(i=>i.href===l.value)?.label),t("p",l.value===D[0].href?a("۳ سفارش آمادهٔ تحویل به پیک است."):a("سفارش ۱۰۲۴ در صف ارسال است."))]})])},`<script setup lang="ts">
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
${d(b)}<\/script>
<template>
  <div @click="follow">
    <BaftAppShell${u()} :groups="groups" :current-route="current" collapsible-navigation>
      <template #brand><strong>میز عملیات ارسال</strong></template>
      <template #toolbar>انبار تهران</template>
      <h2>{{ pages.find(page => page.href === current)?.label }}</h2>
      <p>{{ current === pages[0].href ? '۳ سفارش آمادهٔ تحویل به پیک است.' : 'سفارش ۱۰۲۴ در صف ارسال است.' }}</p>
    </BaftAppShell>
  </div>
</template>`),"platform-admin-page-shell":B("VuePlatformAdminPageDemo",()=>{const l=r(2);return()=>h([t(Be,{...M,title:a("فضاهای کاری"),description:a("فهرست فضاهای کاری پلتفرم")},{actions:()=>x(a("افزودن فضای نمونه"),()=>{l.value+=1}),default:()=>$(`${N.format(l.value)}${a(" فضای کاری در این نمونه")}`)})])},`<script setup lang="ts">
import { ref } from 'vue'
import { PlatformAdminPageShell } from '../baft-ui/vue'
const count = ref(2)
${d(M)}<\/script>
<template>
  <PlatformAdminPageShell${u()} title="فضاهای کاری" description="فهرست فضاهای کاری پلتفرم">
    <template #actions><button type="button" @click="count++">افزودن فضای نمونه</button></template>
    <p role="status">{{ count }} فضای کاری در این نمونه</p>
  </PlatformAdminPageShell>
</template>`)}});export{Ve as demos};
