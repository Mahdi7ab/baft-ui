import{i as z,aI as _e,l as M,J as b,s as N,v as F,b as fe,aJ as V,e as E,f as Ce,c as ge,aK as Q,N as ee,O as y,h as s,k as c,m as l,o as p,Z as P,n as f,L as ve,R as T,p as o,t as d,u as m,r as v,_ as S,H as h,M as he,w as be,x as ke,a as ye,y as we,z as xe,a5 as Ae,F as u,G as A,aL as te,a4 as De,q as D,aM as W,T as Me,$ as x,X as ne,W as Fe,aN as Oe,a0 as ie,a1 as j,Y as $,P as C,Q as g,U as J,S as Z,aO as Pe,aP as Te,E as re,A as O,aQ as Se,B,a2 as We}from"./_dom_renderer-chunk-BDgSXz_Y.js";import{b as k,d as X,f as oe,v as ue,U as ae,m as se}from"./exact-amount.directive-D7gEIk5a.js";const ze={home:["Home","خانه",k.home],"my-drive":["My Drive","درایو من",k.folder],computers:["Computers","رایانه‌ها",k.display],shared:["Shared with me","هم‌رسانی‌شده با من","M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-10-4a4 4 0 1 0 0-8 4 4 0 0 0 0 8m7-8a4 4 0 0 1 0 8"],recent:["Recent","اخیر",k.clock],starred:["Starred","ستاره‌دار",k.star],spam:["Spam","هرزنامه",k.warning],trash:["Trash","زباله‌دان","M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7"],storage:["Storage","فضای ذخیره‌سازی","M4 13l3-8h10l3 8v6H4zm0 0h16m-12 3h.01"]},le=(i="home")=>i==="home"?"#/drive":`#/drive/${i}`,Ne=i=>`${le(i.location==="computer"?"computers":"my-drive")}/${i.id}`,Ee=(i,t)=>ze[i][t?0:1],H=(i,t)=>i[t?"en":"fa"],Y=[{id:"design",en:"Design library",fa:"کتابخانهٔ طراحی",kind:"folder",location:"mine",modified:"2026-11-18",size:0,starred:!0},{id:"tokens",en:"Design tokens",fa:"توکن‌های طراحی",kind:"sheet",location:"mine",parent:"design",modified:"2026-11-18",size:310},{id:"plan",en:"Release plan",fa:"برنامهٔ انتشار",kind:"document",location:"mine",modified:"2026-12-03",size:380,starred:!0,suggested:!0,openedAt:"2026-12-03"},{id:"budget",en:"Workshop budget",fa:"بودجهٔ کارگاه",kind:"sheet",location:"mine",modified:"2026-12-02",size:760,suggested:!0,openedAt:"2026-12-02"},{id:"checklist",en:"Launch checklist",fa:"چک‌لیست انتشار",kind:"pdf",location:"shared",modified:"2026-12-01",size:1450,suggested:!0,openedAt:"2026-12-01"},{id:"notes",en:"Workshop notes",fa:"یادداشت‌های کارگاه",kind:"document",location:"shared",modified:"2026-11-29",size:540},{id:"backup",en:"Studio laptop backup",fa:"پشتیبان لپ‌تاپ استودیو",kind:"folder",location:"computer",modified:"2026-11-19",size:0},{id:"archive",en:"Press kit archive",fa:"آرشیو بستهٔ رسانه‌ای",kind:"pdf",location:"computer",parent:"backup",modified:"2026-11-19",size:2180},{id:"unsolicited",en:"Unsolicited invitation",fa:"دعوت‌نامهٔ ناخواسته",kind:"document",location:"shared",modified:"2026-11-11",size:230,state:"spam"},{id:"draft",en:"Previous draft",fa:"پیش‌نویس قبلی",kind:"document",location:"mine",modified:"2026-11-12",size:390,state:"trash"}];function G(i,t){const e=[],n=new Set([i.id]);let r=i.parent;for(;r&&!n.has(r);){n.add(r);const a=t.find(_=>_.id===r&&_.kind==="folder");if(!a)break;e.unshift(a),r=a.parent}return e}const ce=i=>i.filter(t=>!t.state&&!G(t,i).some(e=>e.state));function Be(i,t,e){if(i==="trash"||i==="spam")return t.filter(r=>r.state===i);const n=ce(t);switch(i){case"my-drive":return n.filter(r=>r.location==="mine"&&r.parent===e);case"shared":return n.filter(r=>r.location==="shared");case"computers":return n.filter(r=>r.location==="computer"&&r.parent===e);case"starred":return n.filter(r=>r.starred);case"home":return n.filter(r=>r.suggested);case"recent":return n.flatMap(r=>r.openedAt?[{...r,openedAt:r.openedAt}]:[]).sort((r,a)=>a.openedAt.localeCompare(r.openedAt));case"storage":return t.filter(r=>r.size>0).sort((r,a)=>a.size-r.size)}}const qe=["dismissDialogButton"],$e=["type"],Ie=["folder"],He=["notificationSettings"],Re=["enableAlertsButton"],je=["actionMenu"],L=i=>({$implicit:i}),Ge=(i,t)=>t.key,Le=(i,t)=>t.label,de=(i,t)=>t.id,Ke=(i,t)=>t.value;function Ue(i,t){if(i&1&&(s(0,"a",29),c(1),l()),i&2){const e=t.$implicit,n=u(2);h("href",n.href(e),$),o(),d(n.title(e))}}function Ve(i,t){if(i&1&&(s(0,"nav",11),P(1,Ue,2,2,"a",29,Ae),l()),i&2){const e=u();v("aria-label",e.t("Shortcuts","میان‌برها")),o(),S(e.shortcuts)}}function Qe(i,t){if(i&1&&(s(0,"bdi",31),c(1),l()),i&2){const e=u().$implicit,n=u(2);o(),d(n.name(e,n.english()))}}function Je(i,t){if(i&1&&(s(0,"a",29)(1,"bdi"),c(2),l()()),i&2){const e=u().$implicit,n=u(2);h("href",n.folderHref(e),$),o(2),d(n.name(e,n.english()))}}function Ze(i,t){if(i&1&&(s(0,"span",30),c(1," / "),l(),p(2,Qe,2,1,"bdi",31)(3,Je,3,2,"a",29)),i&2){const e=t.$index,n=t.$count;o(2),m(e===n-1?2:3)}}function Xe(i,t){if(i&1&&(s(0,"nav",12)(1,"a",29),c(2),l(),P(3,Ze,4,1,null,null,de),l()),i&2){const e=u();v("aria-label",e.t("Folder path","مسیر پوشه")),o(),h("href",e.href(e.view()),$),o(),d(e.title(e.view())),o(),S(e.path())}}function Ye(i,t){if(i&1&&(s(0,"section",13)(1,"h2",32),c(2),l(),A(3,"meter",33),s(4,"p"),c(5),l()()),i&2){const e=u();o(2),d(e.t("Sample storage used","فضای مصرف‌شدهٔ نمونه")),o(),h("max",e.quota)("value",e.used()),o(2),te("",e.size(e.used())," / ",e.size(e.quota)," · ",e.t("Includes sample items in Trash and Spam.","شامل موارد نمونه در زباله‌دان و هرزنامه."))}}function et(i,t){i&1&&(s(0,"span"),c(1),l()),i&2&&(o(),D("(",t,")"))}function tt(i,t){if(i&1){const e=y();s(0,"label")(1,"input",35),f("change",function(){const r=C(e).$implicit,a=u().$implicit,_=u();return g(_.toggleFilter(a.key,r.value))}),l(),c(2),l()}if(i&2){let e;const n=t.$implicit,r=u().$implicit,a=u();o(),h("checked",((e=a.filters()[r.key])==null?null:e.includes(n.value))??!1),o(),d(n.label)}}function nt(i,t){if(i&1&&(s(0,"details",16)(1,"summary",null,3),c(3),p(4,et,2,1,"span"),l(),s(5,"div",34),P(6,tt,3,2,"label",null,Ke),l()()),i&2){let e,n;const r=t.$implicit,a=u();o(),De("active",(e=a.filters()[r.key])==null?null:e.length),o(2),D("",r.label," "),o(),m((n=(n=a.filters()[r.key])==null?null:n.length)?4:-1,n),o(),v("aria-label",r.label),o(),S(r.options)}}function it(i,t){if(i&1){const e=y();s(0,"button",36),f("click",function(){C(e);const r=u();return g(r.filters.set({}))}),c(1),l()}if(i&2){const e=u();o(),d(e.t("Clear filters","پاک کردن فیلترها"))}}function rt(i,t){if(i&1){const e=y();s(0,"button",37,4),f("click",function(){C(e);const r=u();return g(r.openAlertSettings())}),c(2),l()}if(i&2){const e=u();v("aria-expanded",e.alertChoice()==="ask"),o(2),D(" ",e.alertChoice()==="on"?e.t("Turn off desktop notifications","خاموش کردن اعلان‌های دسکتاپ"):e.t("Desktop notifications","اعلان‌های دسکتاپ")," ")}}function ot(i,t){if(i&1){const e=y();s(0,"form",38),f("submit",function(r){C(e);const a=x(4),_=u();return g(_.createFolder(r,a.value))}),s(1,"label"),c(2),A(3,"input",39,5),l(),s(5,"button",40),c(6),l()()}if(i&2){const e=u();o(2),D("",e.t("Folder name","نام پوشه")," "),o(4),d(e.t("Create folder","ساخت پوشه"))}}function ut(i,t){if(i&1&&(s(0,"h2"),c(1),l()),i&2){const e=u();o(),d(e.t("Search results","نتیجه‌های جست‌وجو"))}}function at(i,t){if(i&1&&(s(0,"h2"),c(1),l()),i&2){const e=u();o(),d(e.t("Suggested files","فایل‌های پیشنهادی"))}}function st(i,t){if(i&1&&(s(0,"bdi"),c(1),l()),i&2){const e=u().$implicit;o(),d(e.name)}}function lt(i,t){if(i&1){const e=y();s(0,"a",46),f("click",function(){C(e);const r=u().$implicit,a=u();return g(a.open(r))}),s(1,"bdi"),c(2),l()()}if(i&2){const e=u().$implicit,n=u();h("href",n.folderHref(e),$),o(2),d(e.name)}}function ct(i,t){if(i&1){const e=y();s(0,"button",47,6),f("click",function(){C(e);const r=x(1),a=u().$implicit,_=u();return g(_.open(a,r))}),s(2,"bdi"),c(3),l()()}if(i&2){const e=u().$implicit;o(3),d(e.name)}}function dt(i,t){if(i&1&&(W(),s(0,"svg",45),A(1,"path"),l()),i&2){const e=u(2);v("aria-label",e.t("Starred","ستاره‌دار")),o(),v("d",e.icons.star)}}function pt(i,t){if(i&1&&(s(0,"span",41),W(),s(1,"svg",42),A(2,"path"),l(),p(3,st,2,1,"bdi")(4,lt,3,2,"a",43)(5,ct,4,1,"button",44),p(6,dt,2,2,":svg:svg",45),l()),i&2){const e=t.$implicit,n=u();o(),v("data-kind",e.kind),o(),v("d",n.kindIcon(e.kind)),o(),m(e.state?3:e.kind==="folder"?4:5),o(3),m(e.starred?6:-1)}}function mt(i,t){if(i&1){const e=y();s(0,"button",48,7),f("click",function(){const r=C(e).$implicit,a=x(1),_=u();return g(_.toggleActions(r,a))})("keydown.arrowdown",function(r){const a=C(e).$implicit,_=x(1),w=u();return r.preventDefault(),g(w.toggleActions(a,_))})("keydown.arrowup",function(r){const a=C(e).$implicit,_=x(1),w=u();return r.preventDefault(),g(w.toggleActions(a,_,!0))}),W(),s(2,"svg",49),A(3,"circle",50)(4,"circle",51)(5,"circle",52),l()()}if(i&2){const e=t.$implicit,n=u();v("aria-expanded",n.menuId()===e.id)("aria-label",n.t("More actions for ","عملیات بیشتر برای ")+e.name)}}function _t(i,t){if(i&1&&ie(0,59),i&2){const e=t.$implicit;u(2);const n=x(26);h("ngTemplateOutlet",n)("ngTemplateOutletContext",j(2,L,e))}}function ft(i,t){if(i&1&&c(0),i&2){const e=t.$implicit;d(e.owner)}}function Ct(i,t){if(i&1&&T(0,ft,1,1,"ng-template",55),i&2){const e=u(2);h("header",e.t("Owner","مالک"))("width",100)}}function gt(i,t){if(i&1&&c(0),i&2){const e=t.$implicit,n=u(2);d(n.date(e.modified))}}function vt(i,t){if(i&1&&c(0),i&2){const e=t.$implicit,n=u(3);d(n.date(e.openedAt))}}function ht(i,t){if(i&1&&T(0,vt,1,1,"ng-template",57),i&2){const e=u(2);h("header",e.t("Last opened","آخرین باز شدن"))("width",124)}}function bt(i,t){if(i&1&&c(0),i&2){const e=t.$implicit,n=u(3);d(n.size(e.size))}}function kt(i,t){if(i&1&&T(0,bt,1,1,"ng-template",58),i&2){const e=u(2);h("header",e.t("File size","حجم فایل"))("width",100)}}function yt(i,t){if(i&1){const e=y();s(0,"baft-data-grid",53),Me("queryChange",function(r){C(e);const a=u();return J(a.query,r)||(a.query=r),g(r)})("selectionChange",function(r){C(e);const a=u();return J(a.selection,r)||(a.selection=r),g(r)}),T(1,_t,1,4,"ng-template",54),p(2,Ct,1,2,null,55),T(3,gt,1,1,"ng-template",56),p(4,ht,1,2,null,57),p(5,kt,1,2,null,58),l()}if(i&2){const e=u(),n=x(28),r=ne(24);h("locale",e.locale())("rows",e.rows())("rowKey",e.rowKey)("label",e.title(e.view())),Fe("query",e.query)("selection",e.selection),h("rowActions",n)("emptyText",r),o(),h("header",e.t("Name","نام"))("width",180),o(),m(e.view()!=="my-drive"||e.term()?2:-1),o(),h("header",e.t("Date modified","آخرین تغییر"))("width",124),o(),m(e.view()==="recent"&&!e.term()?4:-1),o(),m(e.view()==="storage"?5:-1)}}function wt(i,t){if(i&1&&(s(0,"p",60),c(1),l()),i&2){u(2);const e=ne(24);o(),d(e)}}function xt(i,t){if(i&1&&(s(0,"li")(1,"div",62),ie(2,59)(3,59),l(),s(4,"small"),c(5),l()()),i&2){const e=t.$implicit,n=u(2),r=x(26),a=x(28);o(2),h("ngTemplateOutlet",r)("ngTemplateOutletContext",j(6,L,e)),o(),h("ngTemplateOutlet",a)("ngTemplateOutletContext",j(8,L,e)),o(2),We("",n.kindName(e.kind)," · ",n.view()==="storage"?n.size(e.size):n.date(n.view()==="recent"&&!n.term()?e.openedAt:e.modified))}}function At(i,t){if(i&1&&(p(0,wt,2,1,"p",60),s(1,"ul",61),P(2,xt,6,10,"li",null,de),l()),i&2){const e=u();m(e.rows().length===0?0:-1),o(2),S(e.rows())}}function Dt(i,t){if(i&1){const e=y();s(0,"button",63),f("click",function(){const r=C(e).$implicit,a=u();return g(a.runAction(r.run))}),W(),s(1,"svg",42),A(2,"path"),l(),c(3),l()}if(i&2){const e=t.$implicit;o(2),v("d",e.icon),o(),D(" ",e.label," ")}}function Mt(i,t){if(i&1&&(s(0,"p"),c(1),l()),i&2){const e=u();o(),d(e.text)}}function Ft(i,t){if(i&1&&(s(0,"p")(1,"bdi"),c(2),l()(),s(3,"p"),c(4),l()),i&2){const e=u(),n=u(2);o(2),d(n.name(e,n.english())),o(2),d(n.t("Delete this sample and any contents? Reset demo can recover the original samples.","این نمونه و محتویات آن حذف شوند؟ بازنشانی دمو نمونه‌های اولیه را برمی‌گرداند."))}}function Ot(i,t){if(i&1&&(s(0,"p"),c(1),l()),i&2){const e=u(5);o(),d(e.t("Agenda: review the draft, collect feedback, and confirm the next milestone.","دستور جلسه: مرور پیش‌نویس، جمع‌آوری بازخورد و تأیید گام بعدی."))}}function Pt(i,t){if(i&1&&(s(0,"p"),c(1),l()),i&2){const e=u(5);o(),d(e.t("Sample rows: planning (3 items), review (2 items), delivery (1 item).","ردیف‌های نمونه: برنامه‌ریزی (۳ مورد)، بازبینی (۲ مورد)، تحویل (۱ مورد)."))}}function Tt(i,t){if(i&1&&(s(0,"p"),c(1),l()),i&2){const e=u(5);o(),d(e.t("Page 1 · Sample handoff: review the checklist before publication.","صفحهٔ ۱ · تحویل نمونه: پیش از انتشار، چک‌لیست را مرور کنید."))}}function St(i,t){if(i&1&&(s(0,"h3"),c(1),l(),p(2,Ot,2,1,"p")(3,Pt,2,1,"p")(4,Tt,2,1,"p")),i&2){let e;const n=u(2),r=u(2);o(),d(r.t("Sample preview","پیش‌نمایش نمونه")),o(),m((e=n.kind)==="document"?2:e==="sheet"?3:e==="pdf"?4:-1)}}function Wt(i,t){if(i&1&&(s(0,"p"),c(1),l(),p(2,St,5,2)),i&2){const e=u(),n=u(),r=u();o(),te("",r.kindName(e.kind)," · ",r.owner(e)," · ",r.date(e.modified)),o(),m(n.kind==="preview"?2:-1)}}function zt(i,t){if(i&1&&p(0,Ft,5,2)(1,Wt,3,4),i&2){const e=u();m(e.kind==="delete"?0:1)}}function Nt(i,t){if(i&1){const e=y();s(0,"button",67),f("click",function(){C(e);const r=u(),a=u(2);return g(a.deleteSample(r))}),c(1),l()}if(i&2){const e=u(3);o(),d(e.t("Confirm deletion","تأیید حذف"))}}function Et(i,t){if(i&1){const e=y();s(0,"button",19),f("click",function(){C(e);const r=u(2),a=u(2);return g(a.move(r))}),c(1),l(),s(2,"button",67),f("click",function(){C(e);const r=u(2),a=u(2);return g(a.confirmDelete(r))}),c(3),l()}if(i&2){const e=u(2),n=u(2);o(),d(e.state==="spam"?n.t("Not spam","هرزنامه نیست"):n.t("Restore","بازگردانی")),o(2),d(n.t("Delete forever","حذف برای همیشه"))}}function Bt(i,t){if(i&1){const e=y();s(0,"button",19),f("click",function(){C(e);const r=u(3),a=u(2);return g(a.move(r,"spam"))}),c(1),l()}if(i&2){const e=u(5);o(),d(e.t("Report spam","گزارش هرزنامه"))}}function qt(i,t){if(i&1){const e=y();s(0,"button",19),f("click",function(){C(e);const r=u(2),a=u(2);return g(a.toggleStar(r))}),c(1),l(),p(2,Bt,2,1,"button",68),s(3,"button",67),f("click",function(){C(e);const r=u(2),a=u(2);return g(a.move(r,"trash"))}),c(4),l()}if(i&2){const e=u(2),n=u(2);o(),d(e.starred?n.t("Remove star","برداشتن ستاره"):n.t("Add star","ستاره‌دار کردن")),o(),m(e.location==="shared"?2:-1),o(2),d(n.t("Move to Trash","انتقال به زباله‌دان"))}}function $t(i,t){if(i&1&&p(0,Et,4,2)(1,qt,5,3),i&2){const e=u();m(e.state?0:1)}}function It(i,t){if(i&1&&p(0,Nt,2,1,"button",66)(1,$t,2,1),i&2){const e=u();m(e.kind==="delete"?0:e.kind==="details"?1:-1)}}function Ht(i,t){if(i&1){const e=y();s(0,"baft-dialog",64),f("dismissed",function(){C(e);const r=u();return g(r.dismissDriveDialog())}),p(1,Mt,2,1,"p")(2,zt,2,1),s(3,"footer")(4,"button",65,8),f("click",function(){C(e);const r=u();return g(r.dismissDriveDialog())}),c(6),l(),p(7,It,2,1),l()()}if(i&2){let e,n;const r=t,a=u();h("heading",a.dialogHeading())("showClose",!1),o(),m(r.kind==="result"?1:(e=a.dialogItem())?2:-1,e),o(5),D(" ",r.kind==="delete"?a.t("Cancel","انصراف"):a.t("Close","بستن")," "),o(),m((n=a.dialogItem())?7:-1,n)}}function Rt(i,t){if(i&1){const e=y();s(0,"aside",28),W(),s(1,"svg",42),A(2,"path"),l(),Oe(),s(3,"p",69),c(4),l(),s(5,"button",70,9),f("click",function(){C(e);const r=u();return g(r.enableAlerts())}),c(7),l(),s(8,"button",71),f("click",function(){C(e);const r=u();return g(!r.requestingAlerts()&&r.dismissAlerts())}),W(),s(9,"svg",42),A(10,"path",72),l()()()}if(i&2){const e=u();o(2),v("d",e.icons.bell),o(2),d(e.t("Get desktop notifications for important demo events.","برای رویدادهای مهم دمو اعلان دسکتاپ بگیرید.")),o(),v("aria-disabled",e.requestingAlerts()||null),o(2),D(" ",e.requestingAlerts()?e.t("Waiting…","منتظر اجازه…"):e.t("Turn on","فعال کردن")," "),o(),v("aria-disabled",e.requestingAlerts()||null)("aria-label",e.t("Dismiss notification prompt","بستن پیشنهاد اعلان"))}}const pe="baft.drive.desktop-alerts";function jt(){try{const i=localStorage.getItem(pe);if(i==="off"||i==="on")return i}catch{}return"ask"}const R={folder:["Folder","پوشه",k.folder],document:["Document","سند",k.fields],sheet:["Spreadsheet","صفحه‌گسترده",k.table],pdf:["PDF","پی‌دی‌اف",k.book]};class q{view=z("home",...ngDevMode?[{debugName:"view"}]:[]);folder=z(...ngDevMode?[void 0,{debugName:"folder"}]:[]);english=z(!0,...ngDevMode?[{debugName:"english"}]:[]);search=z("",...ngDevMode?[{debugName:"search"}]:[]);createRequest=z(0,...ngDevMode?[{debugName:"createRequest"}]:[]);lastCreateRequest=0;resetSearch=_e();filters=M({...ngDevMode?{debugName:"filters"}:{},source:()=>this.view(),computation:()=>({})});hasFilters=b(()=>Object.values(this.filters()).some(t=>t.length),...ngDevMode?[{debugName:"hasFilters"}]:[]);filterGroups=b(()=>[{key:"type",label:this.t("Type","نوع"),options:this.kindKeys.map(t=>({value:t,label:this.kindName(t)}))},{key:"people",label:this.t("People","افراد"),options:[{value:"me",label:this.t("Me","من")},{value:"team",label:this.t("Studio team","تیم استودیو")}]},{key:"modified",label:this.t("Modified","آخرین تغییر"),options:[...new Set(this.viewItems().map(t=>t.modified))].sort().reverse().map(t=>({value:t,label:this.date(t)}))},{key:"source",label:this.t("Source","منبع"),options:[{value:"mine",label:this.t("My Drive","درایو من")},{value:"shared",label:this.t("Shared with me","هم‌رسانی‌شده با من")},{value:"computer",label:this.t("Computers","رایانه‌ها")}]}],...ngDevMode?[{debugName:"filterGroups"}]:[]);toggleFilter(t,e){this.filters.update(n=>{const r=n[t]??[];return{...n,[t]:r.includes(e)?r.filter(a=>a!==e):[...r,e]}})}layout=N("list",...ngDevMode?[{debugName:"layout"}]:[]);items=N(Y,...ngDevMode?[{debugName:"items"}]:[]);scope=b(()=>({view:this.view(),folder:this.folder()}),...ngDevMode?[{debugName:"scope"}]:[]);dialog=M({...ngDevMode?{debugName:"dialog"}:{},source:this.scope,computation:()=>null});dialogOpener=null;dismissDialogButton=F("dismissDialogButton",...ngDevMode?[{debugName:"dismissDialogButton"}]:[]);query=M({...ngDevMode?{debugName:"query"}:{},source:this.scope,computation:()=>X()});selection=M({...ngDevMode?{debugName:"selection"}:{},source:()=>({...this.scope(),search:this.search(),kind:JSON.stringify(this.filters())}),computation:()=>({all:!1,keys:[]})});typeControl=F("type",...ngDevMode?[{debugName:"typeControl"}]:[]);folderInput=F("folder",...ngDevMode?[{debugName:"folderInput"}]:[]);creating=M({...ngDevMode?{debugName:"creating"}:{},source:this.scope,computation:()=>!1});desktopSupported=typeof window<"u"&&window.isSecureContext&&typeof window.Notification=="function";alertChoice=N(jt(),...ngDevMode?[{debugName:"alertChoice"}]:[]);requestingAlerts=N(!1,...ngDevMode?[{debugName:"requestingAlerts"}]:[]);notificationSettings=F("notificationSettings",{...ngDevMode?{debugName:"notificationSettings"}:{}});enableAlertsButton=F("enableAlertsButton",...ngDevMode?[{debugName:"enableAlertsButton"}]:[]);message=M({...ngDevMode?{debugName:"message"}:{},source:this.scope,computation:()=>""});icons=k;shortcuts=["my-drive","shared","starred"];kindKeys=Object.keys(R);locale=b(()=>this.english()?"en":"fa",...ngDevMode?[{debugName:"locale"}]:[]);term=b(()=>this.search().trim().toLocaleLowerCase(this.locale()),...ngDevMode?[{debugName:"term"}]:[]);active=b(()=>ce(this.items()),...ngDevMode?[{debugName:"active"}]:[]);currentFolder=b(()=>this.active().find(t=>t.id===this.folder()&&t.kind==="folder"&&t.location===(this.view()==="computers"?"computer":"mine")),...ngDevMode?[{debugName:"currentFolder"}]:[]);path=b(()=>{const t=this.currentFolder();return t?[...G(t,this.items()),t]:[]},...ngDevMode?[{debugName:"path"}]:[]);unavailable=b(()=>!!this.folder()&&!this.currentFolder()&&!this.term(),...ngDevMode?[{debugName:"unavailable"}]:[]);folderHref=Ne;name=H;viewItems=b(()=>{const t=this.view();return this.term()&&t!=="trash"&&t!=="spam"?this.active():Be(t,this.items(),this.folder())},...ngDevMode?[{debugName:"viewItems"}]:[]);rows=b(()=>{const t=this.term(),e=this.filters(),n=(r,a)=>!e[r]?.length||e[r].includes(a);return this.viewItems().filter(r=>n("type",r.kind)&&n("source",r.location)&&n("people",r.location==="shared"?"team":"me")&&n("modified",r.modified)&&(!t||[r.en,r.fa,this.kindName(r.kind)].some(a=>a.toLocaleLowerCase(this.locale()).includes(t)))).map(r=>({...r,name:H(r,this.english()),owner:this.owner(r)}))},...ngDevMode?[{debugName:"rows"}]:[]);menuAnchor=N(null,...ngDevMode?[{debugName:"menuAnchor"}]:[]);menuId=b(()=>this.menuAnchor()?.id,...ngDevMode?[{debugName:"menuId"}]:[]);actionMenu=F("actionMenu",...ngDevMode?[{debugName:"actionMenu"}]:[]);menuActions=b(()=>{const t=this.rows().find(r=>r.id===this.menuId());if(!t)return[];const e="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 3v7m4-7v7",n={label:this.t("View details","نمایش جزئیات"),icon:k.info,run:()=>this.showDriveDialog({kind:"details",id:t.id})};return t.state?[n,{label:t.state==="spam"?this.t("Not spam","هرزنامه نیست"):this.t("Restore","بازگردانی"),icon:k.reset,run:()=>this.move(t)},{label:this.t("Delete forever","حذف برای همیشه"),icon:e,run:()=>this.confirmDelete(t)}]:[{label:this.t("Open","باز کردن"),icon:k.play,run:()=>{this.open(t),t.kind==="folder"&&(window.location.hash=this.folderHref(t))}},{label:t.starred?this.t("Remove star","برداشتن ستاره"):this.t("Add star","ستاره‌دار کردن"),icon:k.star,run:()=>this.toggleStar(t)},n,...t.location==="shared"?[{label:this.t("Report spam","گزارش هرزنامه"),icon:k.warning,run:()=>this.move(t,"spam")}]:[],{label:this.t("Move to Trash","انتقال به زباله‌دان"),icon:e,run:()=>this.move(t,"trash")}]},...ngDevMode?[{debugName:"menuActions"}]:[]);dialogItem=b(()=>{const t=this.dialog();return t&&"id"in t?this.items().find(e=>e.id===t.id):void 0},...ngDevMode?[{debugName:"dialogItem"}]:[]);dialogHeading=b(()=>{const t=this.dialog();if(t?.kind==="result")return this.t("File action completed","عملیات فایل انجام شد");if(t?.kind==="delete")return this.t("Delete sample forever?","نمونه برای همیشه حذف شود؟");const e=this.dialogItem();return e?H(e,this.english()):""},...ngDevMode?[{debugName:"dialogHeading"}]:[]);used=b(()=>this.items().reduce((t,e)=>t+e.size,0),...ngDevMode?[{debugName:"used"}]:[]);quota=15*1024;rowKey=t=>t.id;href=le;showCreate=b(()=>!this.term()&&!this.unavailable()&&(this.view()==="home"||this.view()==="my-drive"),...ngDevMode?[{debugName:"showCreate"}]:[]);injector=fe(ge);nextId=0;constructor(){V(()=>{const t=this.createRequest();t!==this.lastCreateRequest&&(this.lastCreateRequest=t,Q(()=>{this.showCreate()&&this.toggleCreate()}))}),V(()=>{const t=this.actionContext();Q(()=>{const e=this.menuAnchor();e&&e.context!==t&&this.closeActions()})})}actionContext(){return JSON.stringify([this.view(),this.folder(),this.search(),this.filters(),this.layout(),this.english(),this.query()])}toggleActions(t,e,n=!1){const r=this.actionMenu()?.nativeElement;if(!r)return;const a=this.menuAnchor()?.trigger===e;if(this.closeActions(),a){e.focus();return}const _={id:t.id,trigger:e,context:this.actionContext()};this.menuAnchor.set(_),E(()=>{if(this.menuAnchor()!==_||!e.isConnected)return;r.style.maxHeight="",r.showPopover(),this.positionActions(r,e);const w=this.actionEntries(r);w[n?w.length-1:0]?.focus({preventScroll:!0})},{injector:this.injector})}positionActions(t,e){const n=e.getBoundingClientRect(),{clientWidth:r,clientHeight:a}=document.documentElement,_=4,w=8,I=a-n.bottom-_-w,K=n.top-_-w,U=t.offsetHeight>I&&K>I;t.style.maxHeight=Math.max(0,U?K:I)+"px";const me=this.english()?n.right-t.offsetWidth:n.left;t.style.left=Math.max(w,Math.min(me,r-t.offsetWidth-w))+"px",t.style.top=(U?n.top-_-t.offsetHeight:n.bottom+_)+"px"}dismissOutside(t){const e=this.menuAnchor(),n=t.target;e&&!e.trigger.contains(n)&&!this.actionMenu()?.nativeElement.contains(n)&&this.closeActions()}closeActions(t=!1){const e=this.menuAnchor()?.trigger;if(!e)return;const n=this.actionMenu()?.nativeElement;n?.matches(":popover-open")&&n.hidePopover(),this.menuAnchor.set(null),t&&e.isConnected&&e.focus({preventScroll:!0})}actionsKey(t,e){if(t.key==="Escape"||t.key==="Tab"){t.key==="Escape"&&(t.preventDefault(),t.stopPropagation()),this.closeActions(!0);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(t.key))return;t.preventDefault();const n=this.actionEntries(e),r=n.indexOf(t.target),a=t.key==="Home"?0:t.key==="End"?n.length-1:(r+(t.key==="ArrowDown"?1:-1)+n.length)%n.length;n[a]?.focus()}actionEntries(t){return Array.from(t.querySelectorAll("[role=menuitem]"))}runAction(t){this.closeActions(!0),t()}t(t,e){return this.english()?t:e}kindName(t){return R[t][this.english()?0:1]}kindIcon(t){return R[t][2]}title(t){return Ee(t,this.english())}owner(t){return t.location==="shared"?this.t("Studio team","تیم استودیو"):this.t("Me","من")}date(t){return t?new Intl.DateTimeFormat(this.locale(),{dateStyle:"medium",timeZone:"UTC"}).format(new Date(t)):""}size(t){return`${(t/1024).toLocaleString(this.locale(),{maximumFractionDigits:2})} ${this.t("MB","مگابایت")}`}toggleCreate(){this.creating.update(t=>!t),this.creating()&&E(()=>this.folderInput()?.nativeElement.focus(),{injector:this.injector})}open(t,e){if(t.kind==="folder"){this.resetSearch.emit();return}this.showDriveDialog({kind:"preview",id:t.id},e),this.update(t.id,{openedAt:new Date().toISOString()})}showDriveDialog(t,e){const n=!!this.dialog();n||(this.dialogOpener=e??document.activeElement),this.dialog.set(t),n&&E(()=>this.dismissDialogButton()?.nativeElement.focus(),{injector:this.injector})}dismissDriveDialog(){const t=this.dialogOpener,e=this.dismissDialogButton()?.nativeElement.closest("dialog"),n=e?.ownerDocument??document;this.dialogOpener=null,e?.close(),this.dialog.set(null),E(()=>{const r=n.activeElement;!this.dialog()&&(r===n.body||r===e||r&&e?.contains(r))&&(t?.isConnected?t:this.typeControl()?.nativeElement)?.focus({preventScroll:!0})},{injector:this.injector})}confirmDelete(t){t.state&&this.showDriveDialog({kind:"delete",id:t.id})}deleteSample(t){const e=this.dialog();!t.state||e?.kind!=="delete"||e.id!==t.id||(this.items.update(n=>n.filter(r=>r.id!==t.id&&!G(r,n).some(a=>a.id===t.id))),this.selection.set({all:!1,keys:[]}),this.showDriveDialog({kind:"result",text:this.t("Sample permanently deleted.","نمونه برای همیشه حذف شد.")}))}toggleStar(t){this.update(t.id,{starred:!t.starred}),this.showDriveDialog({kind:"result",text:t.starred?this.t("Star removed.","ستاره برداشته شد."):this.t("Added to Starred.","به ستاره‌دارها اضافه شد.")})}move(t,e){this.update(t.id,{state:e}),this.selection.set({all:!1,keys:[]});const n=e==="trash"?this.t("Moved to Trash.","به زباله‌دان منتقل شد."):e==="spam"?this.t("Reported as spam.","به هرزنامه منتقل شد."):this.t("Restored.","بازگردانده شد.");this.showDriveDialog({kind:"result",text:n}),this.notifyDesktop(n)}createFolder(t,e){t.preventDefault();const n=e.trim();n&&(this.items.update(r=>[...r,{id:`folder-${++this.nextId}`,en:n,fa:n,kind:"folder",location:"mine",parent:this.currentFolder()?.id,modified:new Date().toISOString().slice(0,10),size:0}]),this.filters.set({}),this.typeControl()?.nativeElement.focus(),this.creating.set(!1),this.notify(this.t("Sample folder created.","پوشهٔ آزمایشی ساخته شد.")))}reset(){this.closeActions(),this.resetSearch.emit(),this.items.set(Y),this.filters.set({}),this.query.set(X()),this.selection.set({all:!1,keys:[]}),this.layout.set("list"),this.dialog.set(null),this.creating.set(!1),this.message.set(this.t("Sample files restored.","فایل‌های آزمایشی بازنشانی شدند."))}dismissAlerts(){this.setAlertChoice("off"),this.focusAlertSettings()}openAlertSettings(){if(this.alertChoice()==="on"){this.setAlertChoice("off"),this.message.set(this.t("Desktop notifications turned off for the demo.","اعلان‌های دسکتاپ برای دمو خاموش شد."));return}if(this.alertChoice()==="ask"){this.enableAlertsButton()?.nativeElement.focus();return}this.alertChoice.set("ask"),E(()=>this.enableAlertsButton()?.nativeElement.focus(),{injector:this.injector})}async enableAlerts(){if(!(!this.desktopSupported||this.requestingAlerts())){this.requestingAlerts.set(!0);try{if(await window.Notification.requestPermission()==="granted"){this.setAlertChoice("on"),this.notify(this.t("Desktop notifications are on for the demo.","اعلان‌های دسکتاپ برای دمو روشن شد."));return}this.alertsUnavailable()}catch{this.alertsUnavailable()}finally{this.requestingAlerts.set(!1),this.focusAlertSettings()}}}alertsUnavailable(){this.setAlertChoice("off"),this.message.set(this.t("Desktop notifications are unavailable. Updates still appear here.","اعلان دسکتاپ در دسترس نیست؛ پیام‌ها همچنان اینجا نمایش داده می‌شوند."))}focusAlertSettings(){this.notificationSettings()?.nativeElement.focus()}setAlertChoice(t){this.alertChoice.set(t);try{localStorage.setItem(pe,t)}catch{}}notify(t){this.message.set(t),this.notifyDesktop(t)}notifyDesktop(t){if(!(!this.desktopSupported||this.alertChoice()!=="on"||window.Notification.permission!=="granted"))try{new window.Notification(this.t("Baft Drive demo","دموی درایو بافت"),{body:t,lang:this.locale(),dir:this.english()?"ltr":"rtl",tag:"baft-drive-demo"})}catch{}}update(t,e){this.items.update(n=>n.map(r=>r.id===t?{...r,...e}:r))}static ɵfac=function(e){return new(e||q)};static ɵcmp=Ce({type:q,selectors:[["app-drive-workspace"]],viewQuery:function(e,n){e&1&&be(n.dismissDialogButton,qe,5)(n.typeControl,$e,5)(n.folderInput,Ie,5)(n.notificationSettings,He,5,re)(n.enableAlertsButton,Re,5)(n.actionMenu,je,5),e&2&&ke(6)},hostBindings:function(e,n){e&1&&f("pointerdown",function(a){return n.dismissOutside(a)},Pe)("resize",function(){return n.closeActions(!0)},Te)},inputs:{view:[1,"view"],folder:[1,"folder"],english:[1,"english"],search:[1,"search"],createRequest:[1,"createRequest"]},outputs:{resetSearch:"resetSearch"},decls:37,vars:22,consts:[["fileName",""],["actions",""],["actionMenu",""],["type",""],["notificationSettings",""],["folder",""],["fileButton",""],["trigger",""],["dismissDialogButton",""],["enableAlertsButton",""],[1,"drive-note"],[1,"drive-shortcuts"],[1,"drive-breadcrumb"],["aria-labelledby","drive-storage-title",1,"drive-storage"],[1,"drive-toolbar"],["id","drive-filters","role","group",1,"drive-filters"],["name","drive-filter"],["type","button","app-button","","variant","ghost"],["role","group",1,"drive-layout"],["type","button",3,"click"],["app-button","","type","button","variant","ghost","aria-controls","drive-notification-prompt"],["app-button","","type","button","variant","ghost",3,"click"],["id","drive-new",3,"hidden"],["role","status",1,"drive-note"],["variant","list","sortable","","selectable","",3,"locale","rows","rowKey","label","query","selection","rowActions","emptyText"],["id","drive-item-actions","popover","manual","role","menu",1,"drive-item-actions",3,"keydown"],["type","button","role","menuitem","tabindex","-1"],[3,"heading","showClose"],["id","drive-notification-prompt","aria-labelledby","drive-notification-title",1,"drive-notification-prompt"],[3,"href"],["aria-hidden","true"],["aria-current","page"],["id","drive-storage-title"],["min","0","aria-labelledby","drive-storage-title",3,"max","value"],["role","group",1,"drive-filter-options"],["type","checkbox",3,"change","checked"],["type","button","app-button","","variant","ghost",3,"click"],["app-button","","type","button","variant","ghost","aria-controls","drive-notification-prompt",3,"click"],[1,"drive-toolbar",3,"submit"],["required","","maxlength","60"],["app-button","","type","submit"],[1,"drive-file-name"],["viewBox","0 0 24 24","aria-hidden","true"],[1,"drive-open",3,"href"],["type","button","aria-haspopup","dialog",1,"drive-open"],["viewBox","0 0 24 24","role","img",1,"drive-star"],[1,"drive-open",3,"click","href"],["type","button","aria-haspopup","dialog",1,"drive-open",3,"click"],["type","button","aria-haspopup","menu","aria-controls","drive-item-actions",1,"drive-more",3,"click","keydown.arrowdown","keydown.arrowup"],["viewBox","0 0 24 24","fill","currentColor","aria-hidden","true"],["cx","12","cy","5","r","1.7"],["cx","12","cy","12","r","1.7"],["cx","12","cy","19","r","1.7"],["variant","list","sortable","","selectable","",3,"queryChange","selectionChange","locale","rows","rowKey","label","query","selection","rowActions","emptyText"],["uiGridColumn","name",3,"header","width"],["uiGridColumn","owner",3,"header","width"],["uiGridColumn","modified",3,"header","width"],["uiGridColumn","openedAt",3,"header","width"],["uiGridColumn","size",3,"header","width"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],["role","status"],[1,"drive-card-grid"],[1,"drive-card-title"],["type","button","role","menuitem","tabindex","-1",3,"click"],[3,"dismissed","heading","showClose"],["type","button","autofocus","",3,"click"],["type","button",1,"danger"],["type","button",1,"danger",3,"click"],["type","button"],["id","drive-notification-title"],["type","button",1,"drive-notification-enable",3,"click"],["type","button",1,"drive-notification-dismiss",3,"click"],["d","m6 6 12 12M18 6 6 18"]],template:function(e,n){if(e&1){const r=y();s(0,"p",10),c(1),l(),p(2,Ve,3,1,"nav",11),p(3,Xe,5,3,"nav",12),p(4,Ye,6,6,"section",13),s(5,"div",14)(6,"div",15),P(7,nt,8,5,"details",16,Ge),p(9,it,2,1,"button",17),l(),s(10,"div",18)(11,"button",19),f("click",function(){return n.layout.set("list")}),c(12),l(),s(13,"button",19),f("click",function(){return n.layout.set("grid")}),c(14),l()(),p(15,rt,3,2,"button",20),s(16,"button",21),f("click",function(){return n.reset()}),c(17),l()(),s(18,"div",22),p(19,ot,7,2,"form",14),l(),s(20,"p",23),c(21),l(),p(22,ut,2,1,"h2")(23,at,2,1,"h2"),ve(24),T(25,pt,7,4,"ng-template",null,0,Z)(27,mt,6,2,"ng-template",null,1,Z),p(29,yt,6,15,"baft-data-grid",24)(30,At,4,1),s(31,"div",25,2),f("keydown",function(_){C(r);const w=x(32);return g(n.actionsKey(_,w))}),P(33,Dt,4,2,"button",26,Le),l(),p(35,Ht,8,5,"baft-dialog",27),p(36,Rt,11,6,"aside",28)}if(e&2){let r;o(),d(n.t("Drive demo · Sample files only. Changes are temporary.","دموی درایو · فقط فایل‌های نمونه. تغییرات موقتی‌اند.")),o(),m(n.view()==="home"&&!n.term()?2:-1),o(),m(n.folder()&&!n.term()?3:-1),o(),m(n.view()==="storage"&&!n.term()?4:-1),o(2),v("aria-label",n.t("Search filters","فیلترهای جست‌وجو")),o(),S(n.filterGroups()),o(2),m(n.hasFilters()?9:-1),o(),v("aria-label",n.t("File layout","چیدمان فایل‌ها")),o(),v("aria-pressed",n.layout()==="list"),o(),d(n.t("List","فهرست")),o(),v("aria-pressed",n.layout()==="grid"),o(),d(n.t("Grid","شبکه")),o(),m(n.desktopSupported?15:-1),o(2),d(n.t("Reset demo","بازنشانی دمو")),o(),h("hidden",!n.showCreate()||!n.creating()),o(),m(n.showCreate()&&n.creating()?19:-1),o(2),d(n.message()),o(),m(n.term()?22:n.view()==="home"?23:-1),o(2),he(n.unavailable()?n.t("This sample folder is unavailable. Use the folder path to return.","این پوشه در دسترس نیست. از مسیر پوشه برگردید."):n.term()||n.hasFilters()?n.t("No files match your filters.","فایلی با این فیلترها پیدا نشد."):n.t("No sample files in this view.","در این نما فایل نمونه‌ای نیست.")),o(5),m(n.layout()==="list"?29:30),o(2),v("aria-label",n.t("File actions","عملیات فایل")),o(2),S(n.menuActions()),o(2),m((r=n.dialog())?35:-1,r),o(),m(n.desktopSupported&&n.alertChoice()==="ask"?36:-1)}},dependencies:[ee,oe,ue,ae,se],styles:[`[_nghost-%COMP%] { display: block; min-inline-size: 0; }\r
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
.drive-card-grid[_ngcontent-%COMP%] {\r
  list-style: none; padding: 0; margin: var(--ui-space-3) 0;\r
  display: grid; gap: var(--ui-space-3);\r
  \r
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));\r
}\r
.drive-card-grid[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], .drive-storage[_ngcontent-%COMP%] { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); padding: var(--ui-space-3); overflow-wrap: anywhere; }\r
.drive-card-title[_ngcontent-%COMP%] { justify-content: space-between; }\r
.drive-card-title[_ngcontent-%COMP%]   .drive-more[_ngcontent-%COMP%] { flex: none; margin: 0; }\r
.drive-card-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .drive-storage[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { color: var(--ui-text-muted); }\r
.drive-storage[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin-block: 0 var(--ui-space-2); }\r
.drive-storage[_ngcontent-%COMP%]   meter[_ngcontent-%COMP%] { width: min(100%, 28rem); }\r
baft-dialog[_ngcontent-%COMP%] { overflow-wrap: anywhere; }\r
[_ngcontent-%COMP%]:where(button, select, input, a):focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); outline-offset: -2px; }\r
@media (forced-colors: active) { .drive-layout[_ngcontent-%COMP%]   button[aria-pressed=true][_ngcontent-%COMP%] { outline: 1px solid Highlight; outline-offset: -2px; } }\r
\r
.drive-breadcrumb[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); overflow-wrap: anywhere; }\r
.drive-breadcrumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .drive-open[_ngcontent-%COMP%]:hover { text-decoration: underline; text-underline-offset: .15em; }\r
.drive-open[_ngcontent-%COMP%] { font: inherit; color: inherit; background: transparent; border: 0; padding: 0 var(--ui-space-1); text-align: start; text-decoration: none; cursor: pointer; min-block-size: var(--ui-control-compact); display: inline-flex; align-items: center; overflow-wrap: anywhere; }\r
\r
.drive-notification-prompt[_ngcontent-%COMP%] {\r
  position: fixed; z-index: 20; inset-inline-start: max(var(--ui-space-4), env(safe-area-inset-left));\r
  inset-block-end: max(var(--ui-space-4), env(safe-area-inset-bottom));\r
  box-sizing: border-box; inline-size: min(29rem, calc(100% - 2 * var(--ui-space-4)));\r
  display: grid; grid-template-columns: auto minmax(0, 1fr) auto auto; align-items: center;\r
  gap: var(--ui-space-2); padding: var(--ui-space-2) var(--ui-space-3);\r
  color: #f2f2f2; background: #1f1f1f; border: 1px solid transparent;\r
  border-radius: var(--ui-radius-sm); box-shadow: var(--ui-shadow-md); font-size: var(--ui-font-sm);\r
}\r
.drive-notification-prompt[_ngcontent-%COMP%]:dir(rtl) { inset-inline-start: max(var(--ui-space-4), env(safe-area-inset-right)); }\r
.drive-notification-prompt[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; overflow-wrap: anywhere; }\r
.drive-notification-prompt[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { inline-size: 1.25rem; block-size: 1.25rem; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }\r
.drive-notification-prompt[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r
  min-block-size: var(--ui-control-touch); padding-inline: var(--ui-space-2); color: inherit; background: transparent;\r
  border: 0; border-radius: var(--ui-radius-sm); font: inherit; cursor: pointer;\r
}\r
.drive-notification-prompt[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover { background: rgb(255 255 255 / .12); }\r
.drive-notification-prompt[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }\r
.drive-notification-prompt[_ngcontent-%COMP%]   .drive-notification-enable[_ngcontent-%COMP%] { color: #a8c7fa; font-weight: 600; }\r
.drive-notification-dismiss[_ngcontent-%COMP%] { display: grid; place-items: center; inline-size: var(--ui-control-touch); }\r
@media (max-width: 400px) {\r
  .drive-notification-prompt[_ngcontent-%COMP%] { grid-template-columns: auto minmax(0, 1fr) auto; }\r
  .drive-notification-enable[_ngcontent-%COMP%] { grid-row: 2; grid-column: 2; justify-self: start; }\r
  .drive-notification-dismiss[_ngcontent-%COMP%] { grid-row: 1; grid-column: 3; }\r
}\r
@media (forced-colors: active) {\r
  .drive-notification-prompt[_ngcontent-%COMP%] { border-color: CanvasText; }\r
  .drive-notification-prompt[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { color: ButtonText; }\r
  .drive-notification-prompt[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible { outline-color: Highlight; }\r
}\r
\r
.drive-item-actions[_ngcontent-%COMP%] {\r
  position: fixed; inset: auto; margin: 0; box-sizing: border-box;\r
  inline-size: min(15rem, calc(100vw - 16px)); overflow: auto; overscroll-behavior: contain;\r
  padding: var(--ui-space-1) 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);\r
  background: var(--ui-surface); color: var(--ui-text); box-shadow: var(--ui-shadow-md);\r
}\r
.drive-item-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r
  display: flex; align-items: center; gap: var(--ui-space-3); inline-size: 100%;\r
  min-block-size: var(--ui-control-touch); padding: var(--ui-space-1) var(--ui-space-3);\r
  border: 0; background: transparent; color: inherit; font: inherit; text-align: start; cursor: pointer;\r
}\r
.drive-item-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:is(:hover, :focus-visible) { background: var(--ui-surface-muted); }\r
.drive-item-actions[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] { flex: none; inline-size: 1.125rem; block-size: 1.125rem; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }\r
\r
.drive-filters[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }\r
.drive-filters[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\r
  display: flex; align-items: center; gap: .65rem; cursor: pointer; list-style: none;\r
  border: 1px solid var(--ui-control-border); border-radius: .5rem; padding: .3rem .75rem;\r
  font-size: var(--ui-font-sm); background: var(--ui-surface); color: var(--ui-text);\r
}\r
.drive-filters[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]::-webkit-details-marker { display: none; }\r
.drive-filters[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]::after { content: ''; border: .25rem solid transparent; border-block-start-color: currentColor; translate: 0 .12rem; }\r
.drive-filters[_ngcontent-%COMP%]   summary.active[_ngcontent-%COMP%] { background: var(--ui-info-surface); color: var(--ui-info); }\r
.drive-filter-options[_ngcontent-%COMP%] {\r
  position: absolute; z-index: 4; min-inline-size: 9rem; max-inline-size: min(16rem, 75vw); max-block-size: 14rem; overflow: auto;\r
  padding: .4rem; border: 1px solid var(--ui-border); border-radius: .5rem;\r
  background: var(--ui-surface); color: var(--ui-text); box-shadow: var(--ui-shadow-md);\r
}\r
.drive-filter-options[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { display: flex; min-block-size: 2rem; padding-inline: .35rem; cursor: pointer; }\r
.drive-filter-options[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:hover { background: var(--ui-surface-muted); }`]})}(typeof ngDevMode>"u"||ngDevMode)&&ye(q,[{type:we,args:[{selector:"app-drive-workspace",host:{"(document:pointerdown)":"dismissOutside($event)","(window:resize)":"closeActions(true)"},imports:[ee,oe,ue,ae,se],template:`<p class="drive-note">{{ t('Drive demo · Sample files only. Changes are temporary.', 'دموی درایو · فقط فایل‌های نمونه. تغییرات موقتی‌اند.') }}</p>\r
@if (view() === 'home' && !term()) {\r
  <nav class="drive-shortcuts" [attr.aria-label]="t('Shortcuts', 'میان‌برها')">\r
    @for (link of shortcuts; track link) {\r
      <!-- These links use the same routes as the sidebar. -->\r
      <a [href]="href(link)">{{ title(link) }}</a>\r
    }\r
  </nav>\r
}\r
@if (folder() && !term()) {\r
  <nav class="drive-breadcrumb" [attr.aria-label]="t('Folder path', 'مسیر پوشه')">\r
    <a [href]="href(view())">{{ title(view()) }}</a>\r
    @for (entry of path(); track entry.id; let last = $last) {\r
      <span aria-hidden="true"> / </span>\r
      @if (last) { <bdi aria-current="page">{{ name(entry, english()) }}</bdi> }\r
      @else { <a [href]="folderHref(entry)"><bdi>{{ name(entry, english()) }}</bdi></a> }\r
    }\r
  </nav>\r
}\r
@if (view() === 'storage' && !term()) {\r
  <section class="drive-storage" aria-labelledby="drive-storage-title">\r
    <h2 id="drive-storage-title">{{ t('Sample storage used', 'فضای مصرف‌شدهٔ نمونه') }}</h2>\r
    <meter min="0" [max]="quota" [value]="used()" aria-labelledby="drive-storage-title"></meter>\r
    <p>{{ size(used()) }} / {{ size(quota) }} · {{ t('Includes sample items in Trash and Spam.', 'شامل موارد نمونه در زباله‌دان و هرزنامه.') }}</p>\r
  </section>\r
}\r
<div class="drive-toolbar">\r
  <div id="drive-filters" class="drive-filters" role="group" [attr.aria-label]="t('Search filters','فیلترهای جست‌وجو')">\r
    @for (group of filterGroups(); track group.key) {\r
      <details name="drive-filter">\r
        <summary #type [class.active]="filters()[group.key]?.length">{{ group.label }}\r
          @if (filters()[group.key]?.length; as count) { <span>({{ count }})</span> }\r
        </summary>\r
        <div class="drive-filter-options" role="group" [attr.aria-label]="group.label">\r
          @for (option of group.options; track option.value) {\r
            <label><input type="checkbox" [checked]="filters()[group.key]?.includes(option.value) ?? false" (change)="toggleFilter(group.key,option.value)" />{{ option.label }}</label>\r
          }\r
        </div>\r
      </details>\r
    }\r
    @if (hasFilters()) { <button type="button" app-button variant="ghost" (click)="filters.set({})">{{ t('Clear filters','پاک کردن فیلترها') }}</button> }\r
  </div>\r
  <div class="drive-layout" role="group" [attr.aria-label]="t('File layout', 'چیدمان فایل‌ها')">\r
    <button type="button" [attr.aria-pressed]="layout() === 'list'" (click)="layout.set('list')">{{ t('List', 'فهرست') }}</button>\r
    <button type="button" [attr.aria-pressed]="layout() === 'grid'" (click)="layout.set('grid')">{{ t('Grid', 'شبکه') }}</button>\r
  </div>\r
  @if (desktopSupported) {\r
    <button #notificationSettings app-button type="button" variant="ghost" aria-controls="drive-notification-prompt" [attr.aria-expanded]="alertChoice() === 'ask'" (click)="openAlertSettings()">\r
      {{ alertChoice() === 'on' ? t('Turn off desktop notifications', 'خاموش کردن اعلان‌های دسکتاپ') : t('Desktop notifications', 'اعلان‌های دسکتاپ') }}\r
    </button>\r
  }\r
  <button app-button type="button" variant="ghost" (click)="reset()">{{ t('Reset demo', 'بازنشانی دمو') }}</button>\r
</div>\r
<div id="drive-new" [hidden]="!showCreate() || !creating()">\r
  @if (showCreate() && creating()) {\r
    <form class="drive-toolbar" (submit)="createFolder($event, folder.value)">\r
      <label>{{ t('Folder name', 'نام پوشه') }} <input #folder required maxlength="60" /></label>\r
      <button app-button type="submit">{{ t('Create folder', 'ساخت پوشه') }}</button>\r
    </form>\r
  }\r
</div>\r
<p class="drive-note" role="status">{{ message() }}</p>\r
@if (term()) { <h2>{{ t('Search results', 'نتیجه‌های جست‌وجو') }}</h2> }\r
@else if (view() === 'home') { <h2>{{ t('Suggested files', 'فایل‌های پیشنهادی') }}</h2> }\r
@let empty = unavailable() ? t('This sample folder is unavailable. Use the folder path to return.', 'این پوشه در دسترس نیست. از مسیر پوشه برگردید.') : term() || hasFilters() ? t('No files match your filters.', 'فایلی با این فیلترها پیدا نشد.') : t('No sample files in this view.', 'در این نما فایل نمونه‌ای نیست.');\r
<ng-template #fileName let-item>\r
  <span class="drive-file-name">\r
    <svg viewBox="0 0 24 24" [attr.data-kind]="item.kind" aria-hidden="true"><path [attr.d]="kindIcon(item.kind)" /></svg>\r
    @if (item.state) { <bdi>{{ item.name }}</bdi> }\r
    @else if (item.kind === 'folder') {\r
      <a class="drive-open" [href]="folderHref(item)" (click)="open(item)"><bdi>{{ item.name }}</bdi></a>\r
    } @else {\r
      <button #fileButton class="drive-open" type="button" aria-haspopup="dialog" (click)="open(item, fileButton)"><bdi>{{ item.name }}</bdi></button>\r
    }\r
    @if (item.starred) { <svg class="drive-star" viewBox="0 0 24 24" role="img" [attr.aria-label]="t('Starred', 'ستاره‌دار')"><path [attr.d]="icons.star" /></svg> }\r
  </span>\r
</ng-template>\r
<ng-template #actions let-item>\r
  <button #trigger class="drive-more" type="button" aria-haspopup="menu" aria-controls="drive-item-actions" [attr.aria-expanded]="menuId() === item.id"\r
    [attr.aria-label]="t('More actions for ', 'عملیات بیشتر برای ') + item.name" (click)="toggleActions(item, trigger)"\r
    (keydown.arrowdown)="$event.preventDefault(); toggleActions(item, trigger)" (keydown.arrowup)="$event.preventDefault(); toggleActions(item, trigger, true)">\r
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>\r
  </button>\r
</ng-template>\r
@if (layout() === 'list') {\r
  <baft-data-grid variant="list" sortable selectable [locale]="locale()" [rows]="rows()" [rowKey]="rowKey"\r
    [label]="title(view())" [(query)]="query" [(selection)]="selection" [rowActions]="actions" [emptyText]="empty">\r
    <ng-template uiGridColumn="name" [header]="t('Name', 'نام')" [width]="180" let-item>\r
      <ng-container [ngTemplateOutlet]="fileName" [ngTemplateOutletContext]="{$implicit:item}" />\r
    </ng-template>\r
    @if (view() !== 'my-drive' || term()) {\r
      <ng-template uiGridColumn="owner" [header]="t('Owner', 'مالک')" [width]="100" let-item>{{ item.owner }}</ng-template>\r
    }\r
    <ng-template uiGridColumn="modified" [header]="t('Date modified', 'آخرین تغییر')" [width]="124" let-item>{{ date(item.modified) }}</ng-template>\r
    @if (view() === 'recent' && !term()) {\r
      <ng-template uiGridColumn="openedAt" [header]="t('Last opened', 'آخرین باز شدن')" [width]="124" let-item>{{ date(item.openedAt) }}</ng-template>\r
    }\r
    @if (view() === 'storage') {\r
      <ng-template uiGridColumn="size" [header]="t('File size', 'حجم فایل')" [width]="100" let-item>{{ size(item.size) }}</ng-template>\r
    }\r
  </baft-data-grid>\r
} @else {\r
  @if (rows().length === 0) { <p role="status">{{ empty }}</p> }\r
  <ul class="drive-card-grid">\r
    @for (item of rows(); track item.id) {\r
      <li><div class="drive-card-title"><ng-container [ngTemplateOutlet]="fileName" [ngTemplateOutletContext]="{$implicit:item}" />\r
        <ng-container [ngTemplateOutlet]="actions" [ngTemplateOutletContext]="{$implicit:item}" /></div>\r
        <small>{{ kindName(item.kind) }} · {{ view() === 'storage' ? size(item.size) : date(view() === 'recent' && !term() ? item.openedAt : item.modified) }}</small>\r
      </li>\r
    }\r
  </ul>\r
}\r
<div #actionMenu id="drive-item-actions" class="drive-item-actions" popover="manual" role="menu"\r
  [attr.aria-label]="t('File actions', 'عملیات فایل')" (keydown)="actionsKey($event, actionMenu)">\r
  @for (action of menuActions(); track action.label) {\r
    <button type="button" role="menuitem" tabindex="-1" (click)="runAction(action.run)">\r
      <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="action.icon" /></svg>\r
      {{ action.label }}\r
    </button>\r
  }\r
</div>\r
@if (dialog(); as current) {\r
  <baft-dialog [heading]="dialogHeading()" [showClose]="false" (dismissed)="dismissDriveDialog()">\r
    @if (current.kind === 'result') {\r
      <p>{{ current.text }}</p>\r
    } @else if (dialogItem(); as item) {\r
      @if (current.kind === 'delete') {\r
        <p><bdi>{{ name(item, english()) }}</bdi></p>\r
        <p>{{ t('Delete this sample and any contents? Reset demo can recover the original samples.', 'این نمونه و محتویات آن حذف شوند؟ بازنشانی دمو نمونه‌های اولیه را برمی‌گرداند.') }}</p>\r
      } @else {\r
        <p>{{ kindName(item.kind) }} · {{ owner(item) }} · {{ date(item.modified) }}</p>\r
        @if (current.kind === 'preview') {\r
          <h3>{{ t('Sample preview', 'پیش‌نمایش نمونه') }}</h3>\r
          @switch (item.kind) {\r
            @case ('document') { <p>{{ t('Agenda: review the draft, collect feedback, and confirm the next milestone.', 'دستور جلسه: مرور پیش‌نویس، جمع‌آوری بازخورد و تأیید گام بعدی.') }}</p> }\r
            @case ('sheet') { <p>{{ t('Sample rows: planning (3 items), review (2 items), delivery (1 item).', 'ردیف‌های نمونه: برنامه‌ریزی (۳ مورد)، بازبینی (۲ مورد)، تحویل (۱ مورد).') }}</p> }\r
            @case ('pdf') { <p>{{ t('Page 1 · Sample handoff: review the checklist before publication.', 'صفحهٔ ۱ · تحویل نمونه: پیش از انتشار، چک‌لیست را مرور کنید.') }}</p> }\r
          }\r
        }\r
      }\r
    }\r
    <footer>\r
      <button #dismissDialogButton type="button" autofocus (click)="dismissDriveDialog()">\r
        {{ current.kind === 'delete' ? t('Cancel', 'انصراف') : t('Close', 'بستن') }}\r
      </button>\r
      @if (dialogItem(); as item) {\r
        @if (current.kind === 'delete') {\r
          <button type="button" class="danger" (click)="deleteSample(item)">{{ t('Confirm deletion', 'تأیید حذف') }}</button>\r
        } @else if (current.kind === 'details') {\r
          @if (item.state) {\r
            <button type="button" (click)="move(item)">{{ item.state === 'spam' ? t('Not spam', 'هرزنامه نیست') : t('Restore', 'بازگردانی') }}</button>\r
            <button type="button" class="danger" (click)="confirmDelete(item)">{{ t('Delete forever', 'حذف برای همیشه') }}</button>\r
          } @else {\r
            <button type="button" (click)="toggleStar(item)">{{ item.starred ? t('Remove star', 'برداشتن ستاره') : t('Add star', 'ستاره‌دار کردن') }}</button>\r
            @if (item.location === 'shared') {\r
              <button type="button" (click)="move(item, 'spam')">{{ t('Report spam', 'گزارش هرزنامه') }}</button>\r
            }\r
            <button type="button" class="danger" (click)="move(item, 'trash')">{{ t('Move to Trash', 'انتقال به زباله‌دان') }}</button>\r
          }\r
        }\r
      }\r
    </footer>\r
  </baft-dialog>\r
}\r
\r
@if (desktopSupported && alertChoice() === 'ask') {\r
  <aside id="drive-notification-prompt" class="drive-notification-prompt" aria-labelledby="drive-notification-title">\r
    <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons.bell" /></svg>\r
    <p id="drive-notification-title">{{ t('Get desktop notifications for important demo events.', 'برای رویدادهای مهم دمو اعلان دسکتاپ بگیرید.') }}</p>\r
    <button #enableAlertsButton type="button" class="drive-notification-enable" [attr.aria-disabled]="requestingAlerts() || null" (click)="enableAlerts()">\r
      {{ requestingAlerts() ? t('Waiting…', 'منتظر اجازه…') : t('Turn on', 'فعال کردن') }}\r
    </button>\r
    <button type="button" class="drive-notification-dismiss" [attr.aria-disabled]="requestingAlerts() || null"\r
      [attr.aria-label]="t('Dismiss notification prompt', 'بستن پیشنهاد اعلان')" (click)="!requestingAlerts() && dismissAlerts()">\r
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>\r
    </button>\r
  </aside>\r
}\r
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
.drive-card-grid {\r
  list-style: none; padding: 0; margin: var(--ui-space-3) 0;\r
  display: grid; gap: var(--ui-space-3);\r
  /* Keep the same tracks when a folder or filtered result has fewer items. */\r
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));\r
}\r
.drive-card-grid li, .drive-storage { border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md); padding: var(--ui-space-3); overflow-wrap: anywhere; }\r
.drive-card-title { justify-content: space-between; }\r
.drive-card-title .drive-more { flex: none; margin: 0; }\r
.drive-card-grid small, .drive-storage p { color: var(--ui-text-muted); }\r
.drive-storage h2 { margin-block: 0 var(--ui-space-2); }\r
.drive-storage meter { width: min(100%, 28rem); }\r
baft-dialog { overflow-wrap: anywhere; }\r
:where(button, select, input, a):focus-visible { outline: var(--ui-focus-width) solid var(--ui-primary); outline-offset: -2px; }\r
@media (forced-colors: active) { .drive-layout button[aria-pressed=true] { outline: 1px solid Highlight; outline-offset: -2px; } }\r
\r
.drive-breadcrumb { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); overflow-wrap: anywhere; }\r
.drive-breadcrumb a, .drive-open:hover { text-decoration: underline; text-underline-offset: .15em; }\r
.drive-open { font: inherit; color: inherit; background: transparent; border: 0; padding: 0 var(--ui-space-1); text-align: start; text-decoration: none; cursor: pointer; min-block-size: var(--ui-control-compact); display: inline-flex; align-items: center; overflow-wrap: anywhere; }\r
\r
.drive-notification-prompt {\r
  position: fixed; z-index: 20; inset-inline-start: max(var(--ui-space-4), env(safe-area-inset-left));\r
  inset-block-end: max(var(--ui-space-4), env(safe-area-inset-bottom));\r
  box-sizing: border-box; inline-size: min(29rem, calc(100% - 2 * var(--ui-space-4)));\r
  display: grid; grid-template-columns: auto minmax(0, 1fr) auto auto; align-items: center;\r
  gap: var(--ui-space-2); padding: var(--ui-space-2) var(--ui-space-3);\r
  color: #f2f2f2; background: #1f1f1f; border: 1px solid transparent;\r
  border-radius: var(--ui-radius-sm); box-shadow: var(--ui-shadow-md); font-size: var(--ui-font-sm);\r
}\r
.drive-notification-prompt:dir(rtl) { inset-inline-start: max(var(--ui-space-4), env(safe-area-inset-right)); }\r
.drive-notification-prompt p { margin: 0; overflow-wrap: anywhere; }\r
.drive-notification-prompt svg { inline-size: 1.25rem; block-size: 1.25rem; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }\r
.drive-notification-prompt button {\r
  min-block-size: var(--ui-control-touch); padding-inline: var(--ui-space-2); color: inherit; background: transparent;\r
  border: 0; border-radius: var(--ui-radius-sm); font: inherit; cursor: pointer;\r
}\r
.drive-notification-prompt button:hover { background: rgb(255 255 255 / .12); }\r
.drive-notification-prompt button:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }\r
.drive-notification-prompt .drive-notification-enable { color: #a8c7fa; font-weight: 600; }\r
.drive-notification-dismiss { display: grid; place-items: center; inline-size: var(--ui-control-touch); }\r
@media (max-width: 400px) {\r
  .drive-notification-prompt { grid-template-columns: auto minmax(0, 1fr) auto; }\r
  .drive-notification-enable { grid-row: 2; grid-column: 2; justify-self: start; }\r
  .drive-notification-dismiss { grid-row: 1; grid-column: 3; }\r
}\r
@media (forced-colors: active) {\r
  .drive-notification-prompt { border-color: CanvasText; }\r
  .drive-notification-prompt button { color: ButtonText; }\r
  .drive-notification-prompt button:focus-visible { outline-color: Highlight; }\r
}\r
\r
.drive-item-actions {\r
  position: fixed; inset: auto; margin: 0; box-sizing: border-box;\r
  inline-size: min(15rem, calc(100vw - 16px)); overflow: auto; overscroll-behavior: contain;\r
  padding: var(--ui-space-1) 0; border: 1px solid var(--ui-border); border-radius: var(--ui-radius-md);\r
  background: var(--ui-surface); color: var(--ui-text); box-shadow: var(--ui-shadow-md);\r
}\r
.drive-item-actions button {\r
  display: flex; align-items: center; gap: var(--ui-space-3); inline-size: 100%;\r
  min-block-size: var(--ui-control-touch); padding: var(--ui-space-1) var(--ui-space-3);\r
  border: 0; background: transparent; color: inherit; font: inherit; text-align: start; cursor: pointer;\r
}\r
.drive-item-actions button:is(:hover, :focus-visible) { background: var(--ui-surface-muted); }\r
.drive-item-actions svg { flex: none; inline-size: 1.125rem; block-size: 1.125rem; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }\r
\r
.drive-filters { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-2); }\r
.drive-filters summary {\r
  display: flex; align-items: center; gap: .65rem; cursor: pointer; list-style: none;\r
  border: 1px solid var(--ui-control-border); border-radius: .5rem; padding: .3rem .75rem;\r
  font-size: var(--ui-font-sm); background: var(--ui-surface); color: var(--ui-text);\r
}\r
.drive-filters summary::-webkit-details-marker { display: none; }\r
.drive-filters summary::after { content: ''; border: .25rem solid transparent; border-block-start-color: currentColor; translate: 0 .12rem; }\r
.drive-filters summary.active { background: var(--ui-info-surface); color: var(--ui-info); }\r
.drive-filter-options {\r
  position: absolute; z-index: 4; min-inline-size: 9rem; max-inline-size: min(16rem, 75vw); max-block-size: 14rem; overflow: auto;\r
  padding: .4rem; border: 1px solid var(--ui-border); border-radius: .5rem;\r
  background: var(--ui-surface); color: var(--ui-text); box-shadow: var(--ui-shadow-md);\r
}\r
.drive-filter-options label { display: flex; min-block-size: 2rem; padding-inline: .35rem; cursor: pointer; }\r
.drive-filter-options label:hover { background: var(--ui-surface-muted); }\r
`]}]}],()=>[],{view:[{type:B,args:[{isSignal:!0,alias:"view",required:!1}]}],folder:[{type:B,args:[{isSignal:!0,alias:"folder",required:!1}]}],english:[{type:B,args:[{isSignal:!0,alias:"english",required:!1}]}],search:[{type:B,args:[{isSignal:!0,alias:"search",required:!1}]}],createRequest:[{type:B,args:[{isSignal:!0,alias:"createRequest",required:!1}]}],resetSearch:[{type:Se,args:["resetSearch"]}],dismissDialogButton:[{type:O,args:["dismissDialogButton",{isSignal:!0}]}],typeControl:[{type:O,args:["type",{isSignal:!0}]}],folderInput:[{type:O,args:["folder",{isSignal:!0}]}],notificationSettings:[{type:O,args:["notificationSettings",{read:re,isSignal:!0}]}],enableAlertsButton:[{type:O,args:["enableAlertsButton",{isSignal:!0}]}],actionMenu:[{type:O,args:["actionMenu",{isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&xe(q,{className:"DriveWorkspaceComponent",filePath:"examples/drive-workspace.component.ts",lineNumber:29});export{q as DriveWorkspaceComponent};
