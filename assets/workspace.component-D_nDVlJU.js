import{s as v,ɵ as nt,a as K,I as it,i as P,b as y,D as Eu,c as ou,d as Iu,v as B,l as W,e as G,f as X,g as at,h as r,j as mu,k as s,m as o,n as m,o as h,p as i,q as b,r as _,t as d,u as A,w as Mu,x as Tu,V as rt,C as uu,y as tu,z as eu,E as M,A as z,B as O,F as c,G as w,H as C,J as x,N as Nu,K as Ru,L as nu,M as iu,O as F,P as f,Q as g,R as fu,S as ot,T as st,U as dt,W as lt,X as E,Y as Z,Z as k,_ as D,$ as su,a0 as ct,a1 as Pu,a2 as du,a3 as Ct,a4 as Ou,a5 as Su,a6 as pt}from"./_dom_renderer-chunk-B9S79-rk.js";import{c as mt,b as R,U as N,a as L,d as ft,F as Lu,e as S,V as Q,f as qu,E as lu,R as cu,ɵ as _u,N as $u,g as Bu,D as zu,S as gt,h as Uu,i as bu,j as Vu,k as ju,l as Hu,m as Gu,n as Ku,o as Cu,p as Wu,q as Zu,r as _t,s as pu,B as Qu,t as Yu,u as Ju}from"./exact-amount.directive-CvmfXmQG.js";import{t as bt,a as vt}from"./rxjs-interop-CPVYbrgI.js";function ht(n){return typeof n=="boolean"||typeof n=="number"&&Number.isFinite(n)?n:String(n??"")}function vu(n){const e=ht(n);return`"${(typeof e=="string"&&/^(?:[\t\r\n]|[\s\u0000-\u001f]*[=+@\-＝＋＠－])/.test(e)?`'${e}`:String(e)).replace(/"/g,'""')}"`}function At(n,e){const u=[e.map(t=>vu(t.header??t.field)).join(",")];for(const t of n)u.push(e.map(a=>vu(mt(t,a))).join(","));return"\uFEFF"+u.join(`\r
`)}const hu=[{id:"C-001",label:"Amber / کهربا",verified:!0},{id:"C-002",label:"Indigo / نیلی",verified:!1}],Au=[{id:"D-001",label:"Studio / استودیو",masked:"•••• 0042"}],Fu=()=>["4200000","350000","900000","1280000","190000","350000","625000","230000"].map((n,e)=>({id:`DEMO-${1008-e}`,customerId:"C-001",destinationId:"D-001",minorUnits:n,date:`2026-12-0${8-e}`,status:e===1||e===3?"review":"settled",discrepancy:e===1||e===3?"1000":"0"}));class T{customerData=v(hu,...ngDevMode?[{debugName:"customerData"}]:[]);destinationData=v(Au,...ngDevMode?[{debugName:"destinationData"}]:[]);transactionData=v(Fu(),...ngDevMode?[{debugName:"transactionData"}]:[]);activityData=v([],...ngDevMode?[{debugName:"activityData"}]:[]);customers=this.customerData.asReadonly();destinations=this.destinationData.asReadonly();transactions=this.transactionData.asReadonly();activity=this.activityData.asReadonly();tracking=v("",...ngDevMode?[{debugName:"tracking"}]:[]);epoch=v(0,...ngDevMode?[{debugName:"epoch"}]:[]);event(e){this.activityData.update(u=>[{kind:e,at:new Date().toISOString()},...u].slice(0,100))}addCustomer(e){const u=`C-${this.customers().length+1}`;if(!e.trim())throw Error("Missing sample alias");return this.customerData.update(t=>[...t,{id:u,label:e.trim().slice(0,64),verified:!1}]),this.event("customer"),u}verifyCustomer(e){this.customers().some(u=>u.id===e&&!u.verified)&&(this.customerData.update(u=>u.map(t=>t.id===e?{...t,verified:!0}:t)),this.event("verification"))}saveDestination(e,u,t){const a=u.match(/[0-9]{1,4}$/)?.[0];if(!e.trim()||!a||t&&!this.destinations().some(p=>p.id===t))throw Error("Invalid sample destination");const l={id:t??`D-${this.destinations().length+1}`,label:e.trim().slice(0,64),masked:`•••• ${a}`};this.destinationData.update(p=>t?p.map(I=>I.id===t?l:I):[...p,l]),this.event("destination")}submitTransfer(e,u,t){if(!this.customers().some(l=>l.id===e&&l.verified)||!this.destinations().some(l=>l.id===u)||!/^[1-9][0-9]{0,59}$/.test(t))throw Error("Invalid simulated transfer");const a=`DEMO-${1001+this.transactions().length}`;return this.transactionData.update(l=>[{id:a,customerId:e,destinationId:u,minorUnits:t,date:new Date().toISOString().slice(0,10),status:"settled",discrepancy:"0"},...l]),this.tracking.set(a),this.event("transfer"),a}resolve(e){this.transactions().some(u=>u.id===e&&u.status==="review")&&(this.transactionData.update(u=>u.map(t=>t.id===e?{...t,status:"settled",discrepancy:"0"}:t)),this.event("resolution"))}reset(){this.customerData.set(hu),this.destinationData.set(Au),this.transactionData.set(Fu()),this.tracking.set(""),this.activityData.set([]),this.event("reset"),this.epoch.update(e=>e+1)}static ɵfac=function(u){return new(u||T)};static ɵprov=nt({token:T,factory:T.ɵfac})}(typeof ngDevMode>"u"||ngDevMode)&&K(T,[{type:it}],null,null);R.dashboard,R.table,R.fields,R.list,R.next,R.checkmark,R.chart,R.filter,R.settings;const Xu=(n="overview")=>n==="overview"?"#/baft-admin":`#/baft-admin/${n}`,yu={status:"",from:"",to:"",tracking:""};function Ft(n,e){const u=e.tracking.trim().toUpperCase();return n.filter(t=>(!e.status||t.status===e.status)&&(!e.from||t.date>=e.from)&&(!e.to||t.date<=e.to)&&(!u||t.id.toUpperCase().includes(u)))}function yt({minorUnits:n,discrepancy:e}){if(!/^(?:0|[1-9][0-9]*)$/.test(n)||!/^(?:0|-?[1-9][0-9]*)$/.test(e))return null;const u=BigInt(n)+BigInt(e);return u<0n?null:{expected:u.toString(),recorded:n,difference:e}}function ut(n){return n&&/^•••• [0-9]{1,4}$/.test(n)?n:"—"}function xt({id:n,date:e,status:u,minorUnits:t},a){return{id:n,date:e,status:u,minorUnits:t,destination:ut(a)}}function wt(n){return At(n,[{field:"id",header:"tracking_id"},{field:"date"},{field:"status"},{field:"minorUnits",header:"amount_minor_units"},{field:"currency",value:()=>"IRR"}])}const kt=["manual"],Dt=[[["h2"]],[["dl"]],[["button"]]],Et=["h2","dl","button"];function It(n,e){if(n&1&&s(0),n&2){const u=c();b(" ",u.t("Copying tracking ID…","در حال کپی شناسه پیگیری…")," ")}}function Mt(n,e){if(n&1&&s(0),n&2){const u=c();b(" ",u.t("Tracking ID copied.","شناسه پیگیری کپی شد.")," ")}}function Tt(n,e){if(n&1&&s(0),n&2){const u=c();b(" ",u.t("Automatic copy failed. Select and copy the tracking ID below.","کپی خودکار انجام نشد. شناسه پیگیری زیر را انتخاب و دستی کپی کنید.")," ")}}function Nt(n,e){if(n&1&&(r(0,"label"),s(1),w(2,"input",7,0),o()),n&2){const u=c();i(),b("",u.t("Tracking ID for manual copy","شناسه پیگیری برای کپی دستی")," "),i(),C("value",u.trackingId())}}class U{trackingId=P.required(...ngDevMode?[{debugName:"trackingId"}]:[]);english=P.required(...ngDevMode?[{debugName:"english"}]:[]);document=y(Eu);injector=y(ou);destroyRef=y(Iu);manual=B("manual",{...ngDevMode?{debugName:"manual"}:{}});copyState=W(()=>({id:this.trackingId(),status:"idle"}),...ngDevMode?[{debugName:"copyState"}]:[]);t(e,u){return this.english()?e:u}print(){this.document.defaultView?.print()}async copy(){if(this.copyState().status==="copying")return;const e=this.document.activeElement,u={id:this.trackingId(),status:"copying"};this.copyState.set(u);let t="manual";try{const a=this.document.defaultView?.navigator.clipboard;a?.writeText&&(await a.writeText(u.id),t="copied")}catch{}this.destroyRef.destroyed||this.copyState()!==u||(this.copyState.set({id:u.id,status:t}),t==="manual"&&G(()=>{const a=this.manual()?.nativeElement;!a||this.document.activeElement!==e||(a.focus(),a.select())},{injector:this.injector}))}static ɵfac=function(u){return new(u||U)};static ɵcmp=X({type:U,selectors:[["section","adminReceipt",""]],viewQuery:function(u,t){u&1&&Mu(t.manual,kt,5,M),u&2&&Tu()},inputs:{trackingId:[1,"trackingId"],english:[1,"english"]},ngContentSelectors:Et,decls:18,vars:6,consts:[["manual",""],[1,"baft-admin-receipt","bf-print-document","bf-print-keep"],["lang","en"],[1,"baft-receipt-actions","bf-no-print"],["app-button","","type","button",3,"click"],["app-button","","type","button","variant","secondary",3,"click"],["role","status","aria-atomic","true","id","admin-receipt-copy-status"],["app-input","","readonly","","dir","ltr","aria-describedby","admin-receipt-copy-status",3,"value"]],template:function(u,t){if(u&1&&(at(Dt),r(0,"div",1),mu(1),r(2,"p")(3,"strong",2),s(4,"BaftAdmin"),o(),s(5),o(),mu(6,1),o(),r(7,"div",3)(8,"button",4),m("click",function(){return t.copy()}),s(9),o(),r(10,"button",5),m("click",function(){return t.print()}),s(11),o(),mu(12,2),r(13,"p",6),h(14,It,1,1)(15,Mt,1,1)(16,Tt,1,1),o(),h(17,Nt,4,2,"label"),o()),u&2){let a;i(5),b(" · ",t.t("Simulation only. No money was transferred.","رسید آزمایشی است. پولی جابه‌جا نشده است."));const l=t.copyState().status;i(3),_("aria-disabled",l==="copying"?"true":null),i(),b(" ",t.t("Copy tracking ID","کپی شناسه پیگیری")," "),i(2),d(t.t("Print receipt","چاپ رسید")),i(3),A((a=l)==="copying"?14:a==="copied"?15:a==="manual"?16:-1),i(3),A(l==="manual"?17:-1)}},dependencies:[N,L],styles:[`.baft-receipt-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-3); }\r
.baft-receipt-actions p { flex-basis: 100%; margin: 0; }\r
.baft-receipt-actions p:empty { flex-basis: 0; }\r
.baft-receipt-actions label { display: grid; gap: var(--ui-space-1); min-inline-size: 0; }\r
\r
@media print {\r
  /* Only while a receipt is open: flatten its ancestor chain (including clipped shells)\r
     and drop siblings at every level. Hidden grids must not reserve extra paper. */\r
  body :has(.baft-admin-receipt) { display: contents !important; }\r
  :is(body, body *):has(.baft-admin-receipt) > :not(.baft-admin-receipt, :has(.baft-admin-receipt)) {\r
    display: none !important;\r
  }\r
  .baft-admin-receipt { font-size: 12pt; line-height: 1.6; overflow-wrap: anywhere; }\r
}\r
`],encapsulation:2,changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&K(U,[{type:tu,args:[{selector:"section[adminReceipt]",standalone:!0,changeDetection:uu.OnPush,imports:[N,L],encapsulation:rt.None,template:`<div class="baft-admin-receipt bf-print-document bf-print-keep">\r
  <ng-content select="h2" />\r
  <p><strong lang="en">BaftAdmin</strong> · {{ t('Simulation only. No money was transferred.', 'رسید آزمایشی است. پولی جابه‌جا نشده است.') }}</p>\r
  <ng-content select="dl" />\r
</div>\r
<div class="baft-receipt-actions bf-no-print">\r
  @let status = copyState().status;\r
  <button app-button type="button" (click)="copy()" [attr.aria-disabled]="status === 'copying' ? 'true' : null">\r
    {{ t('Copy tracking ID', 'کپی شناسه پیگیری') }}\r
  </button>\r
  <button app-button type="button" variant="secondary" (click)="print()">{{ t('Print receipt', 'چاپ رسید') }}</button>\r
  <ng-content select="button" />\r
  <p role="status" aria-atomic="true" id="admin-receipt-copy-status">\r
    @switch (status) {\r
      @case ('copying') { {{ t('Copying tracking ID…', 'در حال کپی شناسه پیگیری…') }} }\r
      @case ('copied') { {{ t('Tracking ID copied.', 'شناسه پیگیری کپی شد.') }} }\r
      @case ('manual') { {{ t('Automatic copy failed. Select and copy the tracking ID below.', 'کپی خودکار انجام نشد. شناسه پیگیری زیر را انتخاب و دستی کپی کنید.') }} }\r
    }\r
  </p>\r
  @if (status === 'manual') {\r
    <label>{{ t('Tracking ID for manual copy', 'شناسه پیگیری برای کپی دستی') }}\r
      <input app-input #manual readonly dir="ltr" [value]="trackingId()" aria-describedby="admin-receipt-copy-status">\r
    </label>\r
  }\r
</div>\r
`,styles:[`.baft-receipt-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--ui-space-3); }\r
.baft-receipt-actions p { flex-basis: 100%; margin: 0; }\r
.baft-receipt-actions p:empty { flex-basis: 0; }\r
.baft-receipt-actions label { display: grid; gap: var(--ui-space-1); min-inline-size: 0; }\r
\r
@media print {\r
  /* Only while a receipt is open: flatten its ancestor chain (including clipped shells)\r
     and drop siblings at every level. Hidden grids must not reserve extra paper. */\r
  body :has(.baft-admin-receipt) { display: contents !important; }\r
  :is(body, body *):has(.baft-admin-receipt) > :not(.baft-admin-receipt, :has(.baft-admin-receipt)) {\r
    display: none !important;\r
  }\r
  .baft-admin-receipt { font-size: 12pt; line-height: 1.6; overflow-wrap: anywhere; }\r
}\r
`]}]}],null,{trackingId:[{type:O,args:[{isSignal:!0,alias:"trackingId",required:!0}]}],english:[{type:O,args:[{isSignal:!0,alias:"english",required:!0}]}],manual:[{type:z,args:["manual",{read:M,isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&eu(U,{className:"AdminReceiptComponent",filePath:"examples/baft-admin/ledger/receipt.component.ts",lineNumber:14});const Rt=["stepHeading"],Pt=["customerField"],Ot=["destinationField"],St=["amountField"],Lt=["receiptHeading"],qt=["settlementStatus"],$t=n=>({$implicit:n}),xu=(n,e)=>e.id;function Bt(n,e){if(n&1){const u=F();r(0,"section",9)(1,"h2",12,0),s(3),o(),r(4,"dl",13)(5,"dt"),s(6),o(),r(7,"dd")(8,"bdi"),s(9),o()(),r(10,"dt"),s(11),o(),r(12,"dd")(13,"bdi"),s(14),o(),s(15," · "),r(16,"bdi",14),s(17),o()(),r(18,"dt"),s(19),o(),r(20,"dd",15)(21,"bdi",14),s(22),o()()(),r(23,"p"),s(24),o(),r(25,"div",16)(26,"button",17),m("click",function(){f(u);const a=c(2);return g(a.confirm())}),s(27),o(),r(28,"button",18),m("click",function(){f(u);const a=c(2);return g(a.editTransfer())}),s(29),o()()()}if(n&2){c();const u=E(0),t=c();i(3),d(t.t("Review transfer","مرور انتقال")),i(3),d(t.t("Customer","مشتری")),i(3),d(t.customerLabel(u.transfer.customerId)),i(2),d(t.t("Destination","مقصد")),i(3),d(t.destinationLabel(u.transfer.destinationId)),i(3),d(t.mask(u.transfer.destinationId)),i(2),d(t.t("Amount (IRR)","مبلغ (ریال)")),i(3),d(u.transfer.minorUnits),i(2),d(t.t("Confirm to record this sample in the demo ledger. No money will move.","تأیید، فقط یک رکورد نمونه در دفتر دمو ثبت می‌کند. پولی جابه‌جا نمی‌شود.")),i(3),d(t.t("Confirm simulated transfer","تأیید انتقال آزمایشی")),i(2),d(t.t("Edit transfer","ویرایش انتقال"))}}function zt(n,e){if(n&1){const u=F();r(0,"section",10)(1,"h2",19,0),s(3),o(),r(4,"p"),s(5),r(6,"strong",20)(7,"bdi",14),s(8),o()()(),r(9,"div",16)(10,"a",21),m("click",function(){f(u),c();const a=E(0),l=c();return g(l.store.tracking.set(a.id))}),s(11),o(),r(12,"button",22),m("click",function(){f(u);const a=c(2);return g(a.editTransfer())}),s(13),o()()()}if(n&2){c();const u=E(0),t=c();i(3),d(t.t("Simulated transfer recorded","انتقال آزمایشی ثبت شد")),i(2),b("",t.t("Tracking ID","شناسه پیگیری"),": "),i(3),d(u.id),i(2),C("href",t.transactionsHref,Z),i(),d(t.t("View in transactions","نمایش در تراکنش‌ها")),i(2),d(t.t("New transfer","انتقال جدید"))}}function Ut(n,e){if(n&1&&(r(0,"option",29),s(1),o()),n&2){const u=e.$implicit,t=c(3);C("value",u.id)("disabled",!u.verified),i(),du("",u.label,"",u.verified?"":t.t(" (not verified)"," (احراز‌نشده)"))}}function Vt(n,e){if(n&1&&(r(0,"option",32),s(1),o()),n&2){const u=e.$implicit,t=c(3);C("value",u.id),i(),du("",u.label," · ",t.mask(u.id))}}function jt(n,e){if(n&1&&(r(0,"p",36),s(1),o()),n&2){const u=c(3);i(),d(u.t("Choose a verified customer and a destination.","یک مشتری احراز‌شده و یک مقصد انتخاب کنید."))}}function Ht(n,e){if(n&1&&(r(0,"p",37),s(1),o()),n&2){const u=c(3);i(),d(u.amountError)}}function Gt(n,e){if(n&1&&(r(0,"p",36),s(1),o()),n&2){const u=c(3);i(),d(u.t("The demo transfer could not be recorded. Check that the selected customer is verified and the destination is available, then review again.","انتقال آزمایشی ثبت نشد. احراز مشتری و در دسترس بودن مقصد را بررسی و دوباره مرور کنید."))}}function Kt(n,e){if(n&1){const u=F();r(0,"form",23),m("ngSubmit",function(){f(u);const a=c(2);return g(a.review())}),r(1,"h2",24,0),s(3),o(),r(4,"p"),s(5),o(),r(6,"div",25)(7,"label",26),s(8),r(9,"select",27,1)(11,"option",28),s(12),o(),k(13,Ut,2,4,"option",29,xu),o()(),r(15,"label",30),s(16),r(17,"select",31,2)(19,"option",28),s(20),o(),k(21,Vt,2,3,"option",32,xu),o()(),r(23,"label",33),s(24),w(25,"input",34,3),o()(),r(27,"button",35),s(28),o(),h(29,jt,2,1,"p",36),h(30,Ht,2,1,"p",37),h(31,Gt,2,1,"p",36),o()}if(n&2){const u=c(2);C("formGroup",u.form),i(3),d(u.t("Enter transfer details","ورود اطلاعات انتقال")),i(2),d(u.t("Use demo data only. This form does not send money.","فقط از داده‌های نمونه استفاده کنید. این فرم پولی منتقل نمی‌کند.")),i(3),b("",u.t("Verified customer","مشتری احراز‌شده")," "),i(),_("aria-invalid",u.attempted()&&u.form.controls.customer.invalid?"true":null),i(3),d(u.t("Choose a customer","مشتری را انتخاب کنید")),i(),D(u.store.customers()),i(3),b("",u.t("Destination","مقصد")," "),i(),_("aria-invalid",u.attempted()&&u.form.controls.destination.invalid?"true":null),i(3),d(u.t("Choose a destination","مقصد را انتخاب کنید")),i(),D(u.store.destinations()),i(3),b("",u.t("Amount (IRR)","مبلغ (ریال)")," "),i(),C("appExactAmount",u.policy),_("aria-invalid",u.amountError?"true":null)("aria-describedby",u.amountError?"admin-transfer-amount-error":null),i(3),d(u.t("Review transfer","مرور انتقال")),i(),A(u.attempted()&&(u.form.controls.customer.invalid||u.form.controls.destination.invalid)?29:-1),i(),A(u.amountError?30:-1),i(),A(u.failure()?31:-1)}}function Wt(n,e){if(n&1&&(nu(0),h(1,Bt,30,11,"section",9)(2,zt,14,6,"section",10)(3,Kt,32,17,"form",11)),n&2){let u;const t=iu(c().step());i(),A((u=t.kind)==="review"?1:u==="result"?2:3)}}function Zt(n,e){if(n&1){const u=F();r(0,"label"),s(1),r(2,"select",54,5),m("change",function(){f(u);const a=su(3),l=c(2);return g(l.filter("status",a.value))}),r(4,"option",28),s(5),o(),r(6,"option",55),s(7),o(),r(8,"option",56),s(9),o()()()}if(n&2){const u=c(2);i(),b("",u.t("Status","وضعیت")," "),i(),C("value",u.filters().status),i(3),d(u.t("All statuses","همه وضعیت‌ها")),i(2),d(u.statusLabel("settled")),i(2),d(u.statusLabel("review"))}}function Qt(n,e){if(n&1&&(r(0,"p",43),s(1),o()),n&2){const u=c(2);i(),d(u.t("The end date must be on or after the start date.","تاریخ پایان نباید پیش از تاریخ آغاز باشد."))}}function Yt(n,e){if(n&1){const u=F();r(0,"div",16)(1,"button",57),m("click",function(){f(u);const a=c(2);return g(a.exportReport())}),s(2),o(),r(3,"p"),s(4),o()()}if(n&2){const u=c(2);i(),C("disabled",!u.rows().length),i(),d(u.t("Export CSV","دریافت CSV")),i(2),d(u.t("Exports all matching demo rows. Amounts are in IRR.","همه ردیف‌های نمونه مطابق فیلتر صادر می‌شوند. مبلغ‌ها به ریال‌اند."))}}function Jt(n,e){if(n&1&&(r(0,"p",44,6),s(2),o()),n&2){const u=c(2);i(2),d(u.status())}}function Xt(n,e){if(n&1){const u=F();r(0,"button",60),m("click",function(){f(u);const a=c().$implicit,l=c(2);return g(l.resolve(a.id))}),s(1),o()}if(n&2){const u=c().$implicit,t=c(2);_("data-tracking-id",u.id)("aria-label",t.t("Resolve","رفع مغایرت")+" "+u.id),i(),d(t.t("Resolve","رفع مغایرت"))}}function ue(n,e){if(n&1){const u=F();r(0,"button",61),m("click",function(a){f(u);const l=c().$implicit,p=c(2);return g(p.showReceipt(l.id,a))}),s(1),o()}if(n&2){const u=c().$implicit,t=c(2);_("data-tracking-id",u.id)("aria-label",t.t("Receipt for","رسید برای")+" "+u.id),i(),d(t.t("Receipt","رسید"))}}function te(n,e){if(n&1&&h(0,Xt,2,3,"button",58)(1,ue,2,3,"button",59),n&2){const u=c(2);A(u.view()==="settlement"?0:1)}}function ee(n,e){if(n&1&&(r(0,"bdi",14),s(1),o()),n&2){const u=e.$implicit;i(),d(u.id)}}function ne(n,e){if(n&1&&(r(0,"bdi",14),s(1),o()),n&2){const u=e.$implicit;i(),d(u.date)}}function ie(n,e){if(n&1&&(r(0,"bdi",14),s(1),o()),n&2){const u=e.$implicit;i(),d(u.minorUnits)}}function ae(n,e){if(n&1&&s(0),n&2){const u=e.$implicit,t=c(2);d(t.statusLabel(u.status))}}function re(n,e){if(n&1&&(r(0,"bdi",14),s(1),o()),n&2){const u=e.$implicit;i(),d(u.discrepancy)}}function oe(n,e){if(n&1&&ct(0,62),n&2){const u=e.$implicit;c();const t=su(17);C("ngTemplateOutlet",t)("ngTemplateOutletContext",Pu(2,$t,u))}}function se(n,e){if(n&1&&(r(0,"dt"),s(1),o(),r(2,"dd")(3,"bdi",14),s(4),o()(),r(5,"dt"),s(6),o(),r(7,"dd")(8,"bdi",14),s(9),o()(),r(10,"dt"),s(11),o(),r(12,"dd")(13,"bdi",14),s(14),o()()),n&2){c();const u=E(3),t=c(3);i(),d(t.t("Expected (IRR)","مبلغ مورد انتظار (ریال)")),i(3),d(u.expected),i(2),d(t.t("Recorded (IRR)","مبلغ ثبت‌شده (ریال)")),i(3),d(u.recorded),i(2),d(t.t("Expected minus recorded (IRR)","اختلاف مورد انتظار و ثبت‌شده (ریال)")),i(3),d(u.difference)}}function de(n,e){if(n&1&&(r(0,"p",65),s(1),o()),n&2){const u=c(4);i(),d(u.t("The saved amounts cannot be compared.","مبالغ ذخیره‌شده قابل مقایسه نیستند."))}}function le(n,e){if(n&1&&(r(0,"section",63)(1,"h2",64),s(2),o(),nu(3),r(4,"dl",13)(5,"dt"),s(6),o(),r(7,"dd")(8,"bdi",14),s(9),o()(),r(10,"dt"),s(11),o(),r(12,"dd")(13,"bdi",14),s(14),o()(),h(15,se,15,6),o(),h(16,de,2,1,"p",65),o()),n&2){const u=e.$implicit,t=c(3);_("data-tracking-id",u.id),i(2),d(t.t("Discrepancy details","جزئیات مغایرت")),i();const a=iu(t.compareDiscrepancy(u));i(3),d(t.t("Tracking ID","شناسه پیگیری")),i(3),d(u.id),i(2),d(t.t("Masked destination","مقصد پوشیده")),i(3),d(t.mask(u.destinationId)),i(),A(a?15:-1),i(),A(a?-1:16)}}function ce(n,e){n&1&&fu(0,le,17,9,"ng-template",52)}function Ce(n,e){if(n&1){const u=F();r(0,"section",53)(1,"h2",66,7),s(3),o(),r(4,"dl",13)(5,"dt"),s(6),o(),r(7,"dd")(8,"bdi",14),s(9),o()(),r(10,"dt"),s(11),o(),r(12,"dd")(13,"bdi",14),s(14),o()(),r(15,"dt"),s(16),o(),r(17,"dd"),s(18),o(),r(19,"dt"),s(20),o(),r(21,"dd",67)(22,"bdi",14),s(23),o()(),r(24,"dt"),s(25),o(),r(26,"dd")(27,"bdi",14),s(28),o()()(),r(29,"button",22),m("click",function(){f(u);const a=c(2);return g(a.closeReceipt())}),s(30),o()()}if(n&2){const u=e,t=c(2);C("trackingId",u.id)("english",t.english()),i(3),d(t.t("Sample receipt","رسید نمونه")),i(3),d(t.t("Tracking ID","شناسه پیگیری")),i(3),d(u.id),i(2),d(t.t("Date","تاریخ")),i(3),d(u.date),i(2),d(t.t("Status","وضعیت")),i(2),d(t.statusLabel(u.status)),i(2),d(t.t("Masked destination","مقصد پوشیده")),i(3),d(u.destination),i(2),d(t.t("Amount (IRR)","مبلغ (ریال)")),i(3),d(u.minorUnits),i(2),d(t.t("Close receipt","بستن رسید"))}}function pe(n,e){if(n&1){const u=F();r(0,"div",38),h(1,Zt,10,5,"label"),r(2,"label"),s(3),r(4,"input",39),m("input",function(a){f(u);const l=c();return g(l.filterInput("from",a))}),o()(),r(5,"label"),s(6),r(7,"input",40),m("input",function(a){f(u);const l=c();return g(l.filterInput("to",a))}),o()(),r(8,"label"),s(9),r(10,"input",41),m("input",function(a){f(u);const l=c();return g(l.filterInput("tracking",a))}),o()(),r(11,"button",42),m("click",function(){f(u);const a=c();return g(a.clearFilters())}),s(12),o()(),h(13,Qt,2,1,"p",43),h(14,Yt,5,3,"div",16),h(15,Jt,3,1,"p",44),fu(16,te,2,1,"ng-template",null,4,ot),r(18,"baft-data-grid",45),st("queryChange",function(a){f(u);const l=c();return dt(l.query,a)||(l.query=a),g(a)}),fu(19,ee,2,1,"ng-template",46)(20,ne,2,1,"ng-template",47)(21,ie,2,1,"ng-template",48)(22,ae,1,1,"ng-template",49)(23,re,2,1,"ng-template",50)(24,oe,1,4,"ng-template",51),h(25,ce,1,0,null,52),o(),h(26,Ce,31,14,"section",53)}if(n&2){let u;const t=c();_("aria-label",t.t("Ledger filters","فیلترهای دفتر تراکنش")),i(),A(t.view()!=="settlement"?1:-1),i(2),b("",t.t("From date","از تاریخ")," "),i(),C("value",t.filters().from),_("aria-invalid",t.badDates()?"true":null)("aria-describedby",t.badDates()?"admin-ledger-dates":null),i(2),b("",t.t("To date","تا تاریخ")," "),i(),C("value",t.filters().to),_("aria-invalid",t.badDates()?"true":null)("aria-describedby",t.badDates()?"admin-ledger-dates":null),i(2),b("",t.t("Tracking ID","شناسه پیگیری")," "),i(),C("value",t.tracking()),i(2),d(t.t("Clear filters","پاک کردن فیلترها")),i(),A(t.badDates()?13:-1),i(),A(t.view()==="reports"?14:-1),i(),A(t.view()==="settlement"?15:-1),i(3),C("rows",t.rows())("rowKey",t.rowKey)("locale",t.locale()),lt("query",t.query),C("label",t.view()==="settlement"?t.t("Settlement queue","صف تسویه"):t.view()==="reports"?t.t("Report results","نتیجه گزارش"):t.t("Transactions","تراکنش‌ها"))("emptyText",t.t("No matching transactions.","تراکنش مطابق فیلترها پیدا نشد.")),i(),C("header",t.t("Tracking ID","شناسه پیگیری"))("width",146),i(),C("header",t.t("Date","تاریخ"))("width",130),i(),C("header",t.t("Amount (IRR)","مبلغ (ریال)"))("width",180),i(),C("header",t.t("Status","وضعیت"))("width",142),i(),C("header",t.t("Discrepancy (IRR)","مغایرت (ریال)"))("width",168),i(),C("header",t.t("Action","عملیات"))("width",146),i(),A(t.view()==="settlement"?25:-1),i(),A((u=t.receipt())?26:-1,u)}}class V{english=P(!1,...ngDevMode?[{debugName:"english"}]:[]);view=P("transactions",...ngDevMode?[{debugName:"view"}]:[]);store=y(T);document=y(Eu);injector=y(ou);locale=x(()=>this.english()?"en":"fa",...ngDevMode?[{debugName:"locale"}]:[]);transactionsHref=Xu("transactions");tracking=x(()=>this.view()==="transactions"?this.store.tracking():this.filters().tracking,...ngDevMode?[{debugName:"tracking"}]:[]);filters=W({...ngDevMode?{debugName:"filters"}:{},source:this.view,computation:()=>({...yu})});query=W({...ngDevMode?{debugName:"query"}:{},source:()=>({view:this.view(),tracking:this.tracking(),filters:this.filters()}),computation:(e,u)=>({...ft(),pageSize:u?.value.pageSize??5})});badDates=x(()=>{const{from:e,to:u}=this.filters();return!!(e&&u&&e>u)},...ngDevMode?[{debugName:"badDates"}]:[]);rows=x(()=>this.badDates()?[]:Ft(this.store.transactions(),{...this.filters(),status:this.view()==="settlement"?"review":this.filters().status,tracking:this.tracking()}),...ngDevMode?[{debugName:"rows"}]:[]);compareDiscrepancy=yt;rowKey=e=>e.id;receiptId=W({...ngDevMode?{debugName:"receiptId"}:{},source:()=>({query:this.query(),rows:this.rows()}),computation:()=>null});receipt=x(()=>{const e=this.rows().find(u=>u.id===this.receiptId());return e&&xt(e,this.destination(e.destinationId)?.masked)},...ngDevMode?[{debugName:"receipt"}]:[]);status=W({...ngDevMode?{debugName:"status"}:{},source:()=>this.view(),computation:()=>""});policy={unit:"IRR",scale:0};form=new Lu({customer:new S("",{nonNullable:!0,validators:[Q.required]}),destination:new S("",{nonNullable:!0,validators:[Q.required]}),amount:new S(null,[Q.required,({value:e})=>e?.minorUnits==="0"?{positiveAmount:!0}:null])});step=v({kind:"input"},...ngDevMode?[{debugName:"step"}]:[]);attempted=v(!1,...ngDevMode?[{debugName:"attempted"}]:[]);failure=v(!1,...ngDevMode?[{debugName:"failure"}]:[]);heading=B("stepHeading",...ngDevMode?[{debugName:"heading"}]:[]);customerField=B("customerField",{...ngDevMode?{debugName:"customerField"}:{}});destinationField=B("destinationField",{...ngDevMode?{debugName:"destinationField"}:{}});amountField=B("amountField",{...ngDevMode?{debugName:"amountField"}:{}});receiptHeading=B("receiptHeading",...ngDevMode?[{debugName:"receiptHeading"}]:[]);settlementStatus=B("settlementStatus",...ngDevMode?[{debugName:"settlementStatus"}]:[]);receiptTrigger;ngOnChanges(e){e.view?.previousValue!=="transfer"||this.view()==="transfer"||(this.step.set({kind:"input"}),this.form.reset(),this.attempted.set(!1),this.failure.set(!1))}t(e,u){return this.english()?e:u}statusLabel(e){return e==="settled"?this.t("Settled","تسویه‌شده"):this.t("Needs review","نیازمند بررسی")}customerLabel(e){return this.store.customers().find(u=>u.id===e)?.label??"—"}destination(e){return this.store.destinations().find(u=>u.id===e)}destinationLabel(e){return this.destination(e)?.label??"—"}mask(e){return ut(this.destination(e)?.masked)}filter(e,u){if(e==="tracking"&&this.view()==="transactions"){this.store.tracking.set(u);return}this.filters.update(t=>({...t,[e]:u}))}filterInput(e,u){this.filter(e,u.currentTarget.value)}clearFilters(){this.filters.set({...yu}),this.view()==="transactions"&&this.store.tracking.set("")}showReceipt(e,u){this.receiptTrigger=u.currentTarget,this.receiptId.set(e),G(()=>this.receiptHeading()?.nativeElement.focus(),{injector:this.injector})}closeReceipt(){this.receiptId.set(null),this.receiptTrigger?.focus(),this.receiptTrigger=void 0}resolve(e){this.rows().some(u=>u.id===e&&u.status==="review")&&(this.store.resolve(e),this.status.set(this.t(`Resolved ${e}.`,`مغایرت ${e} رفع شد.`)),this.settlementStatus()?.nativeElement.focus())}get amountError(){const{amount:e}=this.form.controls;return!e.invalid||!(e.touched||this.attempted())?"":e.hasError("exactAmount")?this.t("Enter a whole amount in rials without a decimal separator.","مبلغ را به ریال و بدون ممیز وارد کنید."):e.hasError("positiveAmount")?this.t("Enter an amount greater than zero.","مبلغی بیشتر از صفر وارد کنید."):this.t("Enter an amount.","مبلغ را وارد کنید.")}review(){if(this.step().kind!=="input")return;this.attempted.set(!0),this.failure.set(!1);const{customer:e,destination:u,amount:t}=this.form.getRawValue();if(!this.form.valid||!t){const a=this.form.controls.customer.invalid?this.customerField:this.form.controls.destination.invalid?this.destinationField:this.amountField;G(()=>a()?.nativeElement.focus(),{injector:this.injector});return}if(!this.store.customers().some(a=>a.id===e&&a.verified)||!this.store.destinations().some(a=>a.id===u)){this.failure.set(!0);return}this.go({kind:"review",transfer:{customerId:e,destinationId:u,minorUnits:t.minorUnits}})}confirm(){const e=this.step();if(e.kind!=="review")return;const{customerId:u,destinationId:t,minorUnits:a}=e.transfer;try{const l=this.store.submitTransfer(u,t,a);this.form.reset(),this.attempted.set(!1),this.go({kind:"result",id:l})}catch{this.go({kind:"input"}),this.failure.set(!0)}}editTransfer(){this.go({kind:"input"})}go(e){this.failure.set(!1),this.step.set(e),G(()=>this.heading()?.nativeElement.focus(),{injector:this.injector})}exportReport(){const e=this.rows();if(!e.length)return;const u=URL.createObjectURL(new Blob([wt(e)],{type:"text/csv;charset=utf-8"})),t=this.document.createElement("a");t.href=u,t.download="baft-demo-ledger.csv",this.document.body.append(t),t.click(),t.remove(),globalThis.setTimeout(()=>URL.revokeObjectURL(u),1e3)}static ɵfac=function(u){return new(u||V)};static ɵcmp=X({type:V,selectors:[["admin-ledger"]],viewQuery:function(u,t){u&1&&Mu(t.heading,Rt,5)(t.customerField,Pt,5,M)(t.destinationField,Ot,5,M)(t.amountField,St,5,M)(t.receiptHeading,Lt,5)(t.settlementStatus,qt,5),u&2&&Tu(6)},inputs:{english:[1,"english"],view:[1,"view"]},features:[Ru],decls:3,vars:4,consts:[["stepHeading",""],["customerField",""],["destinationField",""],["amountField",""],["actions",""],["statusFilter",""],["settlementStatus",""],["receiptHeading",""],[1,"ledger"],["aria-labelledby","admin-transfer-review","data-testid","transfer-review",1,"ledger-panel"],["aria-labelledby","admin-transfer-result","data-testid","transfer-result",1,"ledger-panel"],["data-testid","transfer-form","novalidate","",1,"ledger-panel",3,"formGroup"],["tabindex","-1","id","admin-transfer-review"],[1,"ledger-details"],["dir","ltr"],["data-testid","transfer-review-amount"],[1,"ledger-actions"],["app-button","","type","button","data-testid","transfer-confirm",3,"click"],["app-button","","type","button","variant","secondary",3,"click"],["tabindex","-1","id","admin-transfer-result"],["data-testid","transfer-result-id"],["app-button","","variant","secondary","data-testid","transfer-find",3,"click","href"],["app-button","","type","button","variant","ghost",3,"click"],["data-testid","transfer-form","novalidate","",1,"ledger-panel",3,"ngSubmit","formGroup"],["tabindex","-1"],[1,"ledger-fields"],["for","admin-transfer-customer"],["app-select","","id","admin-transfer-customer","formControlName","customer","required","","data-testid","transfer-customer"],["value",""],[3,"value","disabled"],["for","admin-transfer-destination"],["app-select","","id","admin-transfer-destination","formControlName","destination","required","","data-testid","transfer-destination"],[3,"value"],["for","admin-transfer-amount"],["app-input","","id","admin-transfer-amount","dir","ltr","formControlName","amount","required","","data-testid","transfer-amount",3,"appExactAmount"],["app-button","","type","submit","data-testid","transfer-review-button"],["role","alert",1,"ledger-error"],["id","admin-transfer-amount-error",1,"ledger-error"],["role","group",1,"ledger-filters"],["app-input","","type","date","dir","ltr","data-testid","ledger-from",3,"input","value"],["app-input","","type","date","dir","ltr","data-testid","ledger-to",3,"input","value"],["app-input","","type","search","dir","ltr","data-testid","ledger-tracking",3,"input","value"],["app-button","","type","button","variant","ghost","data-testid","ledger-clear",3,"click"],["id","admin-ledger-dates","role","alert",1,"ledger-error"],["tabindex","-1","role","status","data-testid","settlement-result"],["paginated","","data-testid","ledger-grid",3,"queryChange","rows","rowKey","locale","query","label","emptyText"],["uiGridColumn","id",3,"header","width"],["uiGridColumn","date",3,"header","width"],["uiGridColumn","minorUnits",3,"header","width"],["uiGridColumn","status",3,"header","width"],["uiGridColumn","discrepancy",3,"header","width"],["uiGridColumn","action",3,"header","width"],["uiGridDetailRow",""],["adminReceipt","","aria-labelledby","admin-ledger-receipt-heading","data-testid","ledger-receipt-panel",1,"ledger-panel",3,"trackingId","english"],["app-select","","data-testid","ledger-status",3,"change","value"],["value","settled"],["value","review"],["app-button","","type","button","data-testid","ledger-export",3,"click","disabled"],["app-button","","type","button","size","sm","variant","secondary","data-testid","settlement-resolve"],["app-button","","type","button","size","sm","variant","secondary","data-testid","ledger-receipt"],["app-button","","type","button","size","sm","variant","secondary","data-testid","settlement-resolve",3,"click"],["app-button","","type","button","size","sm","variant","secondary","data-testid","ledger-receipt",3,"click"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],["aria-labelledby","admin-settlement-detail-heading","data-testid","settlement-details",1,"ledger-discrepancy"],["id","admin-settlement-detail-heading"],[1,"ledger-error"],["tabindex","-1","id","admin-ledger-receipt-heading"],["data-testid","ledger-receipt-mask"]],template:function(u,t){u&1&&(r(0,"section",8),h(1,Wt,4,2)(2,pe,27,36),o()),u&2&&(_("lang",t.locale())("dir",t.english()?"ltr":"rtl")("data-ledger-view",t.view()),i(),A(t.view()==="transfer"?1:2))},dependencies:[U,qu,lu,Nu,cu,_u,$u,Bu,zu,gt,Uu,bu,Vu,ju,Hu,N,Gu,Ku,L,Cu],styles:[`[_nghost-%COMP%], .ledger[_ngcontent-%COMP%] { display: block; min-inline-size: 0; }\r
.ledger[_ngcontent-%COMP%] { font-variant-numeric: tabular-nums; }\r
.ledger-filters[_ngcontent-%COMP%], .ledger-fields[_ngcontent-%COMP%], .ledger-actions[_ngcontent-%COMP%] {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: var(--ui-space-3);\r
  align-items: end;\r
  margin-block-end: var(--ui-space-4);\r
}\r
.ledger-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .ledger-fields[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\r
  display: grid;\r
  gap: var(--ui-space-1);\r
  flex: 1 1 10rem;\r
  min-inline-size: 0;\r
}\r
.ledger-actions[_ngcontent-%COMP%] { align-items: center; margin-block-end: var(--ui-space-3); }\r
.ledger-actions[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; }\r
.ledger-panel[_ngcontent-%COMP%] {\r
  max-inline-size: 48rem;\r
  padding: var(--ui-space-4);\r
  margin-block-start: var(--ui-space-4);\r
  border: 1px solid var(--ui-border);\r
  border-radius: var(--ui-radius-md);\r
  background: var(--ui-surface);\r
}\r
.ledger-panel[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin-block: 0 var(--ui-space-3); }\r
.ledger-details[_ngcontent-%COMP%] { display: grid; grid-template-columns: minmax(0, auto) minmax(0, 1fr); gap: var(--ui-space-2) var(--ui-space-4); }\r
.ledger-details[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] { color: var(--ui-text-muted); }\r
.ledger-details[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] { margin: 0; overflow-wrap: anywhere; }\r
.ledger-error[_ngcontent-%COMP%] { color: var(--ui-danger); }\r
.ledger-discrepancy[_ngcontent-%COMP%] { max-inline-size: min(36rem, 70vw); white-space: normal; }\r
.ledger-discrepancy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin-block: 0 var(--ui-space-3); font-size: 1rem; }\r
.ledger-discrepancy[_ngcontent-%COMP%]   .ledger-details[_ngcontent-%COMP%] { margin-block: 0; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&K(V,[{type:tu,args:[{selector:"admin-ledger",standalone:!0,changeDetection:uu.OnPush,imports:[U,qu,lu,Nu,cu,N,Gu,Ku,L,Cu],template:`<section class="ledger" [attr.lang]="locale()" [attr.dir]="english() ? 'ltr' : 'rtl'" [attr.data-ledger-view]="view()">\r
  @if (view() === 'transfer') {\r
    @let current = step();\r
    @switch (current.kind) {\r
      @case ('review') {\r
        <section class="ledger-panel" aria-labelledby="admin-transfer-review" data-testid="transfer-review">\r
          <h2 tabindex="-1" #stepHeading id="admin-transfer-review">{{ t('Review transfer', 'مرور انتقال') }}</h2>\r
          <dl class="ledger-details">\r
            <dt>{{ t('Customer', 'مشتری') }}</dt><dd><bdi>{{ customerLabel(current.transfer.customerId) }}</bdi></dd>\r
            <dt>{{ t('Destination', 'مقصد') }}</dt><dd><bdi>{{ destinationLabel(current.transfer.destinationId) }}</bdi> · <bdi dir="ltr">{{ mask(current.transfer.destinationId) }}</bdi></dd>\r
            <dt>{{ t('Amount (IRR)', 'مبلغ (ریال)') }}</dt><dd data-testid="transfer-review-amount"><bdi dir="ltr">{{ current.transfer.minorUnits }}</bdi></dd>\r
          </dl>\r
          <p>{{ t('Confirm to record this sample in the demo ledger. No money will move.', 'تأیید، فقط یک رکورد نمونه در دفتر دمو ثبت می‌کند. پولی جابه‌جا نمی‌شود.') }}</p>\r
          <div class="ledger-actions">\r
            <button app-button type="button" data-testid="transfer-confirm" (click)="confirm()">{{ t('Confirm simulated transfer', 'تأیید انتقال آزمایشی') }}</button>\r
            <button app-button type="button" variant="secondary" (click)="editTransfer()">{{ t('Edit transfer', 'ویرایش انتقال') }}</button>\r
          </div>\r
        </section>\r
      }\r
      @case ('result') {\r
        <section class="ledger-panel" aria-labelledby="admin-transfer-result" data-testid="transfer-result">\r
          <h2 tabindex="-1" #stepHeading id="admin-transfer-result">{{ t('Simulated transfer recorded', 'انتقال آزمایشی ثبت شد') }}</h2>\r
          <p>{{ t('Tracking ID', 'شناسه پیگیری') }}: <strong data-testid="transfer-result-id"><bdi dir="ltr">{{ current.id }}</bdi></strong></p>\r
          <div class="ledger-actions">\r
            <a app-button variant="secondary" [href]="transactionsHref" data-testid="transfer-find" (click)="store.tracking.set(current.id)">{{ t('View in transactions', 'نمایش در تراکنش‌ها') }}</a>\r
            <button app-button type="button" variant="ghost" (click)="editTransfer()">{{ t('New transfer', 'انتقال جدید') }}</button>\r
          </div>\r
        </section>\r
      }\r
      @default {\r
        <form class="ledger-panel" [formGroup]="form" (ngSubmit)="review()" data-testid="transfer-form" novalidate>\r
          <h2 tabindex="-1" #stepHeading>{{ t('Enter transfer details', 'ورود اطلاعات انتقال') }}</h2>\r
          <p>{{ t('Use demo data only. This form does not send money.', 'فقط از داده‌های نمونه استفاده کنید. این فرم پولی منتقل نمی‌کند.') }}</p>\r
          <div class="ledger-fields">\r
            <label for="admin-transfer-customer">{{ t('Verified customer', 'مشتری احراز‌شده') }}\r
              <select #customerField app-select id="admin-transfer-customer" formControlName="customer" required data-testid="transfer-customer"\r
                [attr.aria-invalid]="attempted() && form.controls.customer.invalid ? 'true' : null">\r
                <option value="">{{ t('Choose a customer', 'مشتری را انتخاب کنید') }}</option>\r
                @for (customer of store.customers(); track customer.id) {\r
                  <option [value]="customer.id" [disabled]="!customer.verified">{{ customer.label }}{{ customer.verified ? '' : t(' (not verified)', ' (احراز‌نشده)') }}</option>\r
                }\r
              </select>\r
            </label>\r
            <label for="admin-transfer-destination">{{ t('Destination', 'مقصد') }}\r
              <select #destinationField app-select id="admin-transfer-destination" formControlName="destination" required data-testid="transfer-destination"\r
                [attr.aria-invalid]="attempted() && form.controls.destination.invalid ? 'true' : null">\r
                <option value="">{{ t('Choose a destination', 'مقصد را انتخاب کنید') }}</option>\r
                @for (destination of store.destinations(); track destination.id) {\r
                  <option [value]="destination.id">{{ destination.label }} · {{ mask(destination.id) }}</option>\r
                }\r
              </select>\r
            </label>\r
            <label for="admin-transfer-amount">{{ t('Amount (IRR)', 'مبلغ (ریال)') }}\r
              <input #amountField app-input id="admin-transfer-amount" dir="ltr" formControlName="amount" [appExactAmount]="policy" required data-testid="transfer-amount"\r
                [attr.aria-invalid]="amountError ? 'true' : null" [attr.aria-describedby]="amountError ? 'admin-transfer-amount-error' : null">\r
            </label>\r
          </div>\r
          <button app-button type="submit" data-testid="transfer-review-button">{{ t('Review transfer', 'مرور انتقال') }}</button>\r
          @if (attempted() && (form.controls.customer.invalid || form.controls.destination.invalid)) {\r
            <p class="ledger-error" role="alert">{{ t('Choose a verified customer and a destination.', 'یک مشتری احراز‌شده و یک مقصد انتخاب کنید.') }}</p>\r
          }\r
          @if (amountError) { <p class="ledger-error" id="admin-transfer-amount-error">{{ amountError }}</p> }\r
          @if (failure()) { <p class="ledger-error" role="alert">{{ t('The demo transfer could not be recorded. Check that the selected customer is verified and the destination is available, then review again.', 'انتقال آزمایشی ثبت نشد. احراز مشتری و در دسترس بودن مقصد را بررسی و دوباره مرور کنید.') }}</p> }\r
        </form>\r
      }\r
    }\r
  } @else {\r
    <div class="ledger-filters" role="group" [attr.aria-label]="t('Ledger filters', 'فیلترهای دفتر تراکنش')">\r
      @if (view() !== 'settlement') {\r
        <label>{{ t('Status', 'وضعیت') }}\r
          <select app-select #statusFilter [value]="filters().status" (change)="filter('status', statusFilter.value)" data-testid="ledger-status">\r
            <option value="">{{ t('All statuses', 'همه وضعیت‌ها') }}</option>\r
            <option value="settled">{{ statusLabel('settled') }}</option>\r
            <option value="review">{{ statusLabel('review') }}</option>\r
          </select>\r
        </label>\r
      }\r
      <label>{{ t('From date', 'از تاریخ') }}\r
        <input app-input type="date" dir="ltr" [value]="filters().from" (input)="filterInput('from', $event)" data-testid="ledger-from"\r
          [attr.aria-invalid]="badDates() ? 'true' : null" [attr.aria-describedby]="badDates() ? 'admin-ledger-dates' : null">\r
      </label>\r
      <label>{{ t('To date', 'تا تاریخ') }}\r
        <input app-input type="date" dir="ltr" [value]="filters().to" (input)="filterInput('to', $event)" data-testid="ledger-to"\r
          [attr.aria-invalid]="badDates() ? 'true' : null" [attr.aria-describedby]="badDates() ? 'admin-ledger-dates' : null">\r
      </label>\r
      <label>{{ t('Tracking ID', 'شناسه پیگیری') }}\r
        <input app-input type="search" dir="ltr" [value]="tracking()" (input)="filterInput('tracking', $event)" data-testid="ledger-tracking">\r
      </label>\r
      <button app-button type="button" variant="ghost" data-testid="ledger-clear" (click)="clearFilters()">{{ t('Clear filters', 'پاک کردن فیلترها') }}</button>\r
    </div>\r
    @if (badDates()) { <p class="ledger-error" id="admin-ledger-dates" role="alert">{{ t('The end date must be on or after the start date.', 'تاریخ پایان نباید پیش از تاریخ آغاز باشد.') }}</p> }\r
    @if (view() === 'reports') {\r
      <div class="ledger-actions">\r
        <button app-button type="button" data-testid="ledger-export" [disabled]="!rows().length" (click)="exportReport()">{{ t('Export CSV', 'دریافت CSV') }}</button>\r
        <p>{{ t('Exports all matching demo rows. Amounts are in IRR.', 'همه ردیف‌های نمونه مطابق فیلتر صادر می‌شوند. مبلغ‌ها به ریال‌اند.') }}</p>\r
      </div>\r
    }\r
    @if (view() === 'settlement') { <p #settlementStatus tabindex="-1" role="status" data-testid="settlement-result">{{ status() }}</p> }\r
    <ng-template #actions let-row>\r
      @if (view() === 'settlement') {\r
        <button app-button type="button" size="sm" variant="secondary" (click)="resolve(row.id)" data-testid="settlement-resolve"\r
          [attr.data-tracking-id]="row.id" [attr.aria-label]="t('Resolve', 'رفع مغایرت') + ' ' + row.id">{{ t('Resolve', 'رفع مغایرت') }}</button>\r
      } @else {\r
        <button app-button type="button" size="sm" variant="secondary" (click)="showReceipt(row.id, $event)" data-testid="ledger-receipt"\r
          [attr.data-tracking-id]="row.id" [attr.aria-label]="t('Receipt for', 'رسید برای') + ' ' + row.id">{{ t('Receipt', 'رسید') }}</button>\r
      }\r
    </ng-template>\r
    <baft-data-grid paginated [rows]="rows()" [rowKey]="rowKey" [locale]="locale()" [(query)]="query" data-testid="ledger-grid"\r
      [label]="view() === 'settlement' ? t('Settlement queue', 'صف تسویه') : view() === 'reports' ? t('Report results', 'نتیجه گزارش') : t('Transactions', 'تراکنش‌ها')"\r
      [emptyText]="t('No matching transactions.', 'تراکنش مطابق فیلترها پیدا نشد.')">\r
      <ng-template uiGridColumn="id" [header]="t('Tracking ID', 'شناسه پیگیری')" [width]="146" let-row><bdi dir="ltr">{{ row.id }}</bdi></ng-template>\r
      <ng-template uiGridColumn="date" [header]="t('Date', 'تاریخ')" [width]="130" let-row><bdi dir="ltr">{{ row.date }}</bdi></ng-template>\r
      <ng-template uiGridColumn="minorUnits" [header]="t('Amount (IRR)', 'مبلغ (ریال)')" [width]="180" let-row><bdi dir="ltr">{{ row.minorUnits }}</bdi></ng-template>\r
      <ng-template uiGridColumn="status" [header]="t('Status', 'وضعیت')" [width]="142" let-row>{{ statusLabel(row.status) }}</ng-template>\r
      <ng-template uiGridColumn="discrepancy" [header]="t('Discrepancy (IRR)', 'مغایرت (ریال)')" [width]="168" let-row><bdi dir="ltr">{{ row.discrepancy }}</bdi></ng-template>\r
      <ng-template uiGridColumn="action" [header]="t('Action', 'عملیات')" [width]="146" let-row><ng-container [ngTemplateOutlet]="actions" [ngTemplateOutletContext]="{$implicit: row}" /></ng-template>\r
      @if (view() === 'settlement') {\r
        <ng-template uiGridDetailRow let-row>\r
          <section class="ledger-discrepancy" aria-labelledby="admin-settlement-detail-heading" data-testid="settlement-details" [attr.data-tracking-id]="row.id">\r
            <h2 id="admin-settlement-detail-heading">{{ t('Discrepancy details', 'جزئیات مغایرت') }}</h2>\r
            @let comparison = compareDiscrepancy(row);\r
            <dl class="ledger-details">\r
              <dt>{{ t('Tracking ID', 'شناسه پیگیری') }}</dt><dd><bdi dir="ltr">{{ row.id }}</bdi></dd>\r
              <dt>{{ t('Masked destination', 'مقصد پوشیده') }}</dt><dd><bdi dir="ltr">{{ mask(row.destinationId) }}</bdi></dd>\r
              @if (comparison) {\r
                <dt>{{ t('Expected (IRR)', 'مبلغ مورد انتظار (ریال)') }}</dt><dd><bdi dir="ltr">{{ comparison.expected }}</bdi></dd>\r
                <dt>{{ t('Recorded (IRR)', 'مبلغ ثبت‌شده (ریال)') }}</dt><dd><bdi dir="ltr">{{ comparison.recorded }}</bdi></dd>\r
                <dt>{{ t('Expected minus recorded (IRR)', 'اختلاف مورد انتظار و ثبت‌شده (ریال)') }}</dt><dd><bdi dir="ltr">{{ comparison.difference }}</bdi></dd>\r
              }\r
            </dl>\r
            @if (!comparison) { <p class="ledger-error">{{ t('The saved amounts cannot be compared.', 'مبالغ ذخیره‌شده قابل مقایسه نیستند.') }}</p> }\r
          </section>\r
        </ng-template>\r
      }\r
    </baft-data-grid>\r
    @if (receipt(); as row) {\r
      <section adminReceipt class="ledger-panel" aria-labelledby="admin-ledger-receipt-heading" data-testid="ledger-receipt-panel"\r
        [trackingId]="row.id" [english]="english()">\r
        <h2 tabindex="-1" #receiptHeading id="admin-ledger-receipt-heading">{{ t('Sample receipt', 'رسید نمونه') }}</h2>\r
        <dl class="ledger-details">\r
          <dt>{{ t('Tracking ID', 'شناسه پیگیری') }}</dt><dd><bdi dir="ltr">{{ row.id }}</bdi></dd>\r
          <dt>{{ t('Date', 'تاریخ') }}</dt><dd><bdi dir="ltr">{{ row.date }}</bdi></dd>\r
          <dt>{{ t('Status', 'وضعیت') }}</dt><dd>{{ statusLabel(row.status) }}</dd>\r
          <dt>{{ t('Masked destination', 'مقصد پوشیده') }}</dt><dd data-testid="ledger-receipt-mask"><bdi dir="ltr">{{ row.destination }}</bdi></dd>\r
          <dt>{{ t('Amount (IRR)', 'مبلغ (ریال)') }}</dt><dd><bdi dir="ltr">{{ row.minorUnits }}</bdi></dd>\r
        </dl>\r
        <button app-button type="button" variant="ghost" (click)="closeReceipt()">{{ t('Close receipt', 'بستن رسید') }}</button>\r
      </section>\r
    }\r
  }\r
</section>\r
`,styles:[`:host, .ledger { display: block; min-inline-size: 0; }\r
.ledger { font-variant-numeric: tabular-nums; }\r
.ledger-filters, .ledger-fields, .ledger-actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: var(--ui-space-3);\r
  align-items: end;\r
  margin-block-end: var(--ui-space-4);\r
}\r
.ledger-filters label, .ledger-fields label {\r
  display: grid;\r
  gap: var(--ui-space-1);\r
  flex: 1 1 10rem;\r
  min-inline-size: 0;\r
}\r
.ledger-actions { align-items: center; margin-block-end: var(--ui-space-3); }\r
.ledger-actions p { margin: 0; }\r
.ledger-panel {\r
  max-inline-size: 48rem;\r
  padding: var(--ui-space-4);\r
  margin-block-start: var(--ui-space-4);\r
  border: 1px solid var(--ui-border);\r
  border-radius: var(--ui-radius-md);\r
  background: var(--ui-surface);\r
}\r
.ledger-panel h2 { margin-block: 0 var(--ui-space-3); }\r
.ledger-details { display: grid; grid-template-columns: minmax(0, auto) minmax(0, 1fr); gap: var(--ui-space-2) var(--ui-space-4); }\r
.ledger-details dt { color: var(--ui-text-muted); }\r
.ledger-details dd { margin: 0; overflow-wrap: anywhere; }\r
.ledger-error { color: var(--ui-danger); }\r
.ledger-discrepancy { max-inline-size: min(36rem, 70vw); white-space: normal; }\r
.ledger-discrepancy h2 { margin-block: 0 var(--ui-space-3); font-size: 1rem; }\r
.ledger-discrepancy .ledger-details { margin-block: 0; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }\r
`]}]}],null,{english:[{type:O,args:[{isSignal:!0,alias:"english",required:!1}]}],view:[{type:O,args:[{isSignal:!0,alias:"view",required:!1}]}],heading:[{type:z,args:["stepHeading",{isSignal:!0}]}],customerField:[{type:z,args:["customerField",{read:M,isSignal:!0}]}],destinationField:[{type:z,args:["destinationField",{read:M,isSignal:!0}]}],amountField:[{type:z,args:["amountField",{read:M,isSignal:!0}]}],receiptHeading:[{type:z,args:["receiptHeading",{isSignal:!0}]}],settlementStatus:[{type:z,args:["settlementStatus",{isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&eu(V,{className:"AdminLedgerComponent",filePath:"examples/baft-admin/ledger/ledger.component.ts",lineNumber:19});function au(n){return n.replace(/[۰-۹٠-٩]/g,e=>String(e.charCodeAt(0)&15))}const tt=Object.freeze({minLength:6,maxLength:20});function ru(n,e,u=tt){const t=au(e).trim();switch(n){case"national":return/^\d{10}$/.test(t)&&!/^(\d)\1{9}$/.test(t);case"postal":return/^\d{10}$/.test(t);case"account":return Number.isSafeInteger(u.minLength)&&Number.isSafeInteger(u.maxLength)&&u.minLength>=1&&u.maxLength>=u.minLength&&/^\d+$/.test(t)&&t.length>=u.minLength&&t.length<=u.maxLength;case"mobile":case"landline":{if(!/^\+?\d+(?:[\p{Zs}-]\d+)*$/u.test(t))return!1;const a=t.replace(/[\p{Zs}-]/gu,""),l=a.replace(/^(?:\+98|0098|0)/,"");return l!==a&&(n==="mobile"?/^9\d{9}$/:/^\d{10}$/).test(l)}case"card":{if(!/^\d+(?:[\p{Zs}-]\d+)*$/u.test(t))return!1;const a=t.replace(/[\p{Zs}-]/gu,"");if(a.length!==16||/^(\d)\1{15}$/.test(a))return!1;let l=0;for(let p=0;p<a.length;p++){const I=Number(a[p]),q=p%2===0?I*2:I;l+=q>9?q-9:q}return l%10===0}case"iban":{if(!new RegExp("^[iI][rR]\\d*(?:\\p{Zs}\\d+)*$","u").test(t))return!1;const a=t.replace(new RegExp("\\p{Zs}","gu"),"").slice(2);if(a.length!==24||Number(a.slice(0,2))<2||a.startsWith("99"))return!1;let l=0;for(const p of a.slice(2)+"1827"+a.slice(0,2))l=(l*10+Number(p))%97;return l===1}default:return!1}}function me(n){const e=au(n).trim();return ru("mobile",e)?e.replace(/[\p{Zs}-]/gu,"").replace(/^(?:\+98|0098)/,"0"):null}class fe{provider;publish;generation=0;current={status:"idle"};constructor(e,u){this.provider=e,this.publish=u}reset(){this.generation++,this.set({status:"idle"})}async run(e,u){const t=this.current;if(t.status!=="idle"&&t.status!=="unavailable")return;const a=t.status==="unavailable"?t.attempt+1:1,l=++this.generation;this.set({status:"pending",attempt:a});let p;try{p=await this.provider(e,a)}catch{p="unavailable"}l===this.generation&&(p==="verified"&&u(),this.set({status:p,attempt:a}))}set(e){this.current=e,this.publish(e)}}const Y={verified:{national:"1000000001",mobile:"09000000001"},retry:{national:"1000000011",mobile:"09000000002"},notFound:{national:"1000000028",mobile:"09000000003"}};function ge(n=()=>new Promise(e=>setTimeout(e,450))){return async(e,u)=>{await n();const t=a=>e.national===a.national&&e.mobile===a.mobile;if(t(Y.retry)&&u===1)throw new Error("Demo inquiry temporarily unavailable");return t(Y.verified)||t(Y.retry)?"verified":"not-found"}}const _e=new Ct("Admin customer inquiry",{providedIn:"root",factory:()=>ge()}),et=(n,e)=>e.id;function be(n,e){if(n&1){const u=F();r(0,"li")(1,"div")(2,"strong")(3,"bdi"),s(4),o()(),r(5,"p"),s(6),o()(),r(7,"button",13),m("click",function(){const a=f(u).$implicit,l=c(3);return g(l.openProfile(a.id))}),s(8),o()()}if(n&2){const u=e.$implicit,t=c(3);i(4),d(u.label),i(),Ou("verified",u.verified),i(),d(u.verified?t.text("Demo match confirmed.","تطابق نمایشی تأیید شد."):t.text("Not verified","تأیید نشده")),i(),_("aria-pressed",t.customerId()===u.id)("aria-label",t.text("Open profile: ","باز کردن پرونده: ")+u.label),i(),d(t.text("Open profile","باز کردن پرونده"))}}function ve(n,e){if(n&1){const u=F();r(0,"app-form-field",9)(1,"input",10),m("input",function(a){f(u);const l=c(2);return g(l.search.set(l.inputValue(a)))}),o()(),r(2,"p",11),s(3),o(),r(4,"ul",12),k(5,be,9,7,"li",null,et),o()}if(n&2){const u=c(2),t=E(0);C("controlId",t+"search")("label",u.text("Search customers","جست‌وجوی مشتریان")),i(),C("id",t+"search")("value",u.search()),i(2),d(u.visibleCustomers().length?"":u.text("No customers match this search.","مشتری‌ای با این جست‌وجو پیدا نشد.")),i(2),D(u.visibleCustomers())}}function he(n,e){if(n&1&&(r(0,"p"),s(1),o()),n&2){const u=c(2);i(),d(u.text("No customers yet.","هنوز مشتری ثبت نشده است."))}}function Ae(n,e){if(n&1&&s(0),n&2){const u=c(3);b(" ",u.text("Demo match confirmed.","تطابق نمایشی تأیید شد.")," ")}}function Fe(n,e){if(n&1&&s(0),n&2){const u=c(3);b(" ",u.text("Checking the customer details…","در حال بررسی اطلاعات مشتری…")," ")}}function ye(n,e){if(n&1&&s(0),n&2){const u=c(3);b(" ",u.text("The demo inquiry is temporarily unavailable. Try again.","استعلام آزمایشی موقتاً در دسترس نیست. دوباره تلاش کنید.")," ")}}function xe(n,e){if(n&1&&s(0),n&2){const u=c(3);b(" ",u.text("No match. Check the national ID and mobile number, then submit again.","تطابقی پیدا نشد. کد ملی و شماره همراه را بررسی و دوباره ارسال کنید.")," ")}}function we(n,e){if(n&1&&s(0),n&2){const u=c(3);b(" ",u.text("Not verified. Use synthetic data only.","تأیید نشده است. فقط از اطلاعات ساختگی استفاده کنید.")," ")}}function ke(n,e){if(n&1){const u=F();r(0,"form",16),m("ngSubmit",function(){f(u);const a=c(3);return g(a.submitInquiry())}),r(1,"div",17)(2,"app-form-field",18)(3,"input",19),m("input",function(a){f(u);const l=c(3);return g(l.editInquiry("national",l.inputValue(a)))}),o()(),r(4,"app-form-field",18)(5,"input",20),m("input",function(a){f(u);const l=c(3);return g(l.editInquiry("mobile",l.inputValue(a)))}),o()()(),r(6,"div",6)(7,"button",21),s(8),o()()(),r(9,"details")(10,"summary"),s(11),o(),r(12,"div",6)(13,"button",13),m("click",function(){f(u);const a=c(3);return g(a.loadFixture("verified"))}),s(14),o(),r(15,"button",13),m("click",function(){f(u);const a=c(3);return g(a.loadFixture("retry"))}),s(16),o(),r(17,"button",13),m("click",function(){f(u);const a=c(3);return g(a.loadFixture("notFound"))}),s(18),o()()()}if(n&2){c();const u=E(5),t=c(2),a=E(0),l=t.errors().has("national")?t.text("Enter a valid national ID.","کد ملی معتبر وارد کنید."):"",p=t.errors().has("mobile")?t.text("Enter a valid Iranian mobile number.","شماره همراه معتبر ایرانی وارد کنید."):"";i(2),C("controlId",a+"national")("label",t.text("National ID","کد ملی"))("error",l),i(),C("id",a+"national")("value",t.national())("invalid",!!l),_("aria-describedby",t.description(a+"national",l)),i(),C("controlId",a+"mobile")("label",t.text("Mobile number","شماره همراه"))("error",p),i(),C("id",a+"mobile")("value",t.mobile())("invalid",!!p),_("aria-describedby",t.description(a+"mobile",p)),i(2),_("aria-disabled",u==="pending"||u==="not-found"?"true":null),i(),b(" ",u==="unavailable"?t.text("Retry inquiry","تلاش دوباره برای استعلام"):t.text("Check identity","استعلام هویت")," "),i(3),d(t.text("Load demo inputs","بارگذاری داده آزمایشی")),i(3),d(t.text("Match","تطابق")),i(2),d(t.text("Temporary failure","خطای موقت")),i(2),d(t.text("No match","بدون تطابق"))}}function De(n,e){if(n&1&&(r(0,"div",8)(1,"h2",14),s(2),r(3,"bdi"),s(4),o()(),nu(5),r(6,"p",15),h(7,Ae,1,1)(8,Fe,1,1)(9,ye,1,1)(10,xe,1,1)(11,we,1,1),o(),h(12,ke,19,20),o()),n&2){const u=e,t=c(2);i(2),b("",t.text("Customer profile:","پرونده مشتری:")," "),i(2),d(u.label),i();const a=iu(t.inquiry().status);i(),Ou("verified",u.verified),_("data-state",u.verified?"verified":a),i(),A(u.verified?7:a==="pending"?8:a==="unavailable"?9:a==="not-found"?10:11),i(5),A(u.verified?-1:12)}}function Ee(n,e){if(n&1){const u=F();r(0,"div",2)(1,"h2"),s(2),o(),r(3,"p"),s(4),o(),r(5,"form",3),m("ngSubmit",function(){f(u);const a=c();return g(a.createCustomer())}),r(6,"app-form-field",4)(7,"input",5),m("input",function(a){f(u);const l=c();return l.alias.set(l.inputValue(a)),g(l.clearError("alias"))}),o()(),r(8,"div",6)(9,"button",7),s(10),o()()(),h(11,ve,7,5)(12,he,2,1,"p"),o(),h(13,De,13,8,"div",8)}if(n&2){let u;const t=c(),a=E(0);i(2),d(t.text("Customers","مشتریان")),i(2),d(t.text("Create a fictional customer and check their verification status.","یک مشتری آزمایشی بسازید و وضعیت احراز هویت او را بررسی کنید."));const l=t.text("Use a fictional name without digits.","از یک نام ساختگی بدون رقم استفاده کنید."),p=t.errors().has("alias")?t.text("Enter a fictional name using letters and spaces.","یک نام ساختگی با حروف و فاصله وارد کنید."):"";i(2),C("controlId",a+"alias")("label",t.text("Customer alias","نام مستعار مشتری"))("hint",l)("error",p),i(),C("id",a+"alias")("value",t.alias())("invalid",!!p),_("aria-describedby",t.description(a+"alias",p,l)),i(3),d(t.text("Create customer","ایجاد مشتری")),i(),A(t.store.customers().length?11:12),i(2),A((u=t.customer())?13:-1,u)}}function Ie(n,e){if(n&1){const u=F();r(0,"li")(1,"div")(2,"strong")(3,"bdi"),s(4),o()(),r(5,"p")(6,"bdi",37),s(7),o()()(),r(8,"button",13),m("click",function(){const a=f(u).$implicit,l=c(3);return g(l.openDestination(a))}),s(9),o()()}if(n&2){const u=e.$implicit,t=c(3);i(4),d(u.label),i(3),d(u.masked),i(),_("aria-label",t.text("Edit destination: ","ویرایش مقصد: ")+u.label)("data-testid","edit-destination-"+u.id),i(),d(t.text("Edit","ویرایش"))}}function Me(n,e){if(n&1&&(r(0,"ul",25),k(1,Ie,10,5,"li",null,et),o()),n&2){const u=c(2);i(),D(u.store.destinations())}}function Te(n,e){if(n&1&&(r(0,"p"),s(1),o()),n&2){const u=c(2);i(),d(u.text("No destinations yet. Add one using the form.","هنوز مقصدی ثبت نشده است. از فرم برای افزودن مقصد استفاده کنید."))}}function Ne(n,e){if(n&1){const u=F();r(0,"button",13),m("click",function(){f(u);const a=c(2);return g(a.cancelDestinationEdit())}),s(1),o()}if(n&2){const u=c(2);i(),d(u.text("Cancel edit","لغو ویرایش"))}}function Re(n,e){if(n&1){const u=F();r(0,"div",2)(1,"h2"),s(2),o(),r(3,"dl",22)(4,"dt"),s(5),o(),r(6,"dd"),s(7),o(),r(8,"dt"),s(9),o(),r(10,"dd")(11,"bdi",23),s(12,"•••• 0001"),o()()(),r(13,"p"),s(14),o()(),r(15,"div",2)(16,"h2"),s(17),o(),r(18,"p"),s(19),o(),r(20,"a",24),s(21),o(),h(22,Me,3,0,"ul",25)(23,Te,2,1,"p"),o(),r(24,"div",2)(25,"h2"),s(26),o(),r(27,"p",26),s(28),o(),r(29,"form",27),m("ngSubmit",function(){f(u);const a=c();return g(a.saveDestination())}),r(30,"app-form-field",4)(31,"input",28),m("input",function(a){f(u);const l=c();return l.destinationLabel.set(l.inputValue(a)),l.clearError("destinationLabel"),g(l.destinationSaved.set(!1))}),o()(),r(32,"div",17)(33,"app-form-field",9)(34,"select",29,0),m("change",function(){f(u);const a=su(35),l=c();return g(l.changeDestinationKind(a.value))}),r(36,"option",30),s(37),o(),r(38,"option",31),s(39),o(),r(40,"option",32),s(41),o()()(),r(42,"app-form-field",33)(43,"input",34),m("input",function(a){f(u);const l=c();return l.destinationNumber.set(l.inputValue(a)),l.clearError("destinationNumber"),g(l.destinationSaved.set(!1))}),o()()(),r(44,"div",6)(45,"button",35),s(46),o(),h(47,Ne,2,1,"button",36),o()()()}if(n&2){const u=c(),t=E(0);i(2),d(u.text("Source account","حساب مبدأ")),i(3),d(u.text("Account alias","نام مستعار حساب")),i(2),d(u.text("Demo operating account","حساب عملیاتی آزمایشی")),i(2),d(u.text("Account number","شماره حساب")),i(5),d(u.text("Transfers in this simulation use this fixed source.","در انتقال‌های آزمایشی از این حساب ثابت استفاده می‌شود.")),i(3),d(u.text("Transfer destinations","مقصدهای انتقال")),i(2),d(u.text("Only the alias and the last four digits are kept in this demo.","در این نمونه فقط نام مستعار و چهار رقم آخر نگه داشته می‌شود.")),i(2),d(u.text("Go to transfer","رفتن به انتقال وجه")),i(),A(u.store.destinations().length?22:23);const a=u.editing();i(4),d(a?u.text("Edit destination","ویرایش مقصد"):u.text("Add destination","افزودن مقصد")),i(2),d(u.destinationSaved()?u.text("Destination saved.","مقصد ذخیره شد."):"");const l=u.text("Use a fictional name without digits.","از یک نام ساختگی بدون رقم استفاده کنید."),p=u.errors().has("destinationLabel")?u.text("Enter a fictional name using letters and spaces.","یک نام ساختگی با حروف و فاصله وارد کنید."):"",I=a?u.text("Leave blank to keep the current number.","برای حفظ شماره فعلی، این فیلد را خالی بگذارید."):"",q=u.errors().has("destinationNumber")?u.text("Enter a valid number for the selected type.","شماره معتبر متناسب با نوع انتخاب‌شده وارد کنید."):"";i(2),C("controlId",t+"destination-label")("label",u.text("Destination alias","نام مستعار مقصد"))("hint",l)("error",p),i(),C("id",t+"destination-label")("value",u.destinationLabel())("invalid",!!p),_("aria-describedby",u.description(t+"destination-label",p,l)),i(2),C("controlId",t+"destination-kind")("label",u.text("Number type","نوع شماره")),i(),C("id",t+"destination-kind")("value",u.destinationKind()),i(3),d(u.text("IBAN","شماره شبا")),i(2),d(u.text("Account number","شماره حساب")),i(2),d(u.text("Card number","شماره کارت")),i(),C("controlId",t+"destination-number")("label",u.text("Destination number","شماره مقصد"))("hint",I)("error",q)("required",!a),i(),C("id",t+"destination-number")("required",!a)("value",u.destinationNumber())("invalid",!!q),_("inputmode",u.destinationKind()==="iban"?"text":"numeric")("aria-describedby",u.description(t+"destination-number",q,I)),i(3),d(u.text("Save destination","ذخیره مقصد")),i(),A(a?47:-1)}}class j{english=P(!1,...ngDevMode?[{debugName:"english"}]:[]);view=P("customers",...ngDevMode?[{debugName:"view"}]:[]);store=y(T);alias=v("",...ngDevMode?[{debugName:"alias"}]:[]);search=v("",...ngDevMode?[{debugName:"search"}]:[]);visibleCustomers=x(()=>{const e=this.searchKey(this.search());return this.store.customers().filter(u=>this.searchKey(u.label).includes(e))},...ngDevMode?[{debugName:"visibleCustomers"}]:[]);customerId=v(null,...ngDevMode?[{debugName:"customerId"}]:[]);customer=x(()=>this.store.customers().find(e=>e.id===this.customerId()),...ngDevMode?[{debugName:"customer"}]:[]);inquiry=v({status:"idle"},...ngDevMode?[{debugName:"inquiry"}]:[]);national=v("",...ngDevMode?[{debugName:"national"}]:[]);mobile=v("",...ngDevMode?[{debugName:"mobile"}]:[]);errors=v(new Set,...ngDevMode?[{debugName:"errors"}]:[]);editing=v(null,...ngDevMode?[{debugName:"editing"}]:[]);destinationLabel=v("",...ngDevMode?[{debugName:"destinationLabel"}]:[]);destinationKind=v("iban",...ngDevMode?[{debugName:"destinationKind"}]:[]);destinationNumber=v("",...ngDevMode?[{debugName:"destinationNumber"}]:[]);destinationSaved=v(!1,...ngDevMode?[{debugName:"destinationSaved"}]:[]);id=Wu("admin-people-");injector=y(ou);host=y(M);controller=new fe(y(_e),e=>this.inquiry.set(e));constructor(){y(Iu).onDestroy(()=>this.clearInquiry())}ngOnChanges(e){e.view&&!e.view.firstChange&&(this.customerId.set(null),this.search.set(""),this.alias.set(""),this.clearInquiry(),this.resetDestination(),this.errors.set(new Set))}text(e,u){return this.english()?e:u}description(e,u,t=""){return[t&&`${e}-hint`,u&&`${e}-error`].filter(Boolean).join(" ")||null}clearError(e){this.errors().has(e)&&this.errors.update(u=>new Set([...u].filter(t=>t!==e)))}inputValue(e){const u=e.currentTarget;return u instanceof HTMLInputElement?u.value:""}createCustomer(){const e=this.alias().trim();if(!this.isAlias(e)){this.errors.update(u=>new Set([...u,"alias"])),this.focusAfterRender("customer-alias");return}this.alias.set(""),this.clearError("alias"),this.openProfile(this.store.addCustomer(e))}openProfile(e){this.customerId()!==e&&(this.clearInquiry(),this.customerId.set(e)),this.focusAfterRender("customer-profile-title")}editInquiry(e,u){this[e].set(u),this.clearError(e),this.inquiry().status!=="idle"&&this.controller.reset()}loadFixture(e){this.editInquiry("national",Y[e].national),this.editInquiry("mobile",Y[e].mobile),this.focusAfterRender("customer-national")}submitInquiry(){const e=this.customer();if(!e||e.verified||this.inquiry().status==="pending")return;const u=au(this.national()).trim(),t=me(this.mobile()),a=[];if(ru("national",u)||a.push("national"),t===null&&a.push("mobile"),this.errors.update(l=>new Set([...l,...a])),a.length||t===null){this.focusAfterRender(`customer-${a[0]}`);return}this.controller.run({national:u,mobile:t},()=>{this.store.verifyCustomer(e.id),this.national.set(""),this.mobile.set(""),this.focusAfterRender("customer-profile-title")})}openDestination(e){this.resetDestination(),this.editing.set(e),this.destinationLabel.set(e.label),this.focusAfterRender("destination-label",!0)}changeDestinationKind(e){e!=="iban"&&e!=="account"&&e!=="card"||(this.destinationKind.set(e),this.destinationNumber.set(""),this.clearError("destinationNumber"))}cancelDestinationEdit(){const e=this.editing()?.id;this.resetDestination(),e&&this.focusAfterRender(`edit-destination-${e}`)}saveDestination(){const e=this.destinationLabel().trim(),u=au(this.destinationNumber()).trim(),t=this.destinationKind(),a=this.editing(),l=[];if(e!==a?.label&&!this.isAlias(e)&&l.push("destinationLabel"),!(a&&!u)&&!ru(t,u)&&l.push("destinationNumber"),this.errors.update(I=>new Set([...I,...l])),l.length){this.focusAfterRender(l[0]==="destinationLabel"?"destination-label":"destination-number");return}const p=a&&!u?a.masked:`•••• ${u.replace(/\D/g,"").slice(-4)}`;this.store.saveDestination(e,p,a?.id),this.resetDestination(),this.destinationSaved.set(!0),a&&this.focusAfterRender(`edit-destination-${a.id}`)}searchKey(e){return e.normalize("NFKC").toLowerCase().replace(/ي/g,"ی").replace(/ك/g,"ک").trim()}isAlias(e){return e.length<=60&&new RegExp("^(?=.*\\p{L})[\\p{L}\\p{M}\\p{Zs}\\u200c'’\\-]+$","u").test(e)}clearInquiry(){this.controller.reset(),this.national.set(""),this.mobile.set(""),this.clearError("national"),this.clearError("mobile")}resetDestination(){this.editing.set(null),this.destinationLabel.set(""),this.destinationKind.set("iban"),this.destinationNumber.set(""),this.destinationSaved.set(!1),this.clearError("destinationLabel"),this.clearError("destinationNumber")}focusAfterRender(e,u=!1){G({write:()=>{const t=Array.from(this.host.nativeElement.querySelectorAll("[data-testid]")).find(a=>a.dataset.testid===e);t?.focus(),u&&t instanceof HTMLInputElement&&t.select()}},{injector:this.injector})}static ɵfac=function(u){return new(u||j)};static ɵcmp=X({type:j,selectors:[["admin-people"]],inputs:{english:[1,"english"],view:[1,"view"]},features:[Ru],decls:4,vars:4,consts:[["typeInput",""],[1,"people"],[1,"panel"],["novalidate","","data-testid","customer-create-form",3,"ngSubmit"],["required","",3,"controlId","label","hint","error"],["app-input","","autocomplete","off","maxlength","60","required","","data-testid","customer-alias",3,"input","id","value","invalid"],[1,"actions"],["app-button","","type","submit","data-testid","customer-create"],["data-testid","customer-profile",1,"panel"],[3,"controlId","label"],["app-input","","type","search","autocomplete","off","data-testid","customer-search",3,"input","id","value"],["role","status"],["role","list","data-testid","customer-list",1,"rows"],["app-button","","variant","secondary","type","button",3,"click"],["tabindex","-1","data-testid","customer-profile-title"],["role","status","data-testid","inquiry-status",1,"inquiry-status"],["novalidate","","data-testid","customer-inquiry-form",3,"ngSubmit"],[1,"fields"],["required","",3,"controlId","label","error"],["app-input","","dir","ltr","inputmode","numeric","autocomplete","off","required","","data-testid","customer-national",3,"input","id","value","invalid"],["app-input","","dir","ltr","inputmode","tel","autocomplete","off","required","","data-testid","customer-mobile",3,"input","id","value","invalid"],["app-button","","type","submit","data-testid","customer-inquire"],["data-testid","source-account",1,"source"],["dir","ltr"],["app-button","","variant","secondary","href","#/baft-admin/transfer","data-testid","people-transfer-link"],["role","list","data-testid","destination-list",1,"rows"],["role","status","data-testid","destination-status",1,"save-status"],["novalidate","","data-testid","destination-form",3,"ngSubmit"],["app-input","","autocomplete","off","maxlength","60","required","","data-testid","destination-label",3,"input","id","value","invalid"],["app-select","","data-testid","destination-kind",3,"change","id","value"],["value","iban"],["value","account"],["value","card"],[3,"controlId","label","hint","error","required"],["app-input","","dir","ltr","autocomplete","off","data-testid","destination-number",3,"input","id","required","value","invalid"],["app-button","","type","submit","data-testid","destination-save"],["app-button","","variant","secondary","type","button"],["dir","ltr","data-testid","destination-masked"]],template:function(u,t){u&1&&(nu(0),r(1,"section",1),h(2,Ee,14,13)(3,Re,48,39),o()),u&2&&(iu(t.id+"-"),i(),_("lang",t.english()?"en":"fa")("dir",t.english()?"ltr":"rtl"),i(),A(t.view()==="customers"?2:3))},dependencies:[Zu,_u,$u,Bu,bu,_t,N,pu,L,Cu],styles:[`[_nghost-%COMP%] { display: block; min-inline-size: 0; }\r
.people[_ngcontent-%COMP%] {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));\r
  gap: var(--ui-space-4);\r
  align-items: start;\r
  color: var(--ui-text);\r
}\r
.panel[_ngcontent-%COMP%] {\r
  min-inline-size: 0;\r
  display: grid;\r
  gap: var(--ui-space-3);\r
  padding: var(--ui-space-4);\r
  border: 1px solid var(--ui-border);\r
  border-radius: var(--ui-radius-md);\r
  background: var(--ui-surface);\r
}\r
.panel[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%] { justify-self: start; }\r
h2[_ngcontent-%COMP%], p[_ngcontent-%COMP%] { margin: 0; }\r
h2[_ngcontent-%COMP%] { font-size: 1.125rem; overflow-wrap: anywhere; }\r
p[_ngcontent-%COMP%] { color: var(--ui-text-muted); }\r
form[_ngcontent-%COMP%], .fields[_ngcontent-%COMP%] { display: grid; gap: var(--ui-space-3); }\r
.fields[_ngcontent-%COMP%] { grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); }\r
.actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
.rows[_ngcontent-%COMP%] { display: grid; list-style: none; padding: 0; margin: 0; }\r
.rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  flex-wrap: wrap;\r
  gap: var(--ui-space-2) var(--ui-space-3);\r
  padding-block: var(--ui-space-3);\r
  border-block-start: 1px solid var(--ui-border);\r
}\r
.rows[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { overflow-wrap: anywhere; }\r
.rows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { max-inline-size: 100%; }\r
.verified[_ngcontent-%COMP%], .save-status[_ngcontent-%COMP%] { color: var(--ui-success); }\r
.save-status[_ngcontent-%COMP%]:empty { margin-block-end: calc(-1 * var(--ui-space-3)); }\r
[aria-disabled='true'][_ngcontent-%COMP%] { opacity: .7; cursor: not-allowed; }\r
summary[_ngcontent-%COMP%] { cursor: pointer; inline-size: fit-content; }\r
details[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] { margin-block-start: var(--ui-space-2); }\r
.source[_ngcontent-%COMP%] {\r
  display: grid;\r
  grid-template-columns: minmax(0, auto) minmax(0, 1fr);\r
  gap: var(--ui-space-2) var(--ui-space-3);\r
  margin: 0;\r
  overflow-wrap: anywhere;\r
}\r
.source[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] { color: var(--ui-text-muted); }\r
.source[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] { margin: 0; font-weight: 600; }`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&K(j,[{type:tu,args:[{selector:"admin-people",imports:[Zu,N,pu,L,Cu],changeDetection:uu.OnPush,template:`@let prefix = id + '-';\r
<section class="people" [attr.lang]="english() ? 'en' : 'fa'" [attr.dir]="english() ? 'ltr' : 'rtl'">\r
  @if (view() === 'customers') {\r
    <div class="panel">\r
      <h2>{{text('Customers', 'مشتریان')}}</h2>\r
      <p>{{text('Create a fictional customer and check their verification status.', 'یک مشتری آزمایشی بسازید و وضعیت احراز هویت او را بررسی کنید.')}}</p>\r
      <form novalidate (ngSubmit)="createCustomer()" data-testid="customer-create-form">\r
        @let aliasHelp = text('Use a fictional name without digits.', 'از یک نام ساختگی بدون رقم استفاده کنید.');\r
        @let aliasError = errors().has('alias') ? text('Enter a fictional name using letters and spaces.', 'یک نام ساختگی با حروف و فاصله وارد کنید.') : '';\r
        <app-form-field [controlId]="prefix + 'alias'" [label]="text('Customer alias', 'نام مستعار مشتری')" [hint]="aliasHelp" [error]="aliasError" required>\r
          <input app-input [id]="prefix + 'alias'" autocomplete="off" maxlength="60" required\r
            [value]="alias()" (input)="alias.set(inputValue($event)); clearError('alias')" [invalid]="!!aliasError"\r
            [attr.aria-describedby]="description(prefix + 'alias', aliasError, aliasHelp)" data-testid="customer-alias">\r
        </app-form-field>\r
        <div class="actions"><button app-button type="submit" data-testid="customer-create">{{text('Create customer', 'ایجاد مشتری')}}</button></div>\r
      </form>\r
      @if (store.customers().length) {\r
        <app-form-field [controlId]="prefix + 'search'" [label]="text('Search customers', 'جست‌وجوی مشتریان')">\r
          <input app-input type="search" [id]="prefix + 'search'" autocomplete="off" [value]="search()"\r
            (input)="search.set(inputValue($event))" data-testid="customer-search">\r
        </app-form-field>\r
        <p role="status">{{visibleCustomers().length ? '' : text('No customers match this search.', 'مشتری‌ای با این جست‌وجو پیدا نشد.')}}</p>\r
        <ul class="rows" role="list" data-testid="customer-list">\r
          @for (row of visibleCustomers(); track row.id) {\r
            <li>\r
              <div><strong><bdi>{{row.label}}</bdi></strong><p [class.verified]="row.verified">{{row.verified ? text('Demo match confirmed.', 'تطابق نمایشی تأیید شد.') : text('Not verified', 'تأیید نشده')}}</p></div>\r
              <button app-button variant="secondary" type="button" [attr.aria-pressed]="customerId() === row.id"\r
                [attr.aria-label]="text('Open profile: ', 'باز کردن پرونده: ') + row.label"\r
                (click)="openProfile(row.id)">{{text('Open profile', 'باز کردن پرونده')}}</button>\r
            </li>\r
          }\r
        </ul>\r
      } @else {\r
        <p>{{text('No customers yet.', 'هنوز مشتری ثبت نشده است.')}}</p>\r
      }\r
    </div>\r
    @if (customer(); as profile) {\r
      <div class="panel" data-testid="customer-profile">\r
        <h2 tabindex="-1" data-testid="customer-profile-title">{{text('Customer profile:', 'پرونده مشتری:')}} <bdi>{{profile.label}}</bdi></h2>\r
        @let status = inquiry().status;\r
        <p role="status" class="inquiry-status" [class.verified]="profile.verified" data-testid="inquiry-status" [attr.data-state]="profile.verified ? 'verified' : status">\r
          @if (profile.verified) { {{text('Demo match confirmed.', 'تطابق نمایشی تأیید شد.')}} }\r
          @else if (status === 'pending') { {{text('Checking the customer details…', 'در حال بررسی اطلاعات مشتری…')}} }\r
          @else if (status === 'unavailable') { {{text('The demo inquiry is temporarily unavailable. Try again.', 'استعلام آزمایشی موقتاً در دسترس نیست. دوباره تلاش کنید.')}} }\r
          @else if (status === 'not-found') { {{text('No match. Check the national ID and mobile number, then submit again.', 'تطابقی پیدا نشد. کد ملی و شماره همراه را بررسی و دوباره ارسال کنید.')}} }\r
          @else { {{text('Not verified. Use synthetic data only.', 'تأیید نشده است. فقط از اطلاعات ساختگی استفاده کنید.')}} }\r
        </p>\r
        @if (!profile.verified) {\r
          <form novalidate (ngSubmit)="submitInquiry()" data-testid="customer-inquiry-form">\r
            @let nationalError = errors().has('national') ? text('Enter a valid national ID.', 'کد ملی معتبر وارد کنید.') : '';\r
            @let mobileError = errors().has('mobile') ? text('Enter a valid Iranian mobile number.', 'شماره همراه معتبر ایرانی وارد کنید.') : '';\r
            <div class="fields">\r
              <app-form-field [controlId]="prefix + 'national'" [label]="text('National ID', 'کد ملی')" [error]="nationalError" required>\r
                <input app-input [id]="prefix + 'national'" dir="ltr" inputmode="numeric" autocomplete="off" required\r
                  [value]="national()" (input)="editInquiry('national', inputValue($event))"\r
                  [invalid]="!!nationalError" [attr.aria-describedby]="description(prefix + 'national', nationalError)"\r
                  data-testid="customer-national">\r
              </app-form-field>\r
              <app-form-field [controlId]="prefix + 'mobile'" [label]="text('Mobile number', 'شماره همراه')" [error]="mobileError" required>\r
                <input app-input [id]="prefix + 'mobile'" dir="ltr" inputmode="tel" autocomplete="off" required\r
                  [value]="mobile()" (input)="editInquiry('mobile', inputValue($event))"\r
                  [invalid]="!!mobileError" [attr.aria-describedby]="description(prefix + 'mobile', mobileError)"\r
                  data-testid="customer-mobile">\r
              </app-form-field>\r
            </div>\r
            <div class="actions">\r
              <button app-button type="submit" data-testid="customer-inquire" [attr.aria-disabled]="status === 'pending' || status === 'not-found' ? 'true' : null">\r
                {{status === 'unavailable' ? text('Retry inquiry', 'تلاش دوباره برای استعلام') : text('Check identity', 'استعلام هویت')}}\r
              </button>\r
            </div>\r
          </form>\r
          <details>\r
            <summary>{{text('Load demo inputs', 'بارگذاری داده آزمایشی')}}</summary>\r
            <div class="actions">\r
              <button app-button variant="secondary" type="button" (click)="loadFixture('verified')">{{text('Match', 'تطابق')}}</button>\r
              <button app-button variant="secondary" type="button" (click)="loadFixture('retry')">{{text('Temporary failure', 'خطای موقت')}}</button>\r
              <button app-button variant="secondary" type="button" (click)="loadFixture('notFound')">{{text('No match', 'بدون تطابق')}}</button>\r
            </div>\r
          </details>\r
        }\r
      </div>\r
    }\r
  } @else {\r
    <div class="panel">\r
      <h2>{{text('Source account', 'حساب مبدأ')}}</h2>\r
      <dl class="source" data-testid="source-account">\r
        <dt>{{text('Account alias', 'نام مستعار حساب')}}</dt>\r
        <dd>{{text('Demo operating account', 'حساب عملیاتی آزمایشی')}}</dd>\r
        <dt>{{text('Account number', 'شماره حساب')}}</dt>\r
        <dd><bdi dir="ltr">•••• 0001</bdi></dd>\r
      </dl>\r
      <p>{{text('Transfers in this simulation use this fixed source.', 'در انتقال‌های آزمایشی از این حساب ثابت استفاده می‌شود.')}}</p>\r
    </div>\r
    <div class="panel">\r
      <h2>{{text('Transfer destinations', 'مقصدهای انتقال')}}</h2>\r
      <p>{{text('Only the alias and the last four digits are kept in this demo.', 'در این نمونه فقط نام مستعار و چهار رقم آخر نگه داشته می‌شود.')}}</p>\r
      <a app-button variant="secondary" href="#/baft-admin/transfer" data-testid="people-transfer-link">{{text('Go to transfer', 'رفتن به انتقال وجه')}}</a>\r
      @if (store.destinations().length) {\r
        <ul class="rows" role="list" data-testid="destination-list">\r
          @for (row of store.destinations(); track row.id) {\r
            <li>\r
              <div><strong><bdi>{{row.label}}</bdi></strong><p><bdi dir="ltr" data-testid="destination-masked">{{row.masked}}</bdi></p></div>\r
              <button app-button variant="secondary" type="button" (click)="openDestination(row)"\r
                [attr.aria-label]="text('Edit destination: ', 'ویرایش مقصد: ') + row.label" [attr.data-testid]="'edit-destination-' + row.id">{{text('Edit', 'ویرایش')}}</button>\r
            </li>\r
          }\r
        </ul>\r
      } @else {\r
        <p>{{text('No destinations yet. Add one using the form.', 'هنوز مقصدی ثبت نشده است. از فرم برای افزودن مقصد استفاده کنید.')}}</p>\r
      }\r
    </div>\r
    <div class="panel">\r
      @let edit = editing();\r
      <h2>{{edit ? text('Edit destination', 'ویرایش مقصد') : text('Add destination', 'افزودن مقصد')}}</h2>\r
      <p role="status" class="save-status" data-testid="destination-status">{{destinationSaved() ? text('Destination saved.', 'مقصد ذخیره شد.') : ''}}</p>\r
      <form novalidate (ngSubmit)="saveDestination()" data-testid="destination-form">\r
        @let labelHelp = text('Use a fictional name without digits.', 'از یک نام ساختگی بدون رقم استفاده کنید.');\r
        @let labelError = errors().has('destinationLabel') ? text('Enter a fictional name using letters and spaces.', 'یک نام ساختگی با حروف و فاصله وارد کنید.') : '';\r
        @let numberHelp = edit ? text('Leave blank to keep the current number.', 'برای حفظ شماره فعلی، این فیلد را خالی بگذارید.') : '';\r
        @let numberError = errors().has('destinationNumber') ? text('Enter a valid number for the selected type.', 'شماره معتبر متناسب با نوع انتخاب‌شده وارد کنید.') : '';\r
        <app-form-field [controlId]="prefix + 'destination-label'" [label]="text('Destination alias', 'نام مستعار مقصد')" [hint]="labelHelp" [error]="labelError" required>\r
          <input app-input [id]="prefix + 'destination-label'" autocomplete="off" maxlength="60" required\r
            [value]="destinationLabel()" (input)="destinationLabel.set(inputValue($event)); clearError('destinationLabel'); destinationSaved.set(false)"\r
            [invalid]="!!labelError" [attr.aria-describedby]="description(prefix + 'destination-label', labelError, labelHelp)"\r
            data-testid="destination-label">\r
        </app-form-field>\r
        <div class="fields">\r
          <app-form-field [controlId]="prefix + 'destination-kind'" [label]="text('Number type', 'نوع شماره')">\r
            <select #typeInput app-select [id]="prefix + 'destination-kind'" [value]="destinationKind()" (change)="changeDestinationKind(typeInput.value)" data-testid="destination-kind">\r
              <option value="iban">{{text('IBAN', 'شماره شبا')}}</option>\r
              <option value="account">{{text('Account number', 'شماره حساب')}}</option>\r
              <option value="card">{{text('Card number', 'شماره کارت')}}</option>\r
            </select>\r
          </app-form-field>\r
          <app-form-field [controlId]="prefix + 'destination-number'" [label]="text('Destination number', 'شماره مقصد')" [hint]="numberHelp" [error]="numberError" [required]="!edit">\r
            <input app-input [id]="prefix + 'destination-number'" dir="ltr" autocomplete="off" [attr.inputmode]="destinationKind() === 'iban' ? 'text' : 'numeric'" [required]="!edit"\r
              [value]="destinationNumber()" (input)="destinationNumber.set(inputValue($event)); clearError('destinationNumber'); destinationSaved.set(false)"\r
              [invalid]="!!numberError" [attr.aria-describedby]="description(prefix + 'destination-number', numberError, numberHelp)" data-testid="destination-number">\r
          </app-form-field>\r
        </div>\r
        <div class="actions">\r
          <button app-button type="submit" data-testid="destination-save">{{text('Save destination', 'ذخیره مقصد')}}</button>\r
          @if (edit) { <button app-button variant="secondary" type="button" (click)="cancelDestinationEdit()">{{text('Cancel edit', 'لغو ویرایش')}}</button> }\r
        </div>\r
      </form>\r
    </div>\r
  }\r
</section>\r
`,styles:[`:host { display: block; min-inline-size: 0; }\r
.people {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));\r
  gap: var(--ui-space-4);\r
  align-items: start;\r
  color: var(--ui-text);\r
}\r
.panel {\r
  min-inline-size: 0;\r
  display: grid;\r
  gap: var(--ui-space-3);\r
  padding: var(--ui-space-4);\r
  border: 1px solid var(--ui-border);\r
  border-radius: var(--ui-radius-md);\r
  background: var(--ui-surface);\r
}\r
.panel > a { justify-self: start; }\r
h2, p { margin: 0; }\r
h2 { font-size: 1.125rem; overflow-wrap: anywhere; }\r
p { color: var(--ui-text-muted); }\r
form, .fields { display: grid; gap: var(--ui-space-3); }\r
.fields { grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); }\r
.actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
.rows { display: grid; list-style: none; padding: 0; margin: 0; }\r
.rows li {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  flex-wrap: wrap;\r
  gap: var(--ui-space-2) var(--ui-space-3);\r
  padding-block: var(--ui-space-3);\r
  border-block-start: 1px solid var(--ui-border);\r
}\r
.rows strong { overflow-wrap: anywhere; }\r
.rows button { max-inline-size: 100%; }\r
.verified, .save-status { color: var(--ui-success); }\r
.save-status:empty { margin-block-end: calc(-1 * var(--ui-space-3)); }\r
[aria-disabled='true'] { opacity: .7; cursor: not-allowed; }\r
summary { cursor: pointer; inline-size: fit-content; }\r
details .actions { margin-block-start: var(--ui-space-2); }\r
.source {\r
  display: grid;\r
  grid-template-columns: minmax(0, auto) minmax(0, 1fr);\r
  gap: var(--ui-space-2) var(--ui-space-3);\r
  margin: 0;\r
  overflow-wrap: anywhere;\r
}\r
.source dt { color: var(--ui-text-muted); }\r
.source dd { margin: 0; font-weight: 600; }\r
`]}]}],()=>[],{english:[{type:O,args:[{isSignal:!0,alias:"english",required:!1}]}],view:[{type:O,args:[{isSignal:!0,alias:"view",required:!1}]}]});(typeof ngDevMode>"u"||ngDevMode)&&eu(j,{className:"AdminPeopleComponent",filePath:"examples/baft-admin/people/people.component.ts",lineNumber:21});function gu(n,{required:e=!1,accountPolicy:u}={}){return t=>{if(t.disabled)return null;const a=t.value;return a==null||typeof a=="string"&&a.trim()===""?e?{required:!0}:null:typeof a=="string"&&ru(n,a,u)?null:{iranFormat:{kind:n}}}}const Pe=(n,e)=>e.title,Oe=(n,e)=>e.kind;function Se(n,e){if(n&1&&(r(0,"app-form-field",15),w(1,"input",16),o()),n&2){const u=e.$implicit,t=c(2),a=t.id+"-"+u.kind,l=t.text(u.format[0],u.format[1]),p=t.error(u.kind,l);C("label",t.text(u.label[0],u.label[1]))("controlId",a)("hint",p===l?"":l)("error",p)("required",!u.optional),i(),C("id",a)("formControlName",u.kind)("required",!u.optional),_("inputmode",u.mode)("aria-invalid",p?"true":null)("aria-describedby",p===l?a+"-error":p?a+"-error "+a+"-hint":a+"-hint")}}function Le(n,e){if(n&1&&(r(0,"fieldset",3)(1,"legend"),s(2),o(),r(3,"div",4),k(4,Se,2,11,"app-form-field",15,Oe),o()()),n&2){const u=e.$implicit,t=c();i(2),d(t.text(u.title[0],u.title[1])),i(2),D(u.fields)}}const wu=[{kind:"national",label:["National ID","کد ملی"],mode:"numeric",format:["Enter 10 digits that are not all identical. Format only.","۱۰ رقم وارد کنید؛ همهٔ رقم‌ها نباید یکسان باشند. فقط بررسی قالب."]},{kind:"mobile",label:["Mobile number","شماره همراه"],mode:"tel",format:["Enter 09 followed by 9 digits, or use +98 instead of the leading 0.","پس از ۰۹، ۹ رقم وارد کنید؛ یا به‌جای صفر اول از ‎+98 استفاده کنید."]},{kind:"landline",label:["Landline number","شماره تلفن ثابت"],mode:"tel",optional:!0,format:["Optional. Enter 0 and 10 digits including the area code, or use +98 instead of 0.","اختیاری. پس از صفر، ۱۰ رقم همراه با پیش‌شماره وارد کنید؛ یا به‌جای صفر اول از ‎+98 استفاده کنید."]},{kind:"postal",label:["Postal code","کد پستی"],mode:"numeric",format:["Enter 10 digits without spaces.","۱۰ رقم بدون فاصله وارد کنید."]}],{minLength:qe,maxLength:$e}=tt,ku=[{kind:"card",label:["Card number","شماره کارت"],mode:"numeric",format:["Enter 16 digits with a valid check digit.","۱۶ رقم با رقم کنترل معتبر وارد کنید."]},{kind:"iban",label:["IBAN (Sheba)","شماره شبا"],mode:"text",format:["Enter IR followed by 24 digits with valid check digits.","پس از IR، ۲۴ رقم با رقم‌های کنترل معتبر وارد کنید."]},{kind:"account",label:["Account number","شماره حساب"],mode:"numeric",format:[`Enter ${qe}–${$e} digits for this demo.`,"برای این نمونه ۶ تا ۲۰ رقم وارد کنید."]}];function $(n,e=!0){return new S("",{nonNullable:!0,validators:gu(n,{required:e})})}class H{english=P(!1,...ngDevMode?[{debugName:"english"}]:[]);id=Wu("baft-admin-validation-");groups=[{title:["Identity and contact","هویت و اطلاعات تماس"],fields:wu},{title:["Banking identifiers","شناسه‌های بانکی"],fields:ku}];amountPolicy={unit:"IRR",scale:0};form=new Lu({national:$("national"),mobile:$("mobile"),landline:$("landline",!1),postal:$("postal"),card:$("card"),iban:$("iban"),account:$("account"),readOnlyAccount:new S("000123456",{nonNullable:!0,validators:gu("account")}),disabledAccount:new S({value:"",disabled:!0},{nonNullable:!0,validators:gu("account",{required:!0})}),amount:new S(null,Q.required),date:new S(null,Q.required)});events=bt(this.form.events);attempted=v(!1,...ngDevMode?[{debugName:"attempted"}]:[]);checked=v(!1,...ngDevMode?[{debugName:"checked"}]:[]);injector=y(ou);host=y(M);constructor(){this.form.valueChanges.pipe(vt()).subscribe(()=>this.checked.set(!1))}text(e,u){return this.english()?e:u}error(e,u){this.events();const t=this.form.controls[e];return!t.invalid||!t.touched&&!this.attempted()?"":t.hasError("exactAmount")?u:t.hasError("required")?e==="date"?this.text("Choose a date in the Persian calendar.","تاریخی از تقویم شمسی انتخاب کنید."):this.text("This field is required.","تکمیل این فیلد الزامی است."):u}check(){if(this.attempted.set(!0),this.checked.set(this.form.valid),this.form.valid)return;const u=[...[...wu,...ku].map(({kind:t})=>t),"amount","date"].find(t=>this.form.controls[t].invalid);u&&this.focusAfterRender(u)}reset(){this.focus("national"),this.form.reset(),this.attempted.set(!1),this.checked.set(!1)}focusAfterRender(e){G({write:()=>this.focus(e)},{injector:this.injector})}focus(e){this.host.nativeElement.ownerDocument.getElementById(`${this.id}-${e}`)?.focus()}static ɵfac=function(u){return new(u||H)};static ɵcmp=X({type:H,selectors:[["admin-validation"]],inputs:{english:[1,"english"]},decls:31,vars:34,consts:[[1,"validation-desk"],[3,"id"],["novalidate","","autocomplete","off",3,"ngSubmit","formGroup"],[1,"validation-group"],[1,"validation-fields"],["required","",3,"label","controlId","hint","error"],["app-input","","formControlName","amount","dir","ltr","required","",3,"id","appExactAmount"],["calendar","jalali","formControlName","date","clearable","",3,"locale","firstControlId","label","error"],[3,"label","controlId","hint"],["app-input","","dir","ltr","formControlName","readOnlyAccount","readonly","",3,"id"],["app-input","","dir","ltr","formControlName","disabledAccount",3,"id"],[1,"validation-actions"],["app-button","","type","submit"],["app-button","","variant","secondary","type","button",3,"click"],["role","status",1,"validation-result"],[3,"label","controlId","hint","error","required"],["app-input","","dir","ltr","spellcheck","false",3,"id","formControlName","required"]],template:function(u,t){if(u&1&&(r(0,"section",0)(1,"header")(2,"h2",1),s(3),o(),r(4,"p"),s(5),o()(),r(6,"form",2),m("ngSubmit",function(){return t.check()}),k(7,Le,6,1,"fieldset",3,Pe),r(9,"fieldset",3)(10,"legend"),s(11),o(),r(12,"div",4)(13,"app-form-field",5),w(14,"input",6),o(),w(15,"baft-date-picker",7),o()(),r(16,"fieldset",3)(17,"legend"),s(18),o(),r(19,"div",4)(20,"app-form-field",8),w(21,"input",9),o(),r(22,"app-form-field",8),w(23,"input",10),o()()(),r(24,"div",11)(25,"button",12),s(26),o(),r(27,"button",13),m("click",function(){return t.reset()}),s(28),o()(),r(29,"p",14),s(30),o()()()),u&2){_("dir",t.english()?"ltr":"rtl")("lang",t.english()?"en":"fa")("aria-labelledby",t.id+"-title"),i(2),C("id",t.id+"-title"),i(),d(t.text("Iran validation desk","میز اعتبارسنجی ایران")),i(2),d(t.text("Use synthetic data only. This demo checks formats locally; it does not verify identities or bank details.","فقط دادهٔ آزمایشی وارد کنید. این نمونه قالب داده‌ها را در همین صفحه بررسی می‌کند و هویت یا اطلاعات بانکی را تأیید نمی‌کند.")),i(),C("formGroup",t.form),i(),D(t.groups),i(4),d(t.text("Amount and date","مبلغ و تاریخ"));const a=t.id+"-amount",l=t.text("Enter a nonnegative amount in whole rials.","مبلغ را به ریال، بدون اعشار و علامت منفی وارد کنید."),p=t.error("amount",l);i(2),C("label",t.text("Amount (IRR)","مبلغ (ریال)"))("controlId",a)("hint",p===l?"":l)("error",p),i(),C("id",a)("appExactAmount",t.amountPolicy),_("aria-invalid",p?"true":null)("aria-describedby",p===l?a+"-error":p?a+"-error "+a+"-hint":a+"-hint"),i(),C("locale",t.english()?"en":"fa")("firstControlId",t.id+"-date")("label",t.text("Date (required)","تاریخ (الزامی)"))("error",t.error("date",t.text("Choose a valid date.","تاریخ معتبری انتخاب کنید."))),i(3),d(t.text("Read-only and disabled examples","نمونه‌های فقط خواندنی و غیرفعال")),i(2),C("label",t.text("Read-only account","حساب فقط خواندنی"))("controlId",t.id+"-readonly")("hint",t.text("This sample stays in the form and can be copied.","این نمونه در فرم می‌ماند و قابل کپی است.")),i(),C("id",t.id+"-readonly"),_("aria-describedby",t.id+"-readonly-hint"),i(),C("label",t.text("Disabled account","حساب غیرفعال"))("controlId",t.id+"-disabled")("hint",t.text("Disabled fields are excluded from validation.","فیلدهای غیرفعال اعتبارسنجی نمی‌شوند.")),i(),C("id",t.id+"-disabled"),_("aria-describedby",t.id+"-disabled-hint"),i(3),d(t.text("Check fields","بررسی فیلدها")),i(2),d(t.text("Clear form","پاک کردن فرم")),i(2),d(t.checked()?t.text("All fields passed the local checks. Nothing was sent or saved.","همهٔ فیلدها بررسی شدند و خطایی نداشتند. چیزی ارسال یا ذخیره نشد."):"")}},dependencies:[cu,_u,zu,Uu,bu,Vu,ju,Hu,Qu,lu,N,pu,L],styles:[`[_nghost-%COMP%] { display: block; min-inline-size: 0; }\r
.validation-desk[_ngcontent-%COMP%], form[_ngcontent-%COMP%] { display: grid; gap: var(--ui-space-6); }\r
.validation-desk[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .validation-desk[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; }\r
.validation-desk[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin-block-start: var(--ui-space-2); max-inline-size: 66ch; color: var(--ui-text-muted); }\r
.validation-group[_ngcontent-%COMP%] { margin: 0; min-inline-size: 0; border: 0; padding: 0; }\r
.validation-group[_ngcontent-%COMP%]    + .validation-group[_ngcontent-%COMP%] { border-block-start: 1px solid var(--ui-border); }\r
.validation-group[_ngcontent-%COMP%]   legend[_ngcontent-%COMP%] { float: inline-start; inline-size: 100%; padding: 0; margin-block-end: var(--ui-space-3); font-weight: 600; }\r
.validation-group[_ngcontent-%COMP%]    + .validation-group[_ngcontent-%COMP%]   legend[_ngcontent-%COMP%] { margin-block-start: var(--ui-space-4); }\r
.validation-fields[_ngcontent-%COMP%] { clear: both; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: var(--ui-space-4); }\r
.validation-fields[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { inline-size: 100%; min-inline-size: 0; }\r
.validation-actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
.validation-result[_ngcontent-%COMP%]:empty { margin-block-start: calc(-1 * var(--ui-space-6)); }`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&K(H,[{type:tu,args:[{selector:"admin-validation",standalone:!0,imports:[cu,Qu,lu,N,pu,L],changeDetection:uu.OnPush,template:`<section class="validation-desk" [attr.dir]="english() ? 'ltr' : 'rtl'" [attr.lang]="english() ? 'en' : 'fa'"\r
  [attr.aria-labelledby]="id + '-title'">\r
  <header>\r
    <h2 [id]="id + '-title'">{{ text('Iran validation desk', 'میز اعتبارسنجی ایران') }}</h2>\r
    <p>{{ text('Use synthetic data only. This demo checks formats locally; it does not verify identities or bank details.',\r
      'فقط دادهٔ آزمایشی وارد کنید. این نمونه قالب داده‌ها را در همین صفحه بررسی می‌کند و هویت یا اطلاعات بانکی را تأیید نمی‌کند.') }}</p>\r
  </header>\r
  <form [formGroup]="form" (ngSubmit)="check()" novalidate autocomplete="off">\r
    @for (group of groups; track group.title) {\r
      <fieldset class="validation-group">\r
        <legend>{{ text(group.title[0], group.title[1]) }}</legend>\r
        <div class="validation-fields">\r
          @for (field of group.fields; track field.kind) {\r
            @let fieldId = id + '-' + field.kind;\r
            @let format = text(field.format[0], field.format[1]);\r
            @let issue = error(field.kind, format);\r
            <app-form-field [label]="text(field.label[0], field.label[1])" [controlId]="fieldId" [hint]="issue === format ? '' : format"\r
              [error]="issue" [required]="!field.optional">\r
              <input app-input [id]="fieldId" [formControlName]="field.kind" [attr.inputmode]="field.mode"\r
                dir="ltr" spellcheck="false" [required]="!field.optional" [attr.aria-invalid]="issue ? 'true' : null"\r
                [attr.aria-describedby]="issue === format ? fieldId + '-error' : issue ? fieldId + '-error ' + fieldId + '-hint' : fieldId + '-hint'" />\r
            </app-form-field>\r
          }\r
        </div>\r
      </fieldset>\r
    }\r
    <fieldset class="validation-group">\r
      <legend>{{ text('Amount and date', 'مبلغ و تاریخ') }}</legend>\r
      <div class="validation-fields">\r
        @let amountId = id + '-amount';\r
        @let amountFormat = text('Enter a nonnegative amount in whole rials.', 'مبلغ را به ریال، بدون اعشار و علامت منفی وارد کنید.');\r
        @let amountIssue = error('amount', amountFormat);\r
        <app-form-field [label]="text('Amount (IRR)', 'مبلغ (ریال)')" [controlId]="amountId" [hint]="amountIssue === amountFormat ? '' : amountFormat"\r
          [error]="amountIssue" required>\r
          <input app-input [id]="amountId" formControlName="amount" [appExactAmount]="amountPolicy" dir="ltr" required\r
            [attr.aria-invalid]="amountIssue ? 'true' : null"\r
            [attr.aria-describedby]="amountIssue === amountFormat ? amountId + '-error' : amountIssue ? amountId + '-error ' + amountId + '-hint' : amountId + '-hint'" />\r
        </app-form-field>\r
        <baft-date-picker calendar="jalali" [locale]="english() ? 'en' : 'fa'" formControlName="date" clearable\r
          [firstControlId]="id + '-date'" [label]="text('Date (required)', 'تاریخ (الزامی)')"\r
          [error]="error('date', text('Choose a valid date.', 'تاریخ معتبری انتخاب کنید.'))" />\r
      </div>\r
    </fieldset>\r
    <fieldset class="validation-group">\r
      <legend>{{ text('Read-only and disabled examples', 'نمونه‌های فقط خواندنی و غیرفعال') }}</legend>\r
      <div class="validation-fields">\r
        <app-form-field [label]="text('Read-only account', 'حساب فقط خواندنی')" [controlId]="id + '-readonly'"\r
          [hint]="text('This sample stays in the form and can be copied.', 'این نمونه در فرم می‌ماند و قابل کپی است.')">\r
          <input app-input [id]="id + '-readonly'" dir="ltr" formControlName="readOnlyAccount" readonly\r
            [attr.aria-describedby]="id + '-readonly-hint'" />\r
        </app-form-field>\r
        <app-form-field [label]="text('Disabled account', 'حساب غیرفعال')" [controlId]="id + '-disabled'"\r
          [hint]="text('Disabled fields are excluded from validation.', 'فیلدهای غیرفعال اعتبارسنجی نمی‌شوند.')">\r
          <input app-input [id]="id + '-disabled'" dir="ltr" formControlName="disabledAccount"\r
            [attr.aria-describedby]="id + '-disabled-hint'" />\r
        </app-form-field>\r
      </div>\r
    </fieldset>\r
    <div class="validation-actions">\r
      <button app-button type="submit">{{ text('Check fields', 'بررسی فیلدها') }}</button>\r
      <button app-button variant="secondary" type="button" (click)="reset()">{{ text('Clear form', 'پاک کردن فرم') }}</button>\r
    </div>\r
    <p class="validation-result" role="status">{{ checked() ? text('All fields passed the local checks. Nothing was sent or saved.',\r
      'همهٔ فیلدها بررسی شدند و خطایی نداشتند. چیزی ارسال یا ذخیره نشد.') : '' }}</p>\r
  </form>\r
</section>\r
`,styles:[`:host { display: block; min-inline-size: 0; }\r
.validation-desk, form { display: grid; gap: var(--ui-space-6); }\r
.validation-desk h2, .validation-desk p { margin: 0; }\r
.validation-desk header p { margin-block-start: var(--ui-space-2); max-inline-size: 66ch; color: var(--ui-text-muted); }\r
.validation-group { margin: 0; min-inline-size: 0; border: 0; padding: 0; }\r
.validation-group + .validation-group { border-block-start: 1px solid var(--ui-border); }\r
.validation-group legend { float: inline-start; inline-size: 100%; padding: 0; margin-block-end: var(--ui-space-3); font-weight: 600; }\r
.validation-group + .validation-group legend { margin-block-start: var(--ui-space-4); }\r
.validation-fields { clear: both; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: var(--ui-space-4); }\r
.validation-fields input { inline-size: 100%; min-inline-size: 0; }\r
.validation-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }\r
.validation-result:empty { margin-block-start: calc(-1 * var(--ui-space-6)); }\r
`]}]}],()=>[],{english:[{type:O,args:[{isSignal:!0,alias:"english",required:!1}]}]});(typeof ngDevMode>"u"||ngDevMode)&&eu(H,{className:"AdminValidationComponent",filePath:"examples/baft-admin/validation/validation.component.ts",lineNumber:52});const Be=n=>[n],ze=(n,e)=>e[0],Du=(n,e)=>e.id;function Ue(n,e){if(n&1&&s(0),n&2){const u=c();b(" ",u.t("Sample data restored.","داده‌های نمونه بازنشانی شدند.")," ")}}function Ve(n,e){if(n&1&&(r(0,"li")(1,"bdi"),s(2),o(),s(3),o()),n&2){const u=e.$implicit,t=c(3);i(2),d(u[0]),i(),b(" · ",t.money(u[1].sum))}}function je(n,e){if(n&1){const u=F();r(0,"li")(1,"a",18),m("click",function(){const a=f(u).$implicit,l=c(3);return g(l.track(a.id))}),r(2,"bdi"),s(3),o()(),r(4,"span"),s(5),o()()}if(n&2){const u=e.$implicit,t=c(3);i(),C("href",t.href("transactions"),Z),i(2),d(u.id),i(2),du("",t.money(u.minorUnits)," ",t.t("IRR","ریال"))}}function He(n,e){if(n&1&&(r(0,"li")(1,"bdi"),s(2),o(),r(3,"span"),s(4),o()()),n&2){const u=e.$implicit,t=c(3);i(2),d(u.id),i(2),du("",t.money(u.discrepancy)," ",t.t("IRR difference","ریال اختلاف"))}}function Ge(n,e){if(n&1&&(r(0,"li"),s(1),o()),n&2){const u=c(3);i(),d(u.t("No differences awaiting review.","مغایرتی در انتظار رسیدگی نیست."))}}function Ke(n,e){if(n&1&&(r(0,"h2"),s(1),o(),r(2,"div",7),w(3,"app-stat-card",8)(4,"app-stat-card",9)(5,"app-stat-card",9),o(),r(6,"nav",10)(7,"a",11),s(8),o(),r(9,"a",12),s(10),o()(),r(11,"div",13)(12,"section"),w(13,"baft-chart",14),o(),r(14,"section"),w(15,"baft-chart",15),r(16,"details")(17,"summary"),s(18),o(),r(19,"ul"),k(20,Ve,4,2,"li",null,ze),o()()()(),r(22,"div",13)(23,"section")(24,"h2"),s(25),o(),r(26,"ul",16),k(27,je,6,4,"li",null,Du),o()(),r(29,"section")(30,"h2"),s(31),o(),r(32,"ul",16),k(33,He,5,3,"li",null,Du,!1,Ge,2,1,"li"),o(),r(36,"a",17),s(37),o()()()),n&2){const u=c(2);i(),d(u.t("Operations overview","مرور عملیات")),i(2),C("title",u.t("Recorded amount","مبلغ ثبت‌شده"))("value",u.money(u.total()))("unit",u.t("IRR","ریال")),i(),C("title",u.t("Transactions","تراکنش‌ها"))("value",u.store.transactions().length),i(),C("title",u.t("Awaiting reconciliation","در انتظار رسیدگی"))("value",u.pending().length),i(),_("aria-label",u.t("Start a workflow","شروع گردش‌کار")),i(),C("href",u.href("customers"),Z),i(),d(u.t("Register a sample customer","ثبت مشتری نمونه")),i(),C("href",u.href("transfer"),Z),i(),d(u.t("New transfer","ثبت حواله")),i(3),C("label",u.t("Daily transaction count","تعداد تراکنش روزانه"))("categories",u.labels())("series",u.counts())("locale",u.english()?"en":"fa")("dir",u.english()?"ltr":"rtl"),i(2),C("label",u.t("Daily transfer value","مبلغ حواله‌های روزانه"))("description",u.t("Relative to the largest day shown. Exact IRR totals below.","نسبت به روز با بیشترین مبلغ؛ مبالغ دقیق ریالی در زیر."))("categories",u.labels())("series",u.amounts())("locale",u.english()?"en":"fa")("dir",u.english()?"ltr":"rtl"),i(3),d(u.t("Exact daily amounts (IRR)","مبالغ دقیق روزانه (ریال)")),i(2),D(u.days()),i(5),d(u.t("Recent transactions","تراکنش‌های اخیر")),i(2),D(u.store.transactions().slice(0,u.recentLimit())),i(4),d(u.t("Reconciliation queue","صف مغایرت‌گیری")),i(2),D(u.pending().slice(0,u.recentLimit())),i(3),C("href",u.href("settlement"),Z),i(),d(u.t("Review queue","رسیدگی به صف"))}}function We(n,e){if(n&1&&(r(0,"li"),s(1),r(2,"time"),s(3),o()()),n&2){const u=e.$implicit,t=c(3);i(),b("",t.eventLabel(u.kind)," "),i(),_("datetime",u.at),i(),b("",u.at.slice(11,19)," UTC")}}function Ze(n,e){if(n&1&&(r(0,"li"),s(1),o()),n&2){const u=c(3);i(),d(u.t("No actions yet. Register a customer or simulate a transfer to start.","هنوز رویدادی نیست. یک مشتری ثبت کنید یا یک حوالهٔ نمایشی بسازید."))}}function Qe(n,e){if(n&1){const u=F();r(0,"label"),s(1),r(2,"select",19,0),m("change",function(){f(u);const a=su(3),l=c(2);return g(l.recentLimit.set(+a.value))}),r(4,"option",20),s(5,"3"),o(),r(6,"option",21),s(7,"5"),o()()(),r(8,"h2"),s(9),o(),r(10,"ul",16),k(11,We,4,3,"li",null,Su,!1,Ze,2,1,"li"),o()}if(n&2){const u=c(2);i(),b("",u.t("Recent rows on overview","تعداد ردیف‌های اخیر در مرور عملیات")," "),i(),C("value",u.recentLimit()),i(7),d(u.t("Activity this session","رویدادهای این نشست")),i(2),D(u.store.activity())}}function Ye(n,e){if(n&1&&w(0,"admin-validation",5),n&2){const u=c(2);C("english",u.english())}}function Je(n,e){if(n&1&&w(0,"admin-people",6),n&2){c();const u=E(0),t=c();C("view",u)("english",t.english())}}function Xe(n,e){if(n&1&&w(0,"admin-ledger",6),n&2){c();const u=E(0),t=c();C("view",u)("english",t.english())}}function u0(n,e){if(n&1&&(nu(0),h(1,Ke,38,30)(2,Qe,14,4)(3,Ye,1,1,"admin-validation",5)(4,Je,1,2,"admin-people",6)(5,Xe,1,2,"admin-ledger",6)),n&2){const u=iu(c().view());i(),A(u==="overview"?1:u==="settings"?2:u==="validation"?3:u==="customers"||u==="accounts"?4:5)}}const t0={customer:["Sample customer registered","مشتری نمونه ثبت شد"],verification:["Demo match accepted","تطابق نمایشی ثبت شد"],destination:["Sample destination saved","مقصد نمونه ذخیره شد"],transfer:["Simulated transfer recorded","حوالهٔ نمایشی ثبت شد"],resolution:["Difference resolved","مغایرت رسیدگی شد"],reset:["Sample data restored","داده‌های نمونه بازنشانی شدند"]};class J{view=P("overview",...ngDevMode?[{debugName:"view"}]:[]);english=P(!0,...ngDevMode?[{debugName:"english"}]:[]);store=y(T);href=Xu;recentLimit=v(3,...ngDevMode?[{debugName:"recentLimit"}]:[]);notice=v(!1,...ngDevMode?[{debugName:"notice"}]:[]);pending=x(()=>this.store.transactions().filter(e=>e.status==="review"),...ngDevMode?[{debugName:"pending"}]:[]);total=x(()=>this.store.transactions().reduce((e,u)=>e+BigInt(u.minorUnits),0n),...ngDevMode?[{debugName:"total"}]:[]);days=x(()=>{const e=new Map;for(const u of this.store.transactions()){const t=e.get(u.date)??{count:0,sum:0n};t.count++,t.sum+=BigInt(u.minorUnits),e.set(u.date,t)}return[...e].sort(([u],[t])=>u.localeCompare(t)).slice(-7)},...ngDevMode?[{debugName:"days"}]:[]);labels=x(()=>this.days().map(([e])=>e),...ngDevMode?[{debugName:"labels"}]:[]);counts=x(()=>[{label:this.t("Transfers","حواله‌ها"),values:this.days().map(([,e])=>e.count)}],...ngDevMode?[{debugName:"counts"}]:[]);amounts=x(()=>{const e=this.days().reduce((u,[,t])=>t.sum>u?t.sum:u,1n);return[{label:this.t("% of busiest day by value","درصد نسبت به بیشترین مبلغ روزانه"),values:this.days().map(([,u])=>Number(u.sum*100n/e))}]},...ngDevMode?[{debugName:"amounts"}]:[]);money(e){return BigInt(e).toLocaleString(this.english()?"en":"fa")}eventLabel(e){return t0[e][this.english()?0:1]}t(e,u){return this.english()?e:u}track(e){this.store.tracking.set(e)}reset(){this.store.reset(),this.recentLimit.set(3),this.notice.set(!0)}static ɵfac=function(u){return new(u||J)};static ɵcmp=X({type:J,selectors:[["baft-admin-workspace"]],inputs:{view:[1,"view"],english:[1,"english"]},features:[pt([T])],decls:14,vars:6,consts:[["limit",""],[1,"admin-banner"],["lang","en"],["app-button","","type","button","variant","secondary",3,"click"],["role","status",1,"admin-status"],[3,"english"],[3,"view","english"],[1,"admin-stats"],[3,"title","value","unit"],[3,"title","value"],[1,"admin-actions"],["data-variant","primary",1,"bf-button",3,"href"],["data-variant","secondary",1,"bf-button",3,"href"],[1,"admin-panels"],[3,"label","categories","series","locale","dir"],[3,"label","description","categories","series","locale","dir"],[1,"admin-list"],[3,"href"],[3,"click","href"],[3,"change","value"],["value","3"],["value","5"]],template:function(u,t){u&1&&(r(0,"div",1)(1,"div")(2,"strong",2),s(3,"BaftAdmin"),o(),r(4,"span"),s(5),o(),r(6,"p"),s(7),o()(),r(8,"button",3),m("click",function(){return t.reset()}),s(9),o()(),r(10,"p",4),h(11,Ue,1,1),o(),k(12,u0,6,2,null,null,Su)),u&2&&(i(5),d(t.t("Simulation only","محیط آزمایشی")),i(2),d(t.t("Use fictional values only. Nothing here moves money or verifies a real person.","فقط دادهٔ ساختگی وارد کنید. اینجا پولی جابه‌جا نمی‌شود و هویت واقعی بررسی نمی‌شود.")),i(2),d(t.t("Reset demo","بازنشانی دمو")),i(2),A(t.notice()?11:-1),i(),D(Pu(4,Be,t.store.epoch())))},dependencies:[Yu,N,Ju,V,j,H],styles:[`[_nghost-%COMP%] {display:block;min-inline-size:0;color:var(--ui-text)}\r
.admin-banner[_ngcontent-%COMP%], .admin-actions[_ngcontent-%COMP%], .admin-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--ui-space-2)}\r
.admin-banner[_ngcontent-%COMP%] {padding:var(--ui-space-3);border:1px solid var(--ui-border);background:var(--ui-surface-muted);border-radius:var(--ui-radius-md)}\r
.admin-banner[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-inline-start:var(--ui-space-2);color:var(--ui-warning);font-weight:600}.admin-banner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-block:var(--ui-space-1) 0;color:var(--ui-text-muted)}\r
.admin-status[_ngcontent-%COMP%]:empty{margin:0}.admin-actions[_ngcontent-%COMP%]{justify-content:flex-start;margin-block:var(--ui-space-4)}\r
.admin-stats[_ngcontent-%COMP%], .admin-panels[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:var(--ui-space-3);margin-block:var(--ui-space-3)}\r
.admin-panels[_ngcontent-%COMP%]{grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr))}.admin-panels[_ngcontent-%COMP%]   section[_ngcontent-%COMP%]{min-inline-size:0;border:1px solid var(--ui-border);border-radius:var(--ui-radius-md);padding:var(--ui-space-3);background:var(--ui-surface)}\r
.admin-panels[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin-block-start:0;font-size:1.15rem}.admin-list[_ngcontent-%COMP%]{list-style:none;padding:0}.admin-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{padding-block:var(--ui-space-2);border-block-end:1px solid var(--ui-border);font-variant-numeric:tabular-nums}.admin-stats[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{min-inline-size:0;overflow-wrap:anywhere}select[_ngcontent-%COMP%]{font:inherit;color:var(--ui-text);background:var(--ui-surface);padding:var(--ui-space-1)}`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&K(J,[{type:tu,args:[{selector:"baft-admin-workspace",providers:[T],changeDetection:uu.OnPush,imports:[Yu,N,Ju,V,j,H],template:`<div class="admin-banner">\r
  <div><strong lang="en">BaftAdmin</strong> <span>{{ t('Simulation only','محیط آزمایشی') }}</span><p>{{ t('Use fictional values only. Nothing here moves money or verifies a real person.', 'فقط دادهٔ ساختگی وارد کنید. اینجا پولی جابه‌جا نمی‌شود و هویت واقعی بررسی نمی‌شود.') }}</p></div>\r
  <button app-button type="button" variant="secondary" (click)="reset()">{{t('Reset demo','بازنشانی دمو')}}</button>\r
</div>\r
<p role="status" class="admin-status">@if(notice()){ {{t('Sample data restored.','داده‌های نمونه بازنشانی شدند.')}} }</p>\r
@for(epoch of [store.epoch()];track epoch){\r
  @let page = view();\r
  @if(page==='overview'){\r
    <h2>{{t('Operations overview','مرور عملیات')}}</h2>\r
    <div class="admin-stats">\r
      <app-stat-card [title]="t('Recorded amount','مبلغ ثبت‌شده')" [value]="money(total())" [unit]="t('IRR','ریال')" />\r
      <app-stat-card [title]="t('Transactions','تراکنش‌ها')" [value]="store.transactions().length" />\r
      <app-stat-card [title]="t('Awaiting reconciliation','در انتظار رسیدگی')" [value]="pending().length" />\r
    </div>\r
    <nav class="admin-actions" [attr.aria-label]="t('Start a workflow','شروع گردش‌کار')">\r
      <a class="bf-button" data-variant="primary" [href]="href('customers')">{{t('Register a sample customer','ثبت مشتری نمونه')}}</a>\r
      <a class="bf-button" data-variant="secondary" [href]="href('transfer')">{{t('New transfer','ثبت حواله')}}</a>\r
    </nav>\r
    <div class="admin-panels">\r
      <section><baft-chart [label]="t('Daily transaction count','تعداد تراکنش روزانه')" [categories]="labels()" [series]="counts()" [locale]="english()?'en':'fa'" [dir]="english()?'ltr':'rtl'"/></section>\r
      <section><baft-chart [label]="t('Daily transfer value','مبلغ حواله‌های روزانه')" [description]="t('Relative to the largest day shown. Exact IRR totals below.', 'نسبت به روز با بیشترین مبلغ؛ مبالغ دقیق ریالی در زیر.')" [categories]="labels()" [series]="amounts()" [locale]="english()?'en':'fa'" [dir]="english()?'ltr':'rtl'"/>\r
        <details><summary>{{t('Exact daily amounts (IRR)','مبالغ دقیق روزانه (ریال)')}}</summary><ul>@for(day of days();track day[0]){<li><bdi>{{day[0]}}</bdi> · {{money(day[1].sum)}}</li>}</ul></details>\r
      </section>\r
    </div>\r
    <div class="admin-panels"><section><h2>{{t('Recent transactions','تراکنش‌های اخیر')}}</h2><ul class="admin-list">@for(row of store.transactions().slice(0,recentLimit());track row.id){<li><a [href]="href('transactions')" (click)="track(row.id)"><bdi>{{row.id}}</bdi></a><span>{{money(row.minorUnits)}} {{t('IRR','ریال')}}</span></li>}</ul></section>\r
      <section><h2>{{t('Reconciliation queue','صف مغایرت‌گیری')}}</h2><ul class="admin-list">@for(row of pending().slice(0,recentLimit());track row.id){<li><bdi>{{row.id}}</bdi><span>{{money(row.discrepancy)}} {{t('IRR difference','ریال اختلاف')}}</span></li>}@empty{<li>{{t('No differences awaiting review.','مغایرتی در انتظار رسیدگی نیست.')}}</li>}</ul><a [href]="href('settlement')">{{t('Review queue','رسیدگی به صف')}}</a></section></div>\r
  } @else if(page==='settings'){\r
    <label>{{t('Recent rows on overview','تعداد ردیف‌های اخیر در مرور عملیات')}} <select #limit [value]="recentLimit()" (change)="recentLimit.set(+limit.value)"><option value="3">3</option><option value="5">5</option></select></label>\r
    <h2>{{t('Activity this session','رویدادهای این نشست')}}</h2><ul class="admin-list">@for(event of store.activity();track event){<li>{{eventLabel(event.kind)}} <time [attr.datetime]="event.at">{{event.at.slice(11,19)}} UTC</time></li>}@empty{<li>{{t('No actions yet. Register a customer or simulate a transfer to start.', 'هنوز رویدادی نیست. یک مشتری ثبت کنید یا یک حوالهٔ نمایشی بسازید.')}}</li>}</ul>\r
  } @else if(page==='validation'){<admin-validation [english]="english()"/>}\r
  @else if(page==='customers' || page==='accounts'){<admin-people [view]="page" [english]="english()"/>}\r
  @else {<admin-ledger [view]="page" [english]="english()"/>}\r
}\r
`,styles:[`:host {display:block;min-inline-size:0;color:var(--ui-text)}\r
.admin-banner,.admin-actions,.admin-list li{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--ui-space-2)}\r
.admin-banner {padding:var(--ui-space-3);border:1px solid var(--ui-border);background:var(--ui-surface-muted);border-radius:var(--ui-radius-md)}\r
.admin-banner span{margin-inline-start:var(--ui-space-2);color:var(--ui-warning);font-weight:600}.admin-banner p{margin-block:var(--ui-space-1) 0;color:var(--ui-text-muted)}\r
.admin-status:empty{margin:0}.admin-actions{justify-content:flex-start;margin-block:var(--ui-space-4)}\r
.admin-stats,.admin-panels{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:var(--ui-space-3);margin-block:var(--ui-space-3)}\r
.admin-panels{grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr))}.admin-panels section{min-inline-size:0;border:1px solid var(--ui-border);border-radius:var(--ui-radius-md);padding:var(--ui-space-3);background:var(--ui-surface)}\r
.admin-panels h2{margin-block-start:0;font-size:1.15rem}.admin-list{list-style:none;padding:0}.admin-list li{padding-block:var(--ui-space-2);border-block-end:1px solid var(--ui-border);font-variant-numeric:tabular-nums}.admin-stats>*{min-inline-size:0;overflow-wrap:anywhere}select{font:inherit;color:var(--ui-text);background:var(--ui-surface);padding:var(--ui-space-1)}\r
`]}]}],null,{view:[{type:O,args:[{isSignal:!0,alias:"view",required:!1}]}],english:[{type:O,args:[{isSignal:!0,alias:"english",required:!1}]}]});(typeof ngDevMode>"u"||ngDevMode)&&eu(J,{className:"AdminWorkspaceComponent",filePath:"examples/baft-admin/workspace.component.ts",lineNumber:17});export{J as AdminWorkspaceComponent};
