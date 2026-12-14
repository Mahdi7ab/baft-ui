import{i as N,aI as pe,s as O,J as k,l as D,v as M,b as me,aJ as ve,e as B,f as Ce,c as fe,aK as ge,N as Y,O as w,h as a,k as d,m as s,o as m,n as C,Z as T,a5 as ee,L as _e,R as q,p as u,t as c,u as v,q as z,H as _,_ as S,r as h,M as he,w as be,x as ke,a as we,y as ye,z as xe,F as r,G as A,aL as te,aM as P,T as Ae,$ as x,X as ne,W as De,aN as Me,a0 as ie,a1 as j,Y as H,P as f,Q as g,U as V,S as Q,aO as Fe,aP as Oe,E as I,A as F,aQ as Pe,B as E,a2 as Te}from"./_dom_renderer-chunk-B3N5YBgk.js";import{b,d as J,f as oe,U as ue,m as re}from"./exact-amount.directive-Bogp8PAh.js";const Se={home:["Home","خانه",b.home],"my-drive":["My Drive","درایو من",b.folder],computers:["Computers","رایانه‌ها",b.display],shared:["Shared with me","هم‌رسانی‌شده با من","M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-10-4a4 4 0 1 0 0-8 4 4 0 0 0 0 8m7-8a4 4 0 0 1 0 8"],recent:["Recent","اخیر",b.clock],starred:["Starred","ستاره‌دار",b.star],spam:["Spam","هرزنامه",b.warning],trash:["Trash","زباله‌دان","M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7"],storage:["Storage","فضای ذخیره‌سازی","M4 13l3-8h10l3 8v6H4zm0 0h16m-12 3h.01"]},ae=(i="home")=>i==="home"?"#/drive":`#/drive/${i}`,We=i=>`${ae(i.location==="computer"?"computers":"my-drive")}/${i.id}`,ze=(i,t)=>Se[i][t?0:1],Z=(i,t)=>i[t?"en":"fa"],X=[{id:"design",en:"Design library",fa:"کتابخانهٔ طراحی",kind:"folder",location:"mine",modified:"2026-11-18",size:0,starred:!0},{id:"tokens",en:"Design tokens",fa:"توکن‌های طراحی",kind:"sheet",location:"mine",parent:"design",modified:"2026-11-18",size:310},{id:"plan",en:"Release plan",fa:"برنامهٔ انتشار",kind:"document",location:"mine",modified:"2026-12-03",size:380,starred:!0,suggested:!0,openedAt:"2026-12-03"},{id:"budget",en:"Workshop budget",fa:"بودجهٔ کارگاه",kind:"sheet",location:"mine",modified:"2026-12-02",size:760,suggested:!0,openedAt:"2026-12-02"},{id:"checklist",en:"Launch checklist",fa:"چک‌لیست انتشار",kind:"pdf",location:"shared",modified:"2026-12-01",size:1450,suggested:!0,openedAt:"2026-12-01"},{id:"notes",en:"Workshop notes",fa:"یادداشت‌های کارگاه",kind:"document",location:"shared",modified:"2026-11-29",size:540},{id:"backup",en:"Studio laptop backup",fa:"پشتیبان لپ‌تاپ استودیو",kind:"folder",location:"computer",modified:"2026-11-19",size:0},{id:"archive",en:"Press kit archive",fa:"آرشیو بستهٔ رسانه‌ای",kind:"pdf",location:"computer",parent:"backup",modified:"2026-11-19",size:2180},{id:"unsolicited",en:"Unsolicited invitation",fa:"دعوت‌نامهٔ ناخواسته",kind:"document",location:"shared",modified:"2026-11-11",size:230,state:"spam"},{id:"draft",en:"Previous draft",fa:"پیش‌نویس قبلی",kind:"document",location:"mine",modified:"2026-11-12",size:390,state:"trash"}];function K(i,t){const e=[],n=new Set([i.id]);let o=i.parent;for(;o&&!n.has(o);){n.add(o);const l=t.find(p=>p.id===o&&p.kind==="folder");if(!l)break;e.unshift(l),o=l.parent}return e}const se=i=>i.filter(t=>!t.state&&!K(t,i).some(e=>e.state));function Ne(i,t,e){if(i==="trash"||i==="spam")return t.filter(o=>o.state===i);const n=se(t);switch(i){case"my-drive":return n.filter(o=>o.location==="mine"&&o.parent===e);case"shared":return n.filter(o=>o.location==="shared");case"computers":return n.filter(o=>o.location==="computer"&&o.parent===e);case"starred":return n.filter(o=>o.starred);case"home":return n.filter(o=>o.suggested);case"recent":return n.flatMap(o=>o.openedAt?[{...o,openedAt:o.openedAt}]:[]).sort((o,l)=>l.openedAt.localeCompare(o.openedAt));case"storage":return t.filter(o=>o.size>0).sort((o,l)=>l.size-o.size)}}const Be=["type"],Ee=["newButton"],Ie=["notificationSettings"],qe=["enableAlertsButton"],He=["actionMenu"],$e=["confirmDeleteButton"],Re=["detailHeading"],L=i=>({$implicit:i}),je=(i,t)=>t.label,le=(i,t)=>t.id;function Ke(i,t){if(i&1&&(a(0,"a",31),d(1),s()),i&2){const e=t.$implicit,n=r(2);_("href",n.href(e),H),u(),c(n.title(e))}}function Le(i,t){if(i&1&&(a(0,"nav",12),T(1,Ke,2,2,"a",31,ee),s()),i&2){const e=r();h("aria-label",e.t("Shortcuts","میان‌برها")),u(),S(e.shortcuts)}}function Ge(i,t){if(i&1&&(a(0,"bdi",33),d(1),s()),i&2){const e=r().$implicit,n=r(2);u(),c(n.name(e,n.english()))}}function Ue(i,t){if(i&1&&(a(0,"a",31)(1,"bdi"),d(2),s()()),i&2){const e=r().$implicit,n=r(2);_("href",n.folderHref(e),H),u(2),c(n.name(e,n.english()))}}function Ve(i,t){if(i&1&&(a(0,"span",32),d(1," / "),s(),m(2,Ge,2,1,"bdi",33)(3,Ue,3,2,"a",31)),i&2){const e=t.$index,n=t.$count;u(2),v(e===n-1?2:3)}}function Qe(i,t){if(i&1&&(a(0,"nav",13)(1,"a",31),d(2),s(),T(3,Ve,4,1,null,null,le),s()),i&2){const e=r();h("aria-label",e.t("Folder path","مسیر پوشه")),u(),_("href",e.href(e.view()),H),u(),c(e.title(e.view())),u(),S(e.path())}}function Je(i,t){if(i&1&&(a(0,"section",14)(1,"h2",34),d(2),s(),A(3,"meter",35),a(4,"p"),d(5),s()()),i&2){const e=r();u(2),c(e.t("Sample storage used","فضای مصرف‌شدهٔ نمونه")),u(),_("max",e.quota)("value",e.used()),u(2),te("",e.size(e.used())," / ",e.size(e.quota)," · ",e.t("Includes sample items in Trash and Spam.","شامل موارد نمونه در زباله‌دان و هرزنامه."))}}function Ze(i,t){if(i&1){const e=w();a(0,"button",36,4),C("click",function(){f(e);const o=r();return g(o.toggleCreate())}),d(2),s()}if(i&2){const e=r();h("aria-expanded",e.creating()),u(2),c(e.t("New folder","پوشهٔ جدید"))}}function Xe(i,t){if(i&1&&(a(0,"option",19),d(1),s()),i&2){const e=t.$implicit,n=r();_("value",e)("selected",n.kind()===e),u(),c(n.kindName(e))}}function Ye(i,t){if(i&1){const e=w();a(0,"button",37,5),C("click",function(){f(e);const o=r();return g(o.openAlertSettings())}),d(2),s()}if(i&2){const e=r();h("aria-expanded",e.alertChoice()==="ask"),u(2),z(" ",e.alertChoice()==="on"?e.t("Turn off desktop notifications","خاموش کردن اعلان‌های دسکتاپ"):e.t("Desktop notifications","اعلان‌های دسکتاپ")," ")}}function et(i,t){if(i&1){const e=w();a(0,"form",38),C("submit",function(o){f(e);const l=x(4),p=r();return g(p.createFolder(o,l.value))}),a(1,"label"),d(2),A(3,"input",39,6),s(),a(5,"button",40),d(6),s()()}if(i&2){const e=r();u(2),z("",e.t("Folder name","نام پوشه")," "),u(4),c(e.t("Create folder","ساخت پوشه"))}}function tt(i,t){if(i&1&&(a(0,"h2"),d(1),s()),i&2){const e=r();u(),c(e.t("Search results","نتیجه‌های جست‌وجو"))}}function nt(i,t){if(i&1&&(a(0,"h2"),d(1),s()),i&2){const e=r();u(),c(e.t("Suggested files","فایل‌های پیشنهادی"))}}function it(i,t){if(i&1&&(a(0,"bdi"),d(1),s()),i&2){const e=r().$implicit;u(),c(e.name)}}function ot(i,t){if(i&1){const e=w();a(0,"a",46),C("click",function(){f(e);const o=r().$implicit,l=r();return g(l.open(o))}),a(1,"bdi"),d(2),s()()}if(i&2){const e=r().$implicit,n=r();_("href",n.folderHref(e),H),u(2),c(e.name)}}function ut(i,t){if(i&1){const e=w();a(0,"button",47),C("click",function(){f(e);const o=r().$implicit,l=r();return g(l.open(o))}),a(1,"bdi"),d(2),s()()}if(i&2){let e;const n=r().$implicit,o=r();h("aria-expanded",((e=o.selected())==null?null:e.id)===n.id),u(2),c(n.name)}}function rt(i,t){if(i&1&&(P(),a(0,"svg",45),A(1,"path"),s()),i&2){const e=r(2);h("aria-label",e.t("Starred","ستاره‌دار")),u(),h("d",e.icons.star)}}function at(i,t){if(i&1&&(a(0,"span",41),P(),a(1,"svg",42),A(2,"path"),s(),m(3,it,2,1,"bdi")(4,ot,3,2,"a",43)(5,ut,3,2,"button",44),m(6,rt,2,2,":svg:svg",45),s()),i&2){const e=t.$implicit,n=r();u(),h("data-kind",e.kind),u(),h("d",n.kindIcon(e.kind)),u(),v(e.state?3:e.kind==="folder"?4:5),u(3),v(e.starred?6:-1)}}function st(i,t){if(i&1){const e=w();a(0,"button",48,7),C("click",function(){const o=f(e).$implicit,l=x(1),p=r();return g(p.toggleActions(o,l))})("keydown.arrowdown",function(o){const l=f(e).$implicit,p=x(1),y=r();return o.preventDefault(),g(y.toggleActions(l,p))})("keydown.arrowup",function(o){const l=f(e).$implicit,p=x(1),y=r();return o.preventDefault(),g(y.toggleActions(l,p,!0))}),P(),a(2,"svg",49),A(3,"circle",50)(4,"circle",51)(5,"circle",52),s()()}if(i&2){const e=t.$implicit,n=r();h("aria-expanded",n.menuId()===e.id)("aria-label",n.t("More actions for ","عملیات بیشتر برای ")+e.name)}}function lt(i,t){if(i&1&&ie(0,59),i&2){const e=t.$implicit;r(2);const n=x(31);_("ngTemplateOutlet",n)("ngTemplateOutletContext",j(2,L,e))}}function dt(i,t){if(i&1&&d(0),i&2){const e=t.$implicit;c(e.owner)}}function ct(i,t){if(i&1&&d(0),i&2){const e=t.$implicit,n=r(2);c(n.date(e.modified))}}function pt(i,t){if(i&1&&d(0),i&2){const e=t.$implicit,n=r(3);c(n.date(e.openedAt))}}function mt(i,t){if(i&1&&q(0,pt,1,1,"ng-template",57),i&2){const e=r(2);_("header",e.t("Last opened","آخرین باز شدن"))("width",124)}}function vt(i,t){if(i&1&&d(0),i&2){const e=t.$implicit,n=r(3);c(n.size(e.size))}}function Ct(i,t){if(i&1&&q(0,vt,1,1,"ng-template",58),i&2){const e=r(2);_("header",e.t("File size","حجم فایل"))("width",100)}}function ft(i,t){if(i&1){const e=w();a(0,"baft-data-grid",53),Ae("queryChange",function(o){f(e);const l=r();return V(l.query,o)||(l.query=o),g(o)})("selectionChange",function(o){f(e);const l=r();return V(l.selection,o)||(l.selection=o),g(o)}),q(1,lt,1,4,"ng-template",54)(2,dt,1,1,"ng-template",55)(3,ct,1,1,"ng-template",56),m(4,mt,1,2,null,57),m(5,Ct,1,2,null,58),s()}if(i&2){const e=r(),n=x(33),o=ne(29);_("locale",e.locale())("rows",e.rows())("rowKey",e.rowKey)("label",e.title(e.view())),De("query",e.query)("selection",e.selection),_("rowActions",n)("emptyText",o),u(),_("header",e.t("Name","نام"))("width",180),u(),_("header",e.t("Owner","مالک"))("width",100),u(),_("header",e.t("Date modified","آخرین تغییر"))("width",124),u(),v(e.view()==="recent"&&!e.term()?4:-1),u(),v(e.view()==="storage"?5:-1)}}function gt(i,t){if(i&1&&(a(0,"p",60),d(1),s()),i&2){r(2);const e=ne(29);u(),c(e)}}function _t(i,t){if(i&1&&(a(0,"li")(1,"div",62),ie(2,59)(3,59),s(),a(4,"small"),d(5),s()()),i&2){const e=t.$implicit,n=r(2),o=x(31),l=x(33);u(2),_("ngTemplateOutlet",o)("ngTemplateOutletContext",j(6,L,e)),u(),_("ngTemplateOutlet",l)("ngTemplateOutletContext",j(8,L,e)),u(2),Te("",n.kindName(e.kind)," · ",n.view()==="storage"?n.size(e.size):n.date(n.view()==="recent"&&!n.term()?e.openedAt:e.modified))}}function ht(i,t){if(i&1&&(m(0,gt,2,1,"p",60),a(1,"ul",61),T(2,_t,6,10,"li",null,le),s()),i&2){const e=r();v(e.rows().length===0?0:-1),u(2),S(e.rows())}}function bt(i,t){if(i&1){const e=w();a(0,"button",63),C("click",function(){const o=f(e).$implicit,l=r();return g(l.runAction(o.run))}),P(),a(1,"svg",42),A(2,"path"),s(),d(3),s()}if(i&2){const e=t.$implicit;u(2),h("d",e.icon),u(),z(" ",e.label," ")}}function kt(i,t){if(i&1&&(a(0,"p"),d(1),s()),i&2){const e=r(3);u(),c(e.t("Agenda: review the draft, collect feedback, and confirm the next milestone.","دستور جلسه: مرور پیش‌نویس، جمع‌آوری بازخورد و تأیید گام بعدی."))}}function wt(i,t){if(i&1&&(a(0,"p"),d(1),s()),i&2){const e=r(3);u(),c(e.t("Sample rows: planning (3 items), review (2 items), delivery (1 item).","ردیف‌های نمونه: برنامه‌ریزی (۳ مورد)، بازبینی (۲ مورد)، تحویل (۱ مورد)."))}}function yt(i,t){if(i&1&&(a(0,"p"),d(1),s()),i&2){const e=r(3);u(),c(e.t("Page 1 · Sample handoff: review the checklist before publication.","صفحهٔ ۱ · تحویل نمونه: پیش از انتشار، چک‌لیست را مرور کنید."))}}function xt(i,t){if(i&1&&(a(0,"h3"),d(1),s(),m(2,kt,2,1,"p")(3,wt,2,1,"p")(4,yt,2,1,"p")),i&2){let e;const n=r(),o=r();u(),c(o.t("Sample preview","پیش‌نمایش نمونه")),u(),v((e=n.kind)==="document"?2:e==="sheet"?3:e==="pdf"?4:-1)}}function At(i,t){if(i&1){const e=w();a(0,"button",66),C("click",function(){f(e);const o=r(),l=r();return g(l.move(o))}),d(1),s(),a(2,"button",67),C("click",function(){f(e);const o=r(2);return g(o.confirmingDelete.set(!o.confirmingDelete()))}),d(3),s()}if(i&2){const e=r(),n=r();u(),c(e.state==="spam"?n.t("Not spam","هرزنامه نیست"):n.t("Restore","بازگردانی")),u(),h("aria-expanded",n.confirmingDelete()),u(),c(n.t("Delete forever","حذف برای همیشه"))}}function Dt(i,t){if(i&1){const e=w();a(0,"button",68),C("click",function(){f(e);const o=r(2),l=r();return g(l.move(o,"spam"))}),d(1),s()}if(i&2){const e=r(3);u(),c(e.t("Report spam","گزارش هرزنامه"))}}function Mt(i,t){if(i&1){const e=w();a(0,"button",68),C("click",function(){f(e);const o=r(),l=r();return g(l.toggleStar(o))}),d(1),s(),m(2,Dt,2,1,"button",69),a(3,"button",68),C("click",function(){f(e);const o=r(),l=r();return g(l.move(o,"trash"))}),d(4),s()}if(i&2){const e=r(),n=r();u(),c(e.starred?n.t("Remove star","برداشتن ستاره"):n.t("Add star","ستاره‌دار کردن")),u(),v(e.location==="shared"?2:-1),u(2),c(n.t("Move to Trash","انتقال به زباله‌دان"))}}function Ft(i,t){if(i&1){const e=w();a(0,"p"),d(1),s(),a(2,"button",66,9),C("click",function(){f(e);const o=r(),l=r();return g(l.deleteSample(o))}),d(4),s()}if(i&2){const e=r(2);u(),c(e.t("Delete this sample and any contents? Reset demo can recover the original samples.","این نمونه و محتویات آن حذف شوند؟ بازنشانی دمو نمونه‌های اولیه را برمی‌گرداند.")),u(3),c(e.t("Confirm deletion","تأیید حذف"))}}function Ot(i,t){if(i&1&&(a(0,"h2",64,8)(2,"bdi"),d(3),s()(),a(4,"p"),d(5),s(),m(6,xt,5,2),a(7,"div",15),m(8,At,4,3)(9,Mt,5,3),s(),a(10,"div",65),m(11,Ft,5,2),s()),i&2){const e=t,n=r();u(3),c(e.name),u(2),te("",n.kindName(e.kind)," · ",e.owner," · ",n.date(e.modified)),u(),v(n.previewId()===e.id&&!e.state?6:-1),u(2),v(e.state?8:9),u(2),_("hidden",!n.confirmingDelete()),u(),v(n.confirmingDelete()?11:-1)}}function Pt(i,t){if(i&1){const e=w();a(0,"aside",30),P(),a(1,"svg",42),A(2,"path"),s(),Me(),a(3,"p",70),d(4),s(),a(5,"button",71,10),C("click",function(){f(e);const o=r();return g(o.enableAlerts())}),d(7),s(),a(8,"button",72),C("click",function(){f(e);const o=r();return g(!o.requestingAlerts()&&o.dismissAlerts())}),P(),a(9,"svg",42),A(10,"path",73),s()()()}if(i&2){const e=r();u(2),h("d",e.icons.bell),u(2),c(e.t("Get desktop notifications for important demo events.","برای رویدادهای مهم دمو اعلان دسکتاپ بگیرید.")),u(),h("aria-disabled",e.requestingAlerts()||null),u(2),z(" ",e.requestingAlerts()?e.t("Waiting…","منتظر اجازه…"):e.t("Turn on","فعال کردن")," "),u(),h("aria-disabled",e.requestingAlerts()||null)("aria-label",e.t("Dismiss notification prompt","بستن پیشنهاد اعلان"))}}const de="baft.drive.desktop-alerts";function Tt(){try{const i=localStorage.getItem(de);if(i==="off"||i==="on")return i}catch{}return"ask"}const R={folder:["Folder","پوشه",b.folder],document:["Document","سند",b.fields],sheet:["Spreadsheet","صفحه‌گسترده",b.table],pdf:["PDF","پی‌دی‌اف",b.book]};class W{view=N("home",...ngDevMode?[{debugName:"view"}]:[]);folder=N(...ngDevMode?[void 0,{debugName:"folder"}]:[]);english=N(!0,...ngDevMode?[{debugName:"english"}]:[]);search=N("",...ngDevMode?[{debugName:"search"}]:[]);resetSearch=pe();filters=O({},...ngDevMode?[{debugName:"filters"}]:[]);kind=k(()=>this.filters()[this.view()]??"",...ngDevMode?[{debugName:"kind"}]:[]);layout=O("list",...ngDevMode?[{debugName:"layout"}]:[]);items=O(X,...ngDevMode?[{debugName:"items"}]:[]);scope=k(()=>({view:this.view(),folder:this.folder()}),...ngDevMode?[{debugName:"scope"}]:[]);detailId=D({...ngDevMode?{debugName:"detailId"}:{},source:this.scope,computation:()=>null});previewId=D({...ngDevMode?{debugName:"previewId"}:{},source:this.scope,computation:()=>null});confirmingDelete=D({...ngDevMode?{debugName:"confirmingDelete"}:{},source:this.detailId,computation:()=>!1});query=D({...ngDevMode?{debugName:"query"}:{},source:this.scope,computation:()=>J()});selection=D({...ngDevMode?{debugName:"selection"}:{},source:()=>({...this.scope(),search:this.search(),kind:this.kind()}),computation:()=>({all:!1,keys:[]})});typeControl=M("type",...ngDevMode?[{debugName:"typeControl"}]:[]);newButton=M("newButton",{...ngDevMode?{debugName:"newButton"}:{}});creating=D({...ngDevMode?{debugName:"creating"}:{},source:this.scope,computation:()=>!1});desktopSupported=typeof window<"u"&&window.isSecureContext&&typeof window.Notification=="function";alertChoice=O(Tt(),...ngDevMode?[{debugName:"alertChoice"}]:[]);requestingAlerts=O(!1,...ngDevMode?[{debugName:"requestingAlerts"}]:[]);notificationSettings=M("notificationSettings",{...ngDevMode?{debugName:"notificationSettings"}:{}});enableAlertsButton=M("enableAlertsButton",...ngDevMode?[{debugName:"enableAlertsButton"}]:[]);message=D({...ngDevMode?{debugName:"message"}:{},source:this.scope,computation:()=>""});icons=b;shortcuts=["my-drive","shared","starred"];kindKeys=Object.keys(R);locale=k(()=>this.english()?"en":"fa",...ngDevMode?[{debugName:"locale"}]:[]);term=k(()=>this.search().trim().toLocaleLowerCase(this.locale()),...ngDevMode?[{debugName:"term"}]:[]);active=k(()=>se(this.items()),...ngDevMode?[{debugName:"active"}]:[]);currentFolder=k(()=>this.active().find(t=>t.id===this.folder()&&t.kind==="folder"&&t.location===(this.view()==="computers"?"computer":"mine")),...ngDevMode?[{debugName:"currentFolder"}]:[]);path=k(()=>{const t=this.currentFolder();return t?[...K(t,this.items()),t]:[]},...ngDevMode?[{debugName:"path"}]:[]);unavailable=k(()=>!!this.folder()&&!this.currentFolder()&&!this.term(),...ngDevMode?[{debugName:"unavailable"}]:[]);folderHref=We;name=Z;viewItems=k(()=>{const t=this.view();return this.term()&&t!=="trash"&&t!=="spam"?this.active():Ne(t,this.items(),this.folder())},...ngDevMode?[{debugName:"viewItems"}]:[]);rows=k(()=>{const t=this.term(),e=this.kind();return this.viewItems().filter(n=>(!e||n.kind===e)&&(!t||[n.en,n.fa,this.kindName(n.kind)].some(o=>o.toLocaleLowerCase(this.locale()).includes(t)))).map(n=>({...n,name:Z(n,this.english()),owner:this.owner(n)}))},...ngDevMode?[{debugName:"rows"}]:[]);menuAnchor=O(null,...ngDevMode?[{debugName:"menuAnchor"}]:[]);menuId=k(()=>this.menuAnchor()?.id,...ngDevMode?[{debugName:"menuId"}]:[]);actionMenu=M("actionMenu",...ngDevMode?[{debugName:"actionMenu"}]:[]);confirmDeleteButton=M("confirmDeleteButton",...ngDevMode?[{debugName:"confirmDeleteButton"}]:[]);menuActions=k(()=>{const t=this.rows().find(o=>o.id===this.menuId());if(!t)return[];const e="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 3v7m4-7v7",n={label:this.t("View details","نمایش جزئیات"),icon:b.info,run:()=>this.revealDetails(t.id)};return t.state?[n,{label:t.state==="spam"?this.t("Not spam","هرزنامه نیست"):this.t("Restore","بازگردانی"),icon:b.reset,run:()=>this.move(t)},{label:this.t("Delete forever","حذف برای همیشه"),icon:e,run:()=>this.revealDetails(t.id,!0)}]:[{label:this.t("Open","باز کردن"),icon:b.play,run:()=>{this.open(t),t.kind==="folder"&&(window.location.hash=this.folderHref(t))}},{label:t.starred?this.t("Remove star","برداشتن ستاره"):this.t("Add star","ستاره‌دار کردن"),icon:b.star,run:()=>this.toggleStar(t)},n,...t.location==="shared"?[{label:this.t("Report spam","گزارش هرزنامه"),icon:b.warning,run:()=>this.move(t,"spam")}]:[],{label:this.t("Move to Trash","انتقال به زباله‌دان"),icon:e,run:()=>this.move(t,"trash")}]},...ngDevMode?[{debugName:"menuActions"}]:[]);selected=k(()=>this.rows().find(t=>t.id===this.detailId()),...ngDevMode?[{debugName:"selected"}]:[]);used=k(()=>this.items().reduce((t,e)=>t+e.size,0),...ngDevMode?[{debugName:"used"}]:[]);quota=15*1024;rowKey=t=>t.id;href=ae;showCreate=k(()=>!this.term()&&!this.unavailable()&&(this.view()==="home"||this.view()==="my-drive"),...ngDevMode?[{debugName:"showCreate"}]:[]);detailHeading=M("detailHeading",...ngDevMode?[{debugName:"detailHeading"}]:[]);injector=me(fe);nextId=0;constructor(){ve(()=>{this.scope(),this.search(),this.kind(),this.layout(),this.english(),this.query(),ge(()=>this.closeActions())})}toggleActions(t,e,n=!1){const o=this.actionMenu()?.nativeElement;if(!o)return;const l=this.menuAnchor()?.trigger===e;if(this.closeActions(),l){e.focus();return}const p={id:t.id,trigger:e};this.menuAnchor.set(p),B(()=>{if(this.menuAnchor()!==p||!e.isConnected)return;o.style.maxHeight="",o.showPopover(),this.positionActions(o,e);const y=this.actionEntries(o);y[n?y.length-1:0]?.focus({preventScroll:!0})},{injector:this.injector})}positionActions(t,e){const n=e.getBoundingClientRect(),{clientWidth:o,clientHeight:l}=document.documentElement,p=4,y=8,$=l-n.bottom-p-y,G=n.top-p-y,U=t.offsetHeight>$&&G>$;t.style.maxHeight=Math.max(0,U?G:$)+"px";const ce=this.english()?n.right-t.offsetWidth:n.left;t.style.left=Math.max(y,Math.min(ce,o-t.offsetWidth-y))+"px",t.style.top=(U?n.top-p-t.offsetHeight:n.bottom+p)+"px"}dismissOutside(t){const e=this.menuAnchor(),n=t.target;e&&!e.trigger.contains(n)&&!this.actionMenu()?.nativeElement.contains(n)&&this.closeActions()}closeActions(t=!1){const e=this.menuAnchor()?.trigger;if(!e)return;const n=this.actionMenu()?.nativeElement;n?.matches(":popover-open")&&n.hidePopover(),this.menuAnchor.set(null),t&&e.isConnected&&e.focus({preventScroll:!0})}actionsKey(t,e){if(t.key==="Escape"||t.key==="Tab"){t.key==="Escape"&&(t.preventDefault(),t.stopPropagation()),this.closeActions(!0);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(t.key))return;t.preventDefault();const n=this.actionEntries(e),o=n.indexOf(t.target),l=t.key==="Home"?0:t.key==="End"?n.length-1:(o+(t.key==="ArrowDown"?1:-1)+n.length)%n.length;n[l]?.focus()}actionEntries(t){return Array.from(t.querySelectorAll("[role=menuitem]"))}runAction(t){this.closeActions(!0),t()}t(t,e){return this.english()?t:e}kindName(t){return R[t][this.english()?0:1]}kindIcon(t){return R[t][2]}title(t){return ze(t,this.english())}owner(t){return t.location==="shared"?this.t("Studio team","تیم استودیو"):this.t("Me","من")}date(t){return t?new Intl.DateTimeFormat(this.locale(),{dateStyle:"medium",timeZone:"UTC"}).format(new Date(t)):""}size(t){return`${(t/1024).toLocaleString(this.locale(),{maximumFractionDigits:2})} ${this.t("MB","مگابایت")}`}toggleCreate(){this.creating.update(t=>!t)}setKind(t){this.filters.update(e=>({...e,[this.view()]:t}))}open(t){if(t.kind==="folder"){this.resetSearch.emit();return}this.detailId.set(t.id),this.previewId.set(t.id),B(()=>this.detailHeading()?.nativeElement.focus(),{injector:this.injector}),this.update(t.id,{openedAt:new Date().toISOString()}),this.message.set(this.t("Sample preview opened. Added to Recent.","پیش‌نمایش نمونه باز شد و به موارد اخیر اضافه شد."))}deleteSample(t){!t.state||!this.confirmingDelete()||(this.typeControl()?.nativeElement.focus(),this.items.update(e=>e.filter(n=>n.id!==t.id&&!K(n,e).some(o=>o.id===t.id))),this.detailId.set(null),this.previewId.set(null),this.selection.set({all:!1,keys:[]}),this.message.set(this.t("Sample permanently deleted.","نمونه برای همیشه حذف شد.")))}revealDetails(t,e=!1){this.previewId.set(null),this.detailId.set(t),this.confirmingDelete.set(e),B(()=>{(e?this.confirmDeleteButton():this.detailHeading())?.nativeElement.focus()},{injector:this.injector})}toggleStar(t){t.starred&&this.view()==="starred"&&this.typeControl()?.nativeElement.focus(),this.update(t.id,{starred:!t.starred}),this.message.set(t.starred?this.t("Star removed.","ستاره برداشته شد."):this.t("Added to Starred.","به ستاره‌دارها اضافه شد."))}move(t,e){this.typeControl()?.nativeElement.focus(),this.update(t.id,{state:e}),this.selection.set({all:!1,keys:[]}),this.detailId.set(null),this.previewId.set(null),this.notify(e==="trash"?this.t("Moved to Trash.","به زباله‌دان منتقل شد."):e==="spam"?this.t("Reported as spam.","به هرزنامه منتقل شد."):this.t("Restored.","بازگردانده شد."))}createFolder(t,e){t.preventDefault();const n=e.trim();n&&(this.items.update(o=>[...o,{id:`folder-${++this.nextId}`,en:n,fa:n,kind:"folder",location:"mine",parent:this.currentFolder()?.id,modified:new Date().toISOString().slice(0,10),size:0}]),this.setKind(""),this.newButton()?.nativeElement.focus(),this.creating.set(!1),this.notify(this.t("Sample folder created.","پوشهٔ آزمایشی ساخته شد.")))}reset(){this.closeActions(),this.resetSearch.emit(),this.items.set(X),this.filters.set({}),this.query.set(J()),this.selection.set({all:!1,keys:[]}),this.layout.set("list"),this.detailId.set(null),this.previewId.set(null),this.creating.set(!1),this.message.set(this.t("Sample files restored.","فایل‌های آزمایشی بازنشانی شدند."))}dismissAlerts(){this.setAlertChoice("off"),this.focusAlertSettings()}openAlertSettings(){if(this.alertChoice()==="on"){this.setAlertChoice("off"),this.message.set(this.t("Desktop notifications turned off for the demo.","اعلان‌های دسکتاپ برای دمو خاموش شد."));return}if(this.alertChoice()==="ask"){this.enableAlertsButton()?.nativeElement.focus();return}this.alertChoice.set("ask"),B(()=>this.enableAlertsButton()?.nativeElement.focus(),{injector:this.injector})}async enableAlerts(){if(!(!this.desktopSupported||this.requestingAlerts())){this.requestingAlerts.set(!0);try{if(await window.Notification.requestPermission()==="granted"){this.setAlertChoice("on"),this.notify(this.t("Desktop notifications are on for the demo.","اعلان‌های دسکتاپ برای دمو روشن شد."));return}this.alertsUnavailable()}catch{this.alertsUnavailable()}finally{this.requestingAlerts.set(!1),this.focusAlertSettings()}}}alertsUnavailable(){this.setAlertChoice("off"),this.message.set(this.t("Desktop notifications are unavailable. Updates still appear here.","اعلان دسکتاپ در دسترس نیست؛ پیام‌ها همچنان اینجا نمایش داده می‌شوند."))}focusAlertSettings(){this.notificationSettings()?.nativeElement.focus()}setAlertChoice(t){this.alertChoice.set(t);try{localStorage.setItem(de,t)}catch{}}notify(t){if(this.message.set(t),!(!this.desktopSupported||this.alertChoice()!=="on"||window.Notification.permission!=="granted"))try{new window.Notification(this.t("Baft Drive demo","دموی درایو بافت"),{body:t,lang:this.locale(),dir:this.english()?"ltr":"rtl",tag:"baft-drive-demo"})}catch{}}update(t,e){this.items.update(n=>n.map(o=>o.id===t?{...o,...e}:o))}static ɵfac=function(e){return new(e||W)};static ɵcmp=Ce({type:W,selectors:[["app-drive-workspace"]],viewQuery:function(e,n){e&1&&be(n.typeControl,Be,5)(n.newButton,Ee,5,I)(n.notificationSettings,Ie,5,I)(n.enableAlertsButton,qe,5)(n.actionMenu,He,5)(n.confirmDeleteButton,$e,5)(n.detailHeading,Re,5),e&2&&ke(7)},hostBindings:function(e,n){e&1&&C("pointerdown",function(l){return n.dismissOutside(l)},Fe)("resize",function(){return n.closeActions(!0)},Oe)},inputs:{view:[1,"view"],folder:[1,"folder"],english:[1,"english"],search:[1,"search"]},outputs:{resetSearch:"resetSearch"},decls:43,vars:25,consts:[["type",""],["fileName",""],["actions",""],["actionMenu",""],["newButton",""],["notificationSettings",""],["folder",""],["trigger",""],["detailHeading",""],["confirmDeleteButton",""],["enableAlertsButton",""],[1,"drive-note"],[1,"drive-shortcuts"],[1,"drive-breadcrumb"],["aria-labelledby","drive-storage-title",1,"drive-storage"],[1,"drive-toolbar"],["app-button","","type","button","aria-controls","drive-new"],[3,"change"],["value","",3,"selected"],[3,"value","selected"],["role","group",1,"drive-layout"],["type","button",3,"click"],["app-button","","type","button","variant","ghost","aria-controls","drive-notification-prompt"],["app-button","","type","button","variant","ghost",3,"click"],["id","drive-new",3,"hidden"],["role","status",1,"drive-note"],["variant","list","sortable","","selectable","",3,"locale","rows","rowKey","label","query","selection","rowActions","emptyText"],["id","drive-item-actions","popover","manual","role","menu",1,"drive-item-actions",3,"keydown"],["type","button","role","menuitem","tabindex","-1"],["id","drive-details","aria-labelledby","drive-detail-title",1,"drive-details",3,"hidden"],["id","drive-notification-prompt","aria-labelledby","drive-notification-title",1,"drive-notification-prompt"],[3,"href"],["aria-hidden","true"],["aria-current","page"],["id","drive-storage-title"],["min","0","aria-labelledby","drive-storage-title",3,"max","value"],["app-button","","type","button","aria-controls","drive-new",3,"click"],["app-button","","type","button","variant","ghost","aria-controls","drive-notification-prompt",3,"click"],[1,"drive-toolbar",3,"submit"],["required","","maxlength","60"],["app-button","","type","submit"],[1,"drive-file-name"],["viewBox","0 0 24 24","aria-hidden","true"],[1,"drive-open",3,"href"],["type","button","aria-controls","drive-details",1,"drive-open"],["viewBox","0 0 24 24","role","img",1,"drive-star"],[1,"drive-open",3,"click","href"],["type","button","aria-controls","drive-details",1,"drive-open",3,"click"],["type","button","aria-haspopup","menu","aria-controls","drive-item-actions",1,"drive-more",3,"click","keydown.arrowdown","keydown.arrowup"],["viewBox","0 0 24 24","fill","currentColor","aria-hidden","true"],["cx","12","cy","5","r","1.7"],["cx","12","cy","12","r","1.7"],["cx","12","cy","19","r","1.7"],["variant","list","sortable","","selectable","",3,"queryChange","selectionChange","locale","rows","rowKey","label","query","selection","rowActions","emptyText"],["uiGridColumn","name",3,"header","width"],["uiGridColumn","owner",3,"header","width"],["uiGridColumn","modified",3,"header","width"],["uiGridColumn","openedAt",3,"header","width"],["uiGridColumn","size",3,"header","width"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],["role","status"],[1,"drive-card-grid"],[1,"drive-card-title"],["type","button","role","menuitem","tabindex","-1",3,"click"],["id","drive-detail-title","tabindex","-1"],["id","drive-delete",3,"hidden"],["app-button","","type","button",3,"click"],["app-button","","type","button","variant","secondary","aria-controls","drive-delete",3,"click"],["app-button","","type","button","variant","secondary",3,"click"],["app-button","","type","button","variant","secondary"],["id","drive-notification-title"],["type","button",1,"drive-notification-enable",3,"click"],["type","button",1,"drive-notification-dismiss",3,"click"],["d","m6 6 12 12M18 6 6 18"]],template:function(e,n){if(e&1){const o=w();a(0,"p",11),d(1),s(),m(2,Le,3,1,"nav",12),m(3,Qe,5,3,"nav",13),m(4,Je,6,6,"section",14),a(5,"div",15),m(6,Ze,3,2,"button",16),a(7,"label"),d(8),a(9,"select",17,0),C("change",function(){f(o);const p=x(10);return g(n.setKind(p.value))}),a(11,"option",18),d(12),s(),T(13,Xe,2,3,"option",19,ee),s()(),a(15,"div",20)(16,"button",21),C("click",function(){return n.layout.set("list")}),d(17),s(),a(18,"button",21),C("click",function(){return n.layout.set("grid")}),d(19),s()(),m(20,Ye,3,2,"button",22),a(21,"button",23),C("click",function(){return n.reset()}),d(22),s()(),a(23,"div",24),m(24,et,7,2,"form",15),s(),a(25,"p",25),d(26),s(),m(27,tt,2,1,"h2")(28,nt,2,1,"h2"),_e(29),q(30,at,7,4,"ng-template",null,1,Q)(32,st,6,2,"ng-template",null,2,Q),m(34,ft,6,16,"baft-data-grid",26)(35,ht,4,1),a(36,"div",27,3),C("keydown",function(p){f(o);const y=x(37);return g(n.actionsKey(p,y))}),T(38,bt,4,2,"button",28,je),s(),a(40,"section",29),m(41,Ot,12,8),s(),m(42,Pt,11,6,"aside",30)}if(e&2){let o;u(),c(n.t("Drive demo · Sample files only. Changes are temporary.","دموی درایو · فقط فایل‌های نمونه. تغییرات موقتی‌اند.")),u(),v(n.view()==="home"&&!n.term()?2:-1),u(),v(n.folder()&&!n.term()?3:-1),u(),v(n.view()==="storage"&&!n.term()?4:-1),u(2),v(n.showCreate()?6:-1),u(2),z("",n.t("Type","نوع")," "),u(3),_("selected",!n.kind()),u(),c(n.t("All types","همهٔ نوع‌ها")),u(),S(n.kindKeys),u(2),h("aria-label",n.t("File layout","چیدمان فایل‌ها")),u(),h("aria-pressed",n.layout()==="list"),u(),c(n.t("List","فهرست")),u(),h("aria-pressed",n.layout()==="grid"),u(),c(n.t("Grid","شبکه")),u(),v(n.desktopSupported?20:-1),u(2),c(n.t("Reset demo","بازنشانی دمو")),u(),_("hidden",!n.showCreate()||!n.creating()),u(),v(n.showCreate()&&n.creating()?24:-1),u(2),c(n.message()),u(),v(n.term()?27:n.view()==="home"?28:-1),u(2),he(n.unavailable()?n.t("This sample folder is unavailable. Use the folder path to return.","این پوشه در دسترس نیست. از مسیر پوشه برگردید."):n.term()||n.kind()?n.t("No files match your filters.","فایلی با این فیلترها پیدا نشد."):n.t("No sample files in this view.","در این نما فایل نمونه‌ای نیست.")),u(5),v(n.layout()==="list"?34:35),u(2),h("aria-label",n.t("File actions","عملیات فایل")),u(2),S(n.menuActions()),u(2),_("hidden",!n.selected()),u(),v((o=n.selected())?41:-1,o),u(),v(n.desktopSupported&&n.alertChoice()==="ask"?42:-1)}},dependencies:[Y,oe,ue,re],styles:[`[_nghost-%COMP%] { display: block; min-inline-size: 0; }\r
.drive-note[_ngcontent-%COMP%] { color: var(--ui-text-muted); font-size: var(--ui-font-sm); }\r
.drive-note[_ngcontent-%COMP%]:empty { margin: 0; }\r
.drive-toolbar[_ngcontent-%COMP%], .drive-shortcuts[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); margin-block: var(--ui-space-3); }\r
.drive-toolbar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { display: inline-flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-1); }\r
.drive-toolbar[_ngcontent-%COMP%]   :is(select[_ngcontent-%COMP%], input[_ngcontent-%COMP%]), .drive-shortcuts[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .drive-layout[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r
  font: inherit; color: var(--ui-text); background: var(--ui-surface);\r
  border: 1px solid var(--ui-control-border); padding: var(--ui-space-1) var(--ui-space-3);\r
  min-block-size: var(--ui-control-compact); box-sizing: border-box;\r
}\r
.drive-toolbar[_ngcontent-%COMP%]   :is(select[_ngcontent-%COMP%], input[_ngcontent-%COMP%]), .drive-shortcuts[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .drive-layout[_ngcontent-%COMP%] { border-radius: 999px; }\r
.drive-shortcuts[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { display: inline-flex; align-items: center; text-decoration: none; }\r
.drive-shortcuts[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover { background: var(--ui-surface-muted); color: var(--ui-text); }\r
.drive-layout[_ngcontent-%COMP%] { display: inline-flex; border: 1px solid var(--ui-control-border); }\r
.drive-layout[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { border: 0; cursor: pointer; }\r
.drive-layout[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:first-child { border-start-start-radius: inherit; border-end-start-radius: inherit; border-inline-end: 1px solid var(--ui-control-border); }\r
.drive-layout[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:last-child { border-start-end-radius: inherit; border-end-end-radius: inherit; }\r
.drive-layout[_ngcontent-%COMP%]   button[aria-pressed=true][_ngcontent-%COMP%] { background: var(--ui-info-surface); color: var(--ui-info); font-weight: 600; }\r
.drive-file-name[_ngcontent-%COMP%], .drive-card-title[_ngcontent-%COMP%] { display: flex; align-items: center; gap: var(--ui-space-2); }\r
.drive-file-name[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { flex: none; width: 1.25rem; height: 1.25rem; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linejoin: round; color: var(--ui-text-muted); }\r
.drive-file-name[_ngcontent-%COMP%]   svg[data-kind=document][_ngcontent-%COMP%] { color: var(--ui-primary); }\r
.drive-file-name[_ngcontent-%COMP%]   svg[data-kind=sheet][_ngcontent-%COMP%] { color: var(--ui-success); }\r
.drive-file-name[_ngcontent-%COMP%]   svg[data-kind=pdf][_ngcontent-%COMP%] { color: var(--ui-danger); }\r
.drive-file-name[_ngcontent-%COMP%]   svg.drive-star[_ngcontent-%COMP%] { width: .875rem; height: .875rem; }\r
.drive-more[_ngcontent-%COMP%] { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch); border: 0; border-radius: 50%; background: transparent; color: var(--ui-text); cursor: pointer; }\r
.drive-more[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { width: 1.25rem; height: 1.25rem; }\r
.drive-more[_ngcontent-%COMP%]:hover, .drive-more[aria-expanded=true][_ngcontent-%COMP%] { background: var(--ui-surface-muted); }\r
.drive-card-grid[_ngcontent-%COMP%] {
  list-style: none; padding: 0; margin: var(--ui-space-3) 0;
  display: grid; gap: var(--ui-space-3);
  
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
}\r
.drive-card-grid[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], .drive-storage[_ngcontent-%COMP%], .drive-details[_ngcontent-%COMP%] { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); padding: var(--ui-space-3); overflow-wrap: anywhere; }\r
.drive-card-title[_ngcontent-%COMP%] { justify-content: space-between; }\r
.drive-card-title[_ngcontent-%COMP%]   .drive-more[_ngcontent-%COMP%] { flex: none; margin: 0; }\r
.drive-card-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .drive-storage[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { color: var(--ui-text-muted); }\r
.drive-storage[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .drive-details[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin-block: 0 var(--ui-space-2); }\r
.drive-storage[_ngcontent-%COMP%]   meter[_ngcontent-%COMP%] { width: min(100%, 28rem); }\r
.drive-details[_ngcontent-%COMP%] { margin-block: var(--ui-space-3); background: var(--ui-surface-muted); }\r
[_ngcontent-%COMP%]:where(button, select, input, a):focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); outline-offset: -2px; }\r
@media (forced-colors: active) { .drive-layout[_ngcontent-%COMP%]   button[aria-pressed=true][_ngcontent-%COMP%] { outline: 1px solid Highlight; outline-offset: -2px; } }\r
\r
.drive-breadcrumb[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); overflow-wrap: anywhere; }\r
.drive-breadcrumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .drive-open[_ngcontent-%COMP%]:hover { text-decoration: underline; text-underline-offset: .15em; }\r
.drive-open[_ngcontent-%COMP%] { font: inherit; color: inherit; background: transparent; border: 0; padding: 0 var(--ui-space-1); text-align: start; text-decoration: none; cursor: pointer; min-block-size: var(--ui-control-compact); display: inline-flex; align-items: center; overflow-wrap: anywhere; }\r

.drive-notification-prompt[_ngcontent-%COMP%] {
  position: fixed; z-index: 20; inset-inline-start: max(var(--ui-space-4), env(safe-area-inset-left));
  inset-block-end: max(var(--ui-space-4), env(safe-area-inset-bottom));
  box-sizing: border-box; inline-size: min(29rem, calc(100% - 2 * var(--ui-space-4)));
  display: grid; grid-template-columns: auto minmax(0, 1fr) auto auto; align-items: center;
  gap: var(--ui-space-2); padding: var(--ui-space-2) var(--ui-space-3);
  color: #f2f2f2; background: #1f1f1f; border: 1px solid transparent;
  border-radius: var(--ui-radius-sm); box-shadow: var(--ui-shadow-md); font-size: var(--ui-font-sm);
}
.drive-notification-prompt[_ngcontent-%COMP%]:dir(rtl) { inset-inline-start: max(var(--ui-space-4), env(safe-area-inset-right)); }
.drive-notification-prompt[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; overflow-wrap: anywhere; }
.drive-notification-prompt[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { inline-size: 1.25rem; block-size: 1.25rem; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }
.drive-notification-prompt[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  min-block-size: var(--ui-control-touch); padding-inline: var(--ui-space-2); color: inherit; background: transparent;
  border: 0; border-radius: var(--ui-radius-sm); font: inherit; cursor: pointer;
}
.drive-notification-prompt[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover { background: rgb(255 255 255 / .12); }
.drive-notification-prompt[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }
.drive-notification-prompt[_ngcontent-%COMP%]   .drive-notification-enable[_ngcontent-%COMP%] { color: #a8c7fa; font-weight: 600; }
.drive-notification-dismiss[_ngcontent-%COMP%] { display: grid; place-items: center; inline-size: var(--ui-control-touch); }
@media (max-width: 400px) {
  .drive-notification-prompt[_ngcontent-%COMP%] { grid-template-columns: auto minmax(0, 1fr) auto; }
  .drive-notification-enable[_ngcontent-%COMP%] { grid-row: 2; grid-column: 2; justify-self: start; }
  .drive-notification-dismiss[_ngcontent-%COMP%] { grid-row: 1; grid-column: 3; }
}
@media (forced-colors: active) {
  .drive-notification-prompt[_ngcontent-%COMP%] { border-color: CanvasText; }
  .drive-notification-prompt[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { color: ButtonText; }
  .drive-notification-prompt[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible { outline-color: Highlight; }
}\r

.drive-item-actions[_ngcontent-%COMP%] {
  position: fixed; inset: auto; margin: 0; box-sizing: border-box;
  inline-size: min(15rem, calc(100vw - 16px)); overflow: auto; overscroll-behavior: contain;
  padding: var(--ui-space-1) 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
  background: var(--ui-surface); color: var(--ui-text); box-shadow: var(--ui-shadow-md);
}
.drive-item-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  display: flex; align-items: center; gap: var(--ui-space-3); inline-size: 100%;
  min-block-size: var(--ui-control-touch); padding: var(--ui-space-1) var(--ui-space-3);
  border: 0; background: transparent; color: inherit; font: inherit; text-align: start; cursor: pointer;
}
.drive-item-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:is(:hover, :focus-visible) { background: var(--ui-surface-muted); }
.drive-item-actions[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { flex: none; inline-size: 1.125rem; block-size: 1.125rem; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }`]})}(typeof ngDevMode>"u"||ngDevMode)&&we(W,[{type:ye,args:[{selector:"app-drive-workspace",host:{"(document:pointerdown)":"dismissOutside($event)","(window:resize)":"closeActions(true)"},imports:[Y,oe,ue,re],template:`<p class="drive-note">{{ t('Drive demo · Sample files only. Changes are temporary.', 'دموی درایو · فقط فایل‌های نمونه. تغییرات موقتی‌اند.') }}</p>
@if (view() === 'home' && !term()) {
  <nav class="drive-shortcuts" [attr.aria-label]="t('Shortcuts', 'میان‌برها')">
    @for (link of shortcuts; track link) {
      <!-- These links use the same routes as the sidebar. -->
      <a [href]="href(link)">{{ title(link) }}</a>
    }
  </nav>
}
@if (folder() && !term()) {
  <nav class="drive-breadcrumb" [attr.aria-label]="t('Folder path', 'مسیر پوشه')">
    <a [href]="href(view())">{{ title(view()) }}</a>
    @for (entry of path(); track entry.id; let last = $last) {
      <span aria-hidden="true"> / </span>
      @if (last) { <bdi aria-current="page">{{ name(entry, english()) }}</bdi> }
      @else { <a [href]="folderHref(entry)"><bdi>{{ name(entry, english()) }}</bdi></a> }
    }
  </nav>
}
@if (view() === 'storage' && !term()) {
  <section class="drive-storage" aria-labelledby="drive-storage-title">
    <h2 id="drive-storage-title">{{ t('Sample storage used', 'فضای مصرف‌شدهٔ نمونه') }}</h2>
    <meter min="0" [max]="quota" [value]="used()" aria-labelledby="drive-storage-title"></meter>
    <p>{{ size(used()) }} / {{ size(quota) }} · {{ t('Includes sample items in Trash and Spam.', 'شامل موارد نمونه در زباله‌دان و هرزنامه.') }}</p>
  </section>
}
<div class="drive-toolbar">
  @if (showCreate()) {
    <button #newButton app-button type="button" aria-controls="drive-new" [attr.aria-expanded]="creating()" (click)="toggleCreate()">{{ t('New folder', 'پوشهٔ جدید') }}</button>
  }
  <label>{{ t('Type', 'نوع') }}
    <select #type (change)="setKind(type.value)">
      <option value="" [selected]="!kind()">{{ t('All types', 'همهٔ نوع‌ها') }}</option>
      @for (key of kindKeys; track key) { <option [value]="key" [selected]="kind() === key">{{ kindName(key) }}</option> }
    </select>
  </label>
  <div class="drive-layout" role="group" [attr.aria-label]="t('File layout', 'چیدمان فایل‌ها')">
    <button type="button" [attr.aria-pressed]="layout() === 'list'" (click)="layout.set('list')">{{ t('List', 'فهرست') }}</button>
    <button type="button" [attr.aria-pressed]="layout() === 'grid'" (click)="layout.set('grid')">{{ t('Grid', 'شبکه') }}</button>
  </div>
  @if (desktopSupported) {
    <button #notificationSettings app-button type="button" variant="ghost" aria-controls="drive-notification-prompt" [attr.aria-expanded]="alertChoice() === 'ask'" (click)="openAlertSettings()">
      {{ alertChoice() === 'on' ? t('Turn off desktop notifications', 'خاموش کردن اعلان‌های دسکتاپ') : t('Desktop notifications', 'اعلان‌های دسکتاپ') }}
    </button>
  }
  <button app-button type="button" variant="ghost" (click)="reset()">{{ t('Reset demo', 'بازنشانی دمو') }}</button>
</div>
<div id="drive-new" [hidden]="!showCreate() || !creating()">
  @if (showCreate() && creating()) {
    <form class="drive-toolbar" (submit)="createFolder($event, folder.value)">
      <label>{{ t('Folder name', 'نام پوشه') }} <input #folder required maxlength="60" /></label>
      <button app-button type="submit">{{ t('Create folder', 'ساخت پوشه') }}</button>
    </form>
  }
</div>
<p class="drive-note" role="status">{{ message() }}</p>
@if (term()) { <h2>{{ t('Search results', 'نتیجه‌های جست‌وجو') }}</h2> }
@else if (view() === 'home') { <h2>{{ t('Suggested files', 'فایل‌های پیشنهادی') }}</h2> }
@let empty = unavailable() ? t('This sample folder is unavailable. Use the folder path to return.', 'این پوشه در دسترس نیست. از مسیر پوشه برگردید.') : term() || kind() ? t('No files match your filters.', 'فایلی با این فیلترها پیدا نشد.') : t('No sample files in this view.', 'در این نما فایل نمونه‌ای نیست.');
<ng-template #fileName let-item>
  <span class="drive-file-name">
    <svg viewBox="0 0 24 24" [attr.data-kind]="item.kind" aria-hidden="true"><path [attr.d]="kindIcon(item.kind)" /></svg>
    @if (item.state) { <bdi>{{ item.name }}</bdi> }
    @else if (item.kind === 'folder') {
      <a class="drive-open" [href]="folderHref(item)" (click)="open(item)"><bdi>{{ item.name }}</bdi></a>
    } @else {
      <button class="drive-open" type="button" aria-controls="drive-details" [attr.aria-expanded]="selected()?.id === item.id" (click)="open(item)"><bdi>{{ item.name }}</bdi></button>
    }
    @if (item.starred) { <svg class="drive-star" viewBox="0 0 24 24" role="img" [attr.aria-label]="t('Starred', 'ستاره‌دار')"><path [attr.d]="icons.star" /></svg> }
  </span>
</ng-template>
<ng-template #actions let-item>
  <button #trigger class="drive-more" type="button" aria-haspopup="menu" aria-controls="drive-item-actions" [attr.aria-expanded]="menuId() === item.id"
    [attr.aria-label]="t('More actions for ', 'عملیات بیشتر برای ') + item.name" (click)="toggleActions(item, trigger)"
    (keydown.arrowdown)="$event.preventDefault(); toggleActions(item, trigger)" (keydown.arrowup)="$event.preventDefault(); toggleActions(item, trigger, true)">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>
  </button>
</ng-template>
@if (layout() === 'list') {
  <baft-data-grid variant="list" sortable selectable [locale]="locale()" [rows]="rows()" [rowKey]="rowKey"
    [label]="title(view())" [(query)]="query" [(selection)]="selection" [rowActions]="actions" [emptyText]="empty">
    <ng-template uiGridColumn="name" [header]="t('Name', 'نام')" [width]="180" let-item>
      <ng-container [ngTemplateOutlet]="fileName" [ngTemplateOutletContext]="{$implicit:item}" />
    </ng-template>
    <ng-template uiGridColumn="owner" [header]="t('Owner', 'مالک')" [width]="100" let-item>{{ item.owner }}</ng-template>
    <ng-template uiGridColumn="modified" [header]="t('Date modified', 'آخرین تغییر')" [width]="124" let-item>{{ date(item.modified) }}</ng-template>
    @if (view() === 'recent' && !term()) {
      <ng-template uiGridColumn="openedAt" [header]="t('Last opened', 'آخرین باز شدن')" [width]="124" let-item>{{ date(item.openedAt) }}</ng-template>
    }
    @if (view() === 'storage') {
      <ng-template uiGridColumn="size" [header]="t('File size', 'حجم فایل')" [width]="100" let-item>{{ size(item.size) }}</ng-template>
    }
  </baft-data-grid>
} @else {
  @if (rows().length === 0) { <p role="status">{{ empty }}</p> }
  <ul class="drive-card-grid">
    @for (item of rows(); track item.id) {
      <li><div class="drive-card-title"><ng-container [ngTemplateOutlet]="fileName" [ngTemplateOutletContext]="{$implicit:item}" />
        <ng-container [ngTemplateOutlet]="actions" [ngTemplateOutletContext]="{$implicit:item}" /></div>
        <small>{{ kindName(item.kind) }} · {{ view() === 'storage' ? size(item.size) : date(view() === 'recent' && !term() ? item.openedAt : item.modified) }}</small>
      </li>
    }
  </ul>
}
<div #actionMenu id="drive-item-actions" class="drive-item-actions" popover="manual" role="menu"
  [attr.aria-label]="t('File actions', 'عملیات فایل')" (keydown)="actionsKey($event, actionMenu)">
  @for (action of menuActions(); track action.label) {
    <button type="button" role="menuitem" tabindex="-1" (click)="runAction(action.run)">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="action.icon" /></svg>
      {{ action.label }}
    </button>
  }
</div>
<section id="drive-details" class="drive-details" [hidden]="!selected()" aria-labelledby="drive-detail-title">
  @if (selected(); as item) {
    <h2 #detailHeading id="drive-detail-title" tabindex="-1"><bdi>{{ item.name }}</bdi></h2>
    <p>{{ kindName(item.kind) }} · {{ item.owner }} · {{ date(item.modified) }}</p>
    @if (previewId() === item.id && !item.state) {
      <h3>{{ t('Sample preview', 'پیش‌نمایش نمونه') }}</h3>
      @switch (item.kind) {
        @case ('document') { <p>{{ t('Agenda: review the draft, collect feedback, and confirm the next milestone.', 'دستور جلسه: مرور پیش‌نویس، جمع‌آوری بازخورد و تأیید گام بعدی.') }}</p> }
        @case ('sheet') { <p>{{ t('Sample rows: planning (3 items), review (2 items), delivery (1 item).', 'ردیف‌های نمونه: برنامه‌ریزی (۳ مورد)، بازبینی (۲ مورد)، تحویل (۱ مورد).') }}</p> }
        @case ('pdf') { <p>{{ t('Page 1 · Sample handoff: review the checklist before publication.', 'صفحهٔ ۱ · تحویل نمونه: پیش از انتشار، چک‌لیست را مرور کنید.') }}</p> }
      }
    }
    <div class="drive-toolbar">
      @if (item.state) {
        <button app-button type="button" (click)="move(item)">{{ item.state === 'spam' ? t('Not spam', 'هرزنامه نیست') : t('Restore', 'بازگردانی') }}</button>
        <button app-button type="button" variant="secondary" (click)="confirmingDelete.set(!confirmingDelete())" [attr.aria-expanded]="confirmingDelete()" aria-controls="drive-delete">{{ t('Delete forever', 'حذف برای همیشه') }}</button>
      } @else {
        <button app-button type="button" variant="secondary" (click)="toggleStar(item)">{{ item.starred ? t('Remove star', 'برداشتن ستاره') : t('Add star', 'ستاره‌دار کردن') }}</button>
        @if (item.location === 'shared') {
          <button app-button type="button" variant="secondary" (click)="move(item, 'spam')">{{ t('Report spam', 'گزارش هرزنامه') }}</button>
        }
        <button app-button type="button" variant="secondary" (click)="move(item, 'trash')">{{ t('Move to Trash', 'انتقال به زباله‌دان') }}</button>
      }
    </div>
    <div id="drive-delete" [hidden]="!confirmingDelete()">
      @if (confirmingDelete()) {
        <p>{{ t('Delete this sample and any contents? Reset demo can recover the original samples.', 'این نمونه و محتویات آن حذف شوند؟ بازنشانی دمو نمونه‌های اولیه را برمی‌گرداند.') }}</p>
        <button #confirmDeleteButton app-button type="button" (click)="deleteSample(item)">{{ t('Confirm deletion', 'تأیید حذف') }}</button>
      }
    </div>
  }
</section>

@if (desktopSupported && alertChoice() === 'ask') {
  <aside id="drive-notification-prompt" class="drive-notification-prompt" aria-labelledby="drive-notification-title">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.bell" /></svg>
    <p id="drive-notification-title">{{ t('Get desktop notifications for important demo events.', 'برای رویدادهای مهم دمو اعلان دسکتاپ بگیرید.') }}</p>
    <button #enableAlertsButton type="button" class="drive-notification-enable" [attr.aria-disabled]="requestingAlerts() || null" (click)="enableAlerts()">
      {{ requestingAlerts() ? t('Waiting…', 'منتظر اجازه…') : t('Turn on', 'فعال کردن') }}
    </button>
    <button type="button" class="drive-notification-dismiss" [attr.aria-disabled]="requestingAlerts() || null"
      [attr.aria-label]="t('Dismiss notification prompt', 'بستن پیشنهاد اعلان')" (click)="!requestingAlerts() && dismissAlerts()">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
    </button>
  </aside>
}
`,styles:[`:host { display: block; min-inline-size: 0; }\r
.drive-note { color: var(--ui-text-muted); font-size: var(--ui-font-sm); }\r
.drive-note:empty { margin: 0; }\r
.drive-toolbar, .drive-shortcuts { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); margin-block: var(--ui-space-3); }\r
.drive-toolbar label { display: inline-flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-1); }\r
.drive-toolbar :is(select, input), .drive-shortcuts a, .drive-layout button {\r
  font: inherit; color: var(--ui-text); background: var(--ui-surface);\r
  border: 1px solid var(--ui-control-border); padding: var(--ui-space-1) var(--ui-space-3);\r
  min-block-size: var(--ui-control-compact); box-sizing: border-box;\r
}\r
.drive-toolbar :is(select, input), .drive-shortcuts a, .drive-layout { border-radius: 999px; }\r
.drive-shortcuts a { display: inline-flex; align-items: center; text-decoration: none; }\r
.drive-shortcuts a:hover { background: var(--ui-surface-muted); color: var(--ui-text); }\r
.drive-layout { display: inline-flex; border: 1px solid var(--ui-control-border); }\r
.drive-layout button { border: 0; cursor: pointer; }\r
.drive-layout button:first-child { border-start-start-radius: inherit; border-end-start-radius: inherit; border-inline-end: 1px solid var(--ui-control-border); }\r
.drive-layout button:last-child { border-start-end-radius: inherit; border-end-end-radius: inherit; }\r
.drive-layout button[aria-pressed=true] { background: var(--ui-info-surface); color: var(--ui-info); font-weight: 600; }\r
.drive-file-name, .drive-card-title { display: flex; align-items: center; gap: var(--ui-space-2); }\r
.drive-file-name svg { flex: none; width: 1.25rem; height: 1.25rem; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linejoin: round; color: var(--ui-text-muted); }\r
.drive-file-name svg[data-kind=document] { color: var(--ui-primary); }\r
.drive-file-name svg[data-kind=sheet] { color: var(--ui-success); }\r
.drive-file-name svg[data-kind=pdf] { color: var(--ui-danger); }\r
.drive-file-name svg.drive-star { width: .875rem; height: .875rem; }\r
.drive-more { display: grid; place-items: center; margin-inline: auto; inline-size: var(--ui-control-touch); block-size: var(--ui-control-touch); border: 0; border-radius: 50%; background: transparent; color: var(--ui-text); cursor: pointer; }\r
.drive-more svg { width: 1.25rem; height: 1.25rem; }\r
.drive-more:hover, .drive-more[aria-expanded=true] { background: var(--ui-surface-muted); }\r
.drive-card-grid {
  list-style: none; padding: 0; margin: var(--ui-space-3) 0;
  display: grid; gap: var(--ui-space-3);
  /* Keep the same tracks when a folder or filtered result has fewer items. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
}\r
.drive-card-grid li, .drive-storage, .drive-details { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); padding: var(--ui-space-3); overflow-wrap: anywhere; }\r
.drive-card-title { justify-content: space-between; }\r
.drive-card-title .drive-more { flex: none; margin: 0; }\r
.drive-card-grid small, .drive-storage p { color: var(--ui-text-muted); }\r
.drive-storage h2, .drive-details h2 { margin-block: 0 var(--ui-space-2); }\r
.drive-storage meter { width: min(100%, 28rem); }\r
.drive-details { margin-block: var(--ui-space-3); background: var(--ui-surface-muted); }\r
:where(button, select, input, a):focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); outline-offset: -2px; }\r
@media (forced-colors: active) { .drive-layout button[aria-pressed=true] { outline: 1px solid Highlight; outline-offset: -2px; } }\r
\r
.drive-breadcrumb { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); overflow-wrap: anywhere; }\r
.drive-breadcrumb a, .drive-open:hover { text-decoration: underline; text-underline-offset: .15em; }\r
.drive-open { font: inherit; color: inherit; background: transparent; border: 0; padding: 0 var(--ui-space-1); text-align: start; text-decoration: none; cursor: pointer; min-block-size: var(--ui-control-compact); display: inline-flex; align-items: center; overflow-wrap: anywhere; }\r

.drive-notification-prompt {
  position: fixed; z-index: 20; inset-inline-start: max(var(--ui-space-4), env(safe-area-inset-left));
  inset-block-end: max(var(--ui-space-4), env(safe-area-inset-bottom));
  box-sizing: border-box; inline-size: min(29rem, calc(100% - 2 * var(--ui-space-4)));
  display: grid; grid-template-columns: auto minmax(0, 1fr) auto auto; align-items: center;
  gap: var(--ui-space-2); padding: var(--ui-space-2) var(--ui-space-3);
  color: #f2f2f2; background: #1f1f1f; border: 1px solid transparent;
  border-radius: var(--ui-radius-sm); box-shadow: var(--ui-shadow-md); font-size: var(--ui-font-sm);
}
.drive-notification-prompt:dir(rtl) { inset-inline-start: max(var(--ui-space-4), env(safe-area-inset-right)); }
.drive-notification-prompt p { margin: 0; overflow-wrap: anywhere; }
.drive-notification-prompt svg { inline-size: 1.25rem; block-size: 1.25rem; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }
.drive-notification-prompt button {
  min-block-size: var(--ui-control-touch); padding-inline: var(--ui-space-2); color: inherit; background: transparent;
  border: 0; border-radius: var(--ui-radius-sm); font: inherit; cursor: pointer;
}
.drive-notification-prompt button:hover { background: rgb(255 255 255 / .12); }
.drive-notification-prompt button:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }
.drive-notification-prompt .drive-notification-enable { color: #a8c7fa; font-weight: 600; }
.drive-notification-dismiss { display: grid; place-items: center; inline-size: var(--ui-control-touch); }
@media (max-width: 400px) {
  .drive-notification-prompt { grid-template-columns: auto minmax(0, 1fr) auto; }
  .drive-notification-enable { grid-row: 2; grid-column: 2; justify-self: start; }
  .drive-notification-dismiss { grid-row: 1; grid-column: 3; }
}
@media (forced-colors: active) {
  .drive-notification-prompt { border-color: CanvasText; }
  .drive-notification-prompt button { color: ButtonText; }
  .drive-notification-prompt button:focus-visible { outline-color: Highlight; }
}\r

.drive-item-actions {
  position: fixed; inset: auto; margin: 0; box-sizing: border-box;
  inline-size: min(15rem, calc(100vw - 16px)); overflow: auto; overscroll-behavior: contain;
  padding: var(--ui-space-1) 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);
  background: var(--ui-surface); color: var(--ui-text); box-shadow: var(--ui-shadow-md);
}
.drive-item-actions button {
  display: flex; align-items: center; gap: var(--ui-space-3); inline-size: 100%;
  min-block-size: var(--ui-control-touch); padding: var(--ui-space-1) var(--ui-space-3);
  border: 0; background: transparent; color: inherit; font: inherit; text-align: start; cursor: pointer;
}
.drive-item-actions button:is(:hover, :focus-visible) { background: var(--ui-surface-muted); }
.drive-item-actions svg { flex: none; inline-size: 1.125rem; block-size: 1.125rem; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }\r
`]}]}],()=>[],{view:[{type:E,args:[{isSignal:!0,alias:"view",required:!1}]}],folder:[{type:E,args:[{isSignal:!0,alias:"folder",required:!1}]}],english:[{type:E,args:[{isSignal:!0,alias:"english",required:!1}]}],search:[{type:E,args:[{isSignal:!0,alias:"search",required:!1}]}],resetSearch:[{type:Pe,args:["resetSearch"]}],typeControl:[{type:F,args:["type",{isSignal:!0}]}],newButton:[{type:F,args:["newButton",{read:I,isSignal:!0}]}],notificationSettings:[{type:F,args:["notificationSettings",{read:I,isSignal:!0}]}],enableAlertsButton:[{type:F,args:["enableAlertsButton",{isSignal:!0}]}],actionMenu:[{type:F,args:["actionMenu",{isSignal:!0}]}],confirmDeleteButton:[{type:F,args:["confirmDeleteButton",{isSignal:!0}]}],detailHeading:[{type:F,args:["detailHeading",{isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&xe(W,{className:"DriveWorkspaceComponent",filePath:"examples/drive-workspace.component.ts",lineNumber:28});export{W as DriveWorkspaceComponent};
