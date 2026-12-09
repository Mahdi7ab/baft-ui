import{s as b,ɵ as Qu,a as Q,I as Yu,i as S,b as w,D as Ju,c as pu,d as y,l as X,v as U,e as H,f as eu,N as ku,g as Du,h as a,j as v,k as o,m as _,n as i,o as h,p as Xu,q as ut,C as nu,r as iu,t as au,E as P,V,u as q,w as Y,x as J,y as c,z as F,A as s,B as p,F as f,G as g,H as Cu,J as tt,K as et,L as nt,M as A,O as C,P as d,Q as it,R as E,S as G,T as k,U as x,W as D,X as ru,Y as at,Z as Eu,_ as ou,$ as rt,a0 as ot,a1 as Iu,a2 as Mu,a3 as st}from"./_dom_renderer-chunk-CbJWs_D5.js";import{c as dt,b as T,d as lt,F as Tu,a as N,V as K,U as Nu,E as su,R as du,ɵ as fu,N as Pu,e as Ru,D as Ou,S as ct,f as Lu,g as gu,h as Su,i as qu,j as $u,k as R,l as Bu,m as zu,n as j,o as lu,p as Uu,q as Vu,r as Ct,s as cu,B as ju,t as Hu,u as Gu}from"./exact-amount.directive-By-NOZIr.js";import{t as mt,a as pt}from"./rxjs-interop-DlWQFYiv.js";function ft(n){return typeof n=="boolean"||typeof n=="number"&&Number.isFinite(n)?n:String(n??"")}function _u(n){const e=ft(n);return`"${(typeof e=="string"&&/^(?:[\t\r\n]|[\s\u0000-\u001f]*[=+@\-＝＋＠－])/.test(e)?`'${e}`:String(e)).replace(/"/g,'""')}"`}function gt(n,e){const u=[e.map(t=>_u(t.header??t.field)).join(",")];for(const t of n)u.push(e.map(r=>_u(dt(t,r))).join(","));return"\uFEFF"+u.join(`\r
`)}const bu=[{id:"C-001",label:"Amber / کهربا",verified:!0},{id:"C-002",label:"Indigo / نیلی",verified:!1}],vu=[{id:"D-001",label:"Studio / استودیو",masked:"•••• 0042"}],hu=()=>["4200000","350000","900000","1280000","190000","350000","625000","230000"].map((n,e)=>({id:`DEMO-${1008-e}`,customerId:"C-001",destinationId:"D-001",minorUnits:n,date:`2026-12-0${8-e}`,status:e===1||e===3?"review":"settled",discrepancy:e===1||e===3?"1000":"0"}));class M{customerData=b(bu,...ngDevMode?[{debugName:"customerData"}]:[]);destinationData=b(vu,...ngDevMode?[{debugName:"destinationData"}]:[]);transactionData=b(hu(),...ngDevMode?[{debugName:"transactionData"}]:[]);activityData=b([],...ngDevMode?[{debugName:"activityData"}]:[]);customers=this.customerData.asReadonly();destinations=this.destinationData.asReadonly();transactions=this.transactionData.asReadonly();activity=this.activityData.asReadonly();tracking=b("",...ngDevMode?[{debugName:"tracking"}]:[]);epoch=b(0,...ngDevMode?[{debugName:"epoch"}]:[]);event(e){this.activityData.update(u=>[{kind:e,at:new Date().toISOString()},...u].slice(0,100))}addCustomer(e){const u=`C-${this.customers().length+1}`;if(!e.trim())throw Error("Missing sample alias");return this.customerData.update(t=>[...t,{id:u,label:e.trim().slice(0,64),verified:!1}]),this.event("customer"),u}verifyCustomer(e){this.customers().some(u=>u.id===e&&!u.verified)&&(this.customerData.update(u=>u.map(t=>t.id===e?{...t,verified:!0}:t)),this.event("verification"))}saveDestination(e,u,t){const r=u.match(/[0-9]{1,4}$/)?.[0];if(!e.trim()||!r||t&&!this.destinations().some(m=>m.id===t))throw Error("Invalid sample destination");const l={id:t??`D-${this.destinations().length+1}`,label:e.trim().slice(0,64),masked:`•••• ${r}`};this.destinationData.update(m=>t?m.map(I=>I.id===t?l:I):[...m,l]),this.event("destination")}submitTransfer(e,u,t){if(!this.customers().some(l=>l.id===e&&l.verified)||!this.destinations().some(l=>l.id===u)||!/^[1-9][0-9]{0,59}$/.test(t))throw Error("Invalid simulated transfer");const r=`DEMO-${1001+this.transactions().length}`;return this.transactionData.update(l=>[{id:r,customerId:e,destinationId:u,minorUnits:t,date:new Date().toISOString().slice(0,10),status:"settled",discrepancy:"0"},...l]),this.tracking.set(r),this.event("transfer"),r}resolve(e){this.transactions().some(u=>u.id===e&&u.status==="review")&&(this.transactionData.update(u=>u.map(t=>t.id===e?{...t,status:"settled",discrepancy:"0"}:t)),this.event("resolution"))}reset(){this.customerData.set(bu),this.destinationData.set(vu),this.transactionData.set(hu()),this.tracking.set(""),this.activityData.set([]),this.event("reset"),this.epoch.update(e=>e+1)}static ɵfac=function(u){return new(u||M)};static ɵprov=Qu({token:M,factory:M.ɵfac})}(typeof ngDevMode>"u"||ngDevMode)&&Q(M,[{type:Yu}],null,null);T.dashboard,T.table,T.fields,T.list,T.next,T.checkmark,T.chart,T.filter,T.settings;const Ku=(n="overview")=>n==="overview"?"#/baft-admin":`#/baft-admin/${n}`,Au={status:"",from:"",to:"",tracking:""};function _t(n,e){const u=e.tracking.trim().toUpperCase();return n.filter(t=>(!e.status||t.status===e.status)&&(!e.from||t.date>=e.from)&&(!e.to||t.date<=e.to)&&(!u||t.id.toUpperCase().includes(u)))}function bt({minorUnits:n,discrepancy:e}){if(!/^(?:0|[1-9][0-9]*)$/.test(n)||!/^(?:0|-?[1-9][0-9]*)$/.test(e))return null;const u=BigInt(n)+BigInt(e);return u<0n?null:{expected:u.toString(),recorded:n,difference:e}}function vt(n){return n&&/^•••• [0-9]{1,4}$/.test(n)?n:"—"}function ht(n){return gt(n,[{field:"id",header:"tracking_id"},{field:"date"},{field:"status"},{field:"minorUnits",header:"amount_minor_units"},{field:"currency",value:()=>"IRR"}])}const At=["stepHeading"],Ft=["customerField"],yt=["destinationField"],xt=["amountField"],wt=["receiptHeading"],kt=["settlementStatus"],Dt=n=>({$implicit:n}),Fu=(n,e)=>e.id;function Et(n,e){if(n&1){const u=F();a(0,"section",9)(1,"h2",12,0),s(3),o(),a(4,"dl",13)(5,"dt"),s(6),o(),a(7,"dd")(8,"bdi"),s(9),o()(),a(10,"dt"),s(11),o(),a(12,"dd")(13,"bdi"),s(14),o(),s(15," · "),a(16,"bdi",14),s(17),o()(),a(18,"dt"),s(19),o(),a(20,"dd",15)(21,"bdi",14),s(22),o()()(),a(23,"p"),s(24),o(),a(25,"div",16)(26,"button",17),p("click",function(){f(u);const r=c(2);return g(r.confirm())}),s(27),o(),a(28,"button",18),p("click",function(){f(u);const r=c(2);return g(r.editTransfer())}),s(29),o()()()}if(n&2){c();const u=E(0),t=c();i(3),d(t.t("Review transfer","مرور انتقال")),i(3),d(t.t("Customer","مشتری")),i(3),d(t.customerLabel(u.transfer.customerId)),i(2),d(t.t("Destination","مقصد")),i(3),d(t.destinationLabel(u.transfer.destinationId)),i(3),d(t.mask(u.transfer.destinationId)),i(2),d(t.t("Amount (IRR)","مبلغ (ریال)")),i(3),d(u.transfer.minorUnits),i(2),d(t.t("Confirm to record this sample in the demo ledger. No money will move.","تأیید، فقط یک رکورد نمونه در دفتر دمو ثبت می‌کند. پولی جابه‌جا نمی‌شود.")),i(3),d(t.t("Confirm simulated transfer","تأیید انتقال آزمایشی")),i(2),d(t.t("Edit transfer","ویرایش انتقال"))}}function It(n,e){if(n&1){const u=F();a(0,"section",10)(1,"h2",19,0),s(3),o(),a(4,"p"),s(5),a(6,"strong",20)(7,"bdi",14),s(8),o()()(),a(9,"div",16)(10,"a",21),p("click",function(){f(u),c();const r=E(0),l=c();return g(l.store.tracking.set(r.id))}),s(11),o(),a(12,"button",22),p("click",function(){f(u);const r=c(2);return g(r.editTransfer())}),s(13),o()()()}if(n&2){c();const u=E(0),t=c();i(3),d(t.t("Simulated transfer recorded","انتقال آزمایشی ثبت شد")),i(2),A("",t.t("Tracking ID","شناسه پیگیری"),": "),i(3),d(u.id),i(2),C("href",t.transactionsHref,G),i(),d(t.t("View in transactions","نمایش در تراکنش‌ها")),i(2),d(t.t("New transfer","انتقال جدید"))}}function Mt(n,e){if(n&1&&(a(0,"option",29),s(1),o()),n&2){const u=e.$implicit,t=c(3);C("value",u.id)("disabled",!u.verified),i(),ou("",u.label,"",u.verified?"":t.t(" (not verified)"," (احراز‌نشده)"))}}function Tt(n,e){if(n&1&&(a(0,"option",32),s(1),o()),n&2){const u=e.$implicit,t=c(3);C("value",u.id),i(),ou("",u.label," · ",t.mask(u.id))}}function Nt(n,e){if(n&1&&(a(0,"p",36),s(1),o()),n&2){const u=c(3);i(),d(u.t("Choose a verified customer and a destination.","یک مشتری احراز‌شده و یک مقصد انتخاب کنید."))}}function Pt(n,e){if(n&1&&(a(0,"p",37),s(1),o()),n&2){const u=c(3);i(),d(u.amountError)}}function Rt(n,e){if(n&1&&(a(0,"p",36),s(1),o()),n&2){const u=c(3);i(),d(u.t("The demo transfer could not be recorded. Check that the selected customer is verified and the destination is available, then review again.","انتقال آزمایشی ثبت نشد. احراز مشتری و در دسترس بودن مقصد را بررسی و دوباره مرور کنید."))}}function Ot(n,e){if(n&1){const u=F();a(0,"form",23),p("ngSubmit",function(){f(u);const r=c(2);return g(r.review())}),a(1,"h2",24,0),s(3),o(),a(4,"p"),s(5),o(),a(6,"div",25)(7,"label",26),s(8),a(9,"select",27,1)(11,"option",28),s(12),o(),k(13,Mt,2,4,"option",29,Fu),o()(),a(15,"label",30),s(16),a(17,"select",31,2)(19,"option",28),s(20),o(),k(21,Tt,2,3,"option",32,Fu),o()(),a(23,"label",33),s(24),x(25,"input",34,3),o()(),a(27,"button",35),s(28),o(),v(29,Nt,2,1,"p",36),v(30,Pt,2,1,"p",37),v(31,Rt,2,1,"p",36),o()}if(n&2){const u=c(2);C("formGroup",u.form),i(3),d(u.t("Enter transfer details","ورود اطلاعات انتقال")),i(2),d(u.t("Use demo data only. This form does not send money.","فقط از داده‌های نمونه استفاده کنید. این فرم پولی منتقل نمی‌کند.")),i(3),A("",u.t("Verified customer","مشتری احراز‌شده")," "),i(),_("aria-invalid",u.attempted()&&u.form.controls.customer.invalid?"true":null),i(3),d(u.t("Choose a customer","مشتری را انتخاب کنید")),i(),D(u.store.customers()),i(3),A("",u.t("Destination","مقصد")," "),i(),_("aria-invalid",u.attempted()&&u.form.controls.destination.invalid?"true":null),i(3),d(u.t("Choose a destination","مقصد را انتخاب کنید")),i(),D(u.store.destinations()),i(3),A("",u.t("Amount (IRR)","مبلغ (ریال)")," "),i(),C("appExactAmount",u.policy),_("aria-invalid",u.amountError?"true":null)("aria-describedby",u.amountError?"admin-transfer-amount-error":null),i(3),d(u.t("Review transfer","مرور انتقال")),i(),h(u.attempted()&&(u.form.controls.customer.invalid||u.form.controls.destination.invalid)?29:-1),i(),h(u.amountError?30:-1),i(),h(u.failure()?31:-1)}}function Lt(n,e){if(n&1&&(Y(0),v(1,Et,30,11,"section",9)(2,It,14,6,"section",10)(3,Ot,32,17,"form",11)),n&2){let u;const t=J(c().step());i(),h((u=t.kind)==="review"?1:u==="result"?2:3)}}function St(n,e){if(n&1){const u=F();a(0,"label"),s(1),a(2,"select",54,5),p("change",function(){f(u);const r=ru(3),l=c(2);return g(l.filter("status",r.value))}),a(4,"option",28),s(5),o(),a(6,"option",55),s(7),o(),a(8,"option",56),s(9),o()()()}if(n&2){const u=c(2);i(),A("",u.t("Status","وضعیت")," "),i(),C("value",u.filters().status),i(3),d(u.t("All statuses","همه وضعیت‌ها")),i(2),d(u.statusLabel("settled")),i(2),d(u.statusLabel("review"))}}function qt(n,e){if(n&1&&(a(0,"p",43),s(1),o()),n&2){const u=c(2);i(),d(u.t("The end date must be on or after the start date.","تاریخ پایان نباید پیش از تاریخ آغاز باشد."))}}function $t(n,e){if(n&1){const u=F();a(0,"div",16)(1,"button",57),p("click",function(){f(u);const r=c(2);return g(r.exportReport())}),s(2),o(),a(3,"p"),s(4),o()()}if(n&2){const u=c(2);i(),C("disabled",!u.rows().length),i(),d(u.t("Export CSV","دریافت CSV")),i(2),d(u.t("Exports all matching demo rows. Amounts are in IRR.","همه ردیف‌های نمونه مطابق فیلتر صادر می‌شوند. مبلغ‌ها به ریال‌اند."))}}function Bt(n,e){if(n&1&&(a(0,"p",44,6),s(2),o()),n&2){const u=c(2);i(2),d(u.status())}}function zt(n,e){if(n&1){const u=F();a(0,"button",60),p("click",function(){f(u);const r=c().$implicit,l=c(2);return g(l.resolve(r.id))}),s(1),o()}if(n&2){const u=c().$implicit,t=c(2);_("data-tracking-id",u.id)("aria-label",t.t("Resolve","رفع مغایرت")+" "+u.id),i(),d(t.t("Resolve","رفع مغایرت"))}}function Ut(n,e){if(n&1){const u=F();a(0,"button",61),p("click",function(r){f(u);const l=c().$implicit,m=c(2);return g(m.showReceipt(l.id,r))}),s(1),o()}if(n&2){const u=c().$implicit,t=c(2);_("data-tracking-id",u.id)("aria-label",t.t("Receipt for","رسید برای")+" "+u.id),i(),d(t.t("Receipt","رسید"))}}function Vt(n,e){if(n&1&&v(0,zt,2,3,"button",58)(1,Ut,2,3,"button",59),n&2){const u=c(2);h(u.view()==="settlement"?0:1)}}function jt(n,e){if(n&1&&(a(0,"bdi",14),s(1),o()),n&2){const u=e.$implicit;i(),d(u.id)}}function Ht(n,e){if(n&1&&(a(0,"bdi",14),s(1),o()),n&2){const u=e.$implicit;i(),d(u.date)}}function Gt(n,e){if(n&1&&(a(0,"bdi",14),s(1),o()),n&2){const u=e.$implicit;i(),d(u.minorUnits)}}function Kt(n,e){if(n&1&&s(0),n&2){const u=e.$implicit,t=c(2);d(t.statusLabel(u.status))}}function Wt(n,e){if(n&1&&(a(0,"bdi",14),s(1),o()),n&2){const u=e.$implicit;i(),d(u.discrepancy)}}function Zt(n,e){if(n&1&&at(0,62),n&2){const u=e.$implicit;c();const t=ru(17);C("ngTemplateOutlet",t)("ngTemplateOutletContext",Eu(2,Dt,u))}}function Qt(n,e){if(n&1&&(a(0,"dt"),s(1),o(),a(2,"dd")(3,"bdi",14),s(4),o()(),a(5,"dt"),s(6),o(),a(7,"dd")(8,"bdi",14),s(9),o()(),a(10,"dt"),s(11),o(),a(12,"dd")(13,"bdi",14),s(14),o()()),n&2){c();const u=E(3),t=c(3);i(),d(t.t("Expected (IRR)","مبلغ مورد انتظار (ریال)")),i(3),d(u.expected),i(2),d(t.t("Recorded (IRR)","مبلغ ثبت‌شده (ریال)")),i(3),d(u.recorded),i(2),d(t.t("Expected minus recorded (IRR)","اختلاف مورد انتظار و ثبت‌شده (ریال)")),i(3),d(u.difference)}}function Yt(n,e){if(n&1&&(a(0,"p",65),s(1),o()),n&2){const u=c(4);i(),d(u.t("The saved amounts cannot be compared.","مبالغ ذخیره‌شده قابل مقایسه نیستند."))}}function Jt(n,e){if(n&1&&(a(0,"section",63)(1,"h2",64),s(2),o(),Y(3),a(4,"dl",13)(5,"dt"),s(6),o(),a(7,"dd")(8,"bdi",14),s(9),o()(),a(10,"dt"),s(11),o(),a(12,"dd")(13,"bdi",14),s(14),o()(),v(15,Qt,15,6),o(),v(16,Yt,2,1,"p",65),o()),n&2){const u=e.$implicit,t=c(3);_("data-tracking-id",u.id),i(2),d(t.t("Discrepancy details","جزئیات مغایرت")),i();const r=J(t.compareDiscrepancy(u));i(3),d(t.t("Tracking ID","شناسه پیگیری")),i(3),d(u.id),i(2),d(t.t("Masked destination","مقصد پوشیده")),i(3),d(t.mask(u.destinationId)),i(),h(r?15:-1),i(),h(r?-1:16)}}function Xt(n,e){n&1&&Cu(0,Jt,17,9,"ng-template",52)}function ue(n,e){if(n&1){const u=F();a(0,"section",53)(1,"h2",66,7),s(3),o(),a(4,"dl",13)(5,"dt"),s(6),o(),a(7,"dd")(8,"bdi",14),s(9),o()(),a(10,"dt"),s(11),o(),a(12,"dd")(13,"bdi",14),s(14),o()(),a(15,"dt"),s(16),o(),a(17,"dd"),s(18),o(),a(19,"dt"),s(20),o(),a(21,"dd",67)(22,"bdi",14),s(23),o()(),a(24,"dt"),s(25),o(),a(26,"dd")(27,"bdi",14),s(28),o()()(),a(29,"button",18),p("click",function(){f(u);const r=c(2);return g(r.closeReceipt())}),s(30),o()()}if(n&2){const u=e,t=c(2);i(3),d(t.t("Sample receipt","رسید نمونه")),i(3),d(t.t("Tracking ID","شناسه پیگیری")),i(3),d(u.id),i(2),d(t.t("Date","تاریخ")),i(3),d(u.date),i(2),d(t.t("Status","وضعیت")),i(2),d(t.statusLabel(u.status)),i(2),d(t.t("Destination","مقصد")),i(3),d(t.mask(u.destinationId)),i(2),d(t.t("Amount (IRR)","مبلغ (ریال)")),i(3),d(u.minorUnits),i(2),d(t.t("Close receipt","بستن رسید"))}}function te(n,e){if(n&1){const u=F();a(0,"div",38),v(1,St,10,5,"label"),a(2,"label"),s(3),a(4,"input",39),p("input",function(r){f(u);const l=c();return g(l.filterInput("from",r))}),o()(),a(5,"label"),s(6),a(7,"input",40),p("input",function(r){f(u);const l=c();return g(l.filterInput("to",r))}),o()(),a(8,"label"),s(9),a(10,"input",41),p("input",function(r){f(u);const l=c();return g(l.filterInput("tracking",r))}),o()(),a(11,"button",42),p("click",function(){f(u);const r=c();return g(r.clearFilters())}),s(12),o()(),v(13,qt,2,1,"p",43),v(14,$t,5,3,"div",16),v(15,Bt,3,1,"p",44),Cu(16,Vt,2,1,"ng-template",null,4,tt),a(18,"baft-data-grid",45),et("queryChange",function(r){f(u);const l=c();return nt(l.query,r)||(l.query=r),g(r)}),Cu(19,jt,2,1,"ng-template",46)(20,Ht,2,1,"ng-template",47)(21,Gt,2,1,"ng-template",48)(22,Kt,1,1,"ng-template",49)(23,Wt,2,1,"ng-template",50)(24,Zt,1,4,"ng-template",51),v(25,Xt,1,0,null,52),o(),v(26,ue,31,12,"section",53)}if(n&2){let u;const t=c();_("aria-label",t.t("Ledger filters","فیلترهای دفتر تراکنش")),i(),h(t.view()!=="settlement"?1:-1),i(2),A("",t.t("From date","از تاریخ")," "),i(),C("value",t.filters().from),_("aria-invalid",t.badDates()?"true":null)("aria-describedby",t.badDates()?"admin-ledger-dates":null),i(2),A("",t.t("To date","تا تاریخ")," "),i(),C("value",t.filters().to),_("aria-invalid",t.badDates()?"true":null)("aria-describedby",t.badDates()?"admin-ledger-dates":null),i(2),A("",t.t("Tracking ID","شناسه پیگیری")," "),i(),C("value",t.tracking()),i(2),d(t.t("Clear filters","پاک کردن فیلترها")),i(),h(t.badDates()?13:-1),i(),h(t.view()==="reports"?14:-1),i(),h(t.view()==="settlement"?15:-1),i(3),C("rows",t.rows())("rowKey",t.rowKey)("locale",t.locale()),it("query",t.query),C("label",t.view()==="settlement"?t.t("Settlement queue","صف تسویه"):t.view()==="reports"?t.t("Report results","نتیجه گزارش"):t.t("Transactions","تراکنش‌ها"))("emptyText",t.t("No matching transactions.","تراکنش مطابق فیلترها پیدا نشد.")),i(),C("header",t.t("Tracking ID","شناسه پیگیری"))("width",146),i(),C("header",t.t("Date","تاریخ"))("width",130),i(),C("header",t.t("Amount (IRR)","مبلغ (ریال)"))("width",180),i(),C("header",t.t("Status","وضعیت"))("width",142),i(),C("header",t.t("Discrepancy (IRR)","مغایرت (ریال)"))("width",168),i(),C("header",t.t("Action","عملیات"))("width",146),i(),h(t.view()==="settlement"?25:-1),i(),h((u=t.receipt())?26:-1,u)}}class ${english=S(!1,...ngDevMode?[{debugName:"english"}]:[]);view=S("transactions",...ngDevMode?[{debugName:"view"}]:[]);store=w(M);document=w(Ju);injector=w(pu);locale=y(()=>this.english()?"en":"fa",...ngDevMode?[{debugName:"locale"}]:[]);transactionsHref=Ku("transactions");tracking=y(()=>this.view()==="transactions"?this.store.tracking():this.filters().tracking,...ngDevMode?[{debugName:"tracking"}]:[]);filters=X({...ngDevMode?{debugName:"filters"}:{},source:this.view,computation:()=>({...Au})});query=X({...ngDevMode?{debugName:"query"}:{},source:()=>({view:this.view(),tracking:this.tracking(),filters:this.filters()}),computation:(e,u)=>({...lt(),pageSize:u?.value.pageSize??5})});badDates=y(()=>{const{from:e,to:u}=this.filters();return!!(e&&u&&e>u)},...ngDevMode?[{debugName:"badDates"}]:[]);rows=y(()=>this.badDates()?[]:_t(this.store.transactions(),{...this.filters(),status:this.view()==="settlement"?"review":this.filters().status,tracking:this.tracking()}),...ngDevMode?[{debugName:"rows"}]:[]);compareDiscrepancy=bt;rowKey=e=>e.id;receiptId=X({...ngDevMode?{debugName:"receiptId"}:{},source:()=>({query:this.query(),rows:this.rows()}),computation:()=>null});receipt=y(()=>this.rows().find(e=>e.id===this.receiptId()),...ngDevMode?[{debugName:"receipt"}]:[]);status=X({...ngDevMode?{debugName:"status"}:{},source:()=>this.view(),computation:()=>""});policy={unit:"IRR",scale:0};form=new Tu({customer:new N("",{nonNullable:!0,validators:[K.required]}),destination:new N("",{nonNullable:!0,validators:[K.required]}),amount:new N(null,[K.required,({value:e})=>e?.minorUnits==="0"?{positiveAmount:!0}:null])});step=b({kind:"input"},...ngDevMode?[{debugName:"step"}]:[]);attempted=b(!1,...ngDevMode?[{debugName:"attempted"}]:[]);failure=b(!1,...ngDevMode?[{debugName:"failure"}]:[]);heading=U("stepHeading",...ngDevMode?[{debugName:"heading"}]:[]);customerField=U("customerField",{...ngDevMode?{debugName:"customerField"}:{}});destinationField=U("destinationField",{...ngDevMode?{debugName:"destinationField"}:{}});amountField=U("amountField",{...ngDevMode?{debugName:"amountField"}:{}});receiptHeading=U("receiptHeading",...ngDevMode?[{debugName:"receiptHeading"}]:[]);settlementStatus=U("settlementStatus",...ngDevMode?[{debugName:"settlementStatus"}]:[]);receiptTrigger;ngOnChanges(e){e.view?.previousValue!=="transfer"||this.view()==="transfer"||(this.step.set({kind:"input"}),this.form.reset(),this.attempted.set(!1),this.failure.set(!1))}t(e,u){return this.english()?e:u}statusLabel(e){return e==="settled"?this.t("Settled","تسویه‌شده"):this.t("Needs review","نیازمند بررسی")}customerLabel(e){return this.store.customers().find(u=>u.id===e)?.label??"—"}destinationLabel(e){return this.store.destinations().find(u=>u.id===e)?.label??"—"}mask(e){return vt(this.store.destinations().find(u=>u.id===e)?.masked)}filter(e,u){if(e==="tracking"&&this.view()==="transactions"){this.store.tracking.set(u);return}this.filters.update(t=>({...t,[e]:u}))}filterInput(e,u){this.filter(e,u.currentTarget.value)}clearFilters(){this.filters.set({...Au}),this.view()==="transactions"&&this.store.tracking.set("")}showReceipt(e,u){this.receiptTrigger=u.currentTarget,this.receiptId.set(e),H(()=>this.receiptHeading()?.nativeElement.focus(),{injector:this.injector})}closeReceipt(){this.receiptId.set(null),this.receiptTrigger?.focus(),this.receiptTrigger=void 0}resolve(e){this.rows().some(u=>u.id===e&&u.status==="review")&&(this.store.resolve(e),this.status.set(this.t(`Resolved ${e}.`,`مغایرت ${e} رفع شد.`)),this.settlementStatus()?.nativeElement.focus())}get amountError(){const{amount:e}=this.form.controls;return!e.invalid||!(e.touched||this.attempted())?"":e.hasError("exactAmount")?this.t("Enter a whole amount in rials without a decimal separator.","مبلغ را به ریال و بدون ممیز وارد کنید."):e.hasError("positiveAmount")?this.t("Enter an amount greater than zero.","مبلغی بیشتر از صفر وارد کنید."):this.t("Enter an amount.","مبلغ را وارد کنید.")}review(){if(this.step().kind!=="input")return;this.attempted.set(!0),this.failure.set(!1);const{customer:e,destination:u,amount:t}=this.form.getRawValue();if(!this.form.valid||!t){const r=this.form.controls.customer.invalid?this.customerField:this.form.controls.destination.invalid?this.destinationField:this.amountField;H(()=>r()?.nativeElement.focus(),{injector:this.injector});return}if(!this.store.customers().some(r=>r.id===e&&r.verified)||!this.store.destinations().some(r=>r.id===u)){this.failure.set(!0);return}this.go({kind:"review",transfer:{customerId:e,destinationId:u,minorUnits:t.minorUnits}})}confirm(){const e=this.step();if(e.kind!=="review")return;const{customerId:u,destinationId:t,minorUnits:r}=e.transfer;try{const l=this.store.submitTransfer(u,t,r);this.form.reset(),this.attempted.set(!1),this.go({kind:"result",id:l})}catch{this.go({kind:"input"}),this.failure.set(!0)}}editTransfer(){this.go({kind:"input"})}go(e){this.failure.set(!1),this.step.set(e),H(()=>this.heading()?.nativeElement.focus(),{injector:this.injector})}exportReport(){const e=this.rows();if(!e.length)return;const u=URL.createObjectURL(new Blob([ht(e)],{type:"text/csv;charset=utf-8"})),t=this.document.createElement("a");t.href=u,t.download="baft-demo-ledger.csv",this.document.body.append(t),t.click(),t.remove(),globalThis.setTimeout(()=>URL.revokeObjectURL(u),1e3)}static ɵfac=function(u){return new(u||$)};static ɵcmp=eu({type:$,selectors:[["admin-ledger"]],viewQuery:function(u,t){u&1&&Xu(t.heading,At,5)(t.customerField,Ft,5,P)(t.destinationField,yt,5,P)(t.amountField,xt,5,P)(t.receiptHeading,wt,5)(t.settlementStatus,kt,5),u&2&&ut(6)},inputs:{english:[1,"english"],view:[1,"view"]},features:[Du],decls:3,vars:4,consts:[["stepHeading",""],["customerField",""],["destinationField",""],["amountField",""],["actions",""],["statusFilter",""],["settlementStatus",""],["receiptHeading",""],[1,"ledger"],["aria-labelledby","admin-transfer-review","data-testid","transfer-review",1,"ledger-panel"],["aria-labelledby","admin-transfer-result","data-testid","transfer-result",1,"ledger-panel"],["data-testid","transfer-form","novalidate","",1,"ledger-panel",3,"formGroup"],["tabindex","-1","id","admin-transfer-review"],[1,"ledger-details"],["dir","ltr"],["data-testid","transfer-review-amount"],[1,"ledger-actions"],["app-button","","type","button","data-testid","transfer-confirm",3,"click"],["app-button","","type","button","variant","secondary",3,"click"],["tabindex","-1","id","admin-transfer-result"],["data-testid","transfer-result-id"],["app-button","","variant","secondary","data-testid","transfer-find",3,"click","href"],["app-button","","type","button","variant","ghost",3,"click"],["data-testid","transfer-form","novalidate","",1,"ledger-panel",3,"ngSubmit","formGroup"],["tabindex","-1"],[1,"ledger-fields"],["for","admin-transfer-customer"],["app-select","","id","admin-transfer-customer","formControlName","customer","required","","data-testid","transfer-customer"],["value",""],[3,"value","disabled"],["for","admin-transfer-destination"],["app-select","","id","admin-transfer-destination","formControlName","destination","required","","data-testid","transfer-destination"],[3,"value"],["for","admin-transfer-amount"],["app-input","","id","admin-transfer-amount","dir","ltr","formControlName","amount","required","","data-testid","transfer-amount",3,"appExactAmount"],["app-button","","type","submit","data-testid","transfer-review-button"],["role","alert",1,"ledger-error"],["id","admin-transfer-amount-error",1,"ledger-error"],["role","group",1,"ledger-filters"],["app-input","","type","date","dir","ltr","data-testid","ledger-from",3,"input","value"],["app-input","","type","date","dir","ltr","data-testid","ledger-to",3,"input","value"],["app-input","","type","search","dir","ltr","data-testid","ledger-tracking",3,"input","value"],["app-button","","type","button","variant","ghost","data-testid","ledger-clear",3,"click"],["id","admin-ledger-dates","role","alert",1,"ledger-error"],["tabindex","-1","role","status","data-testid","settlement-result"],["paginated","","data-testid","ledger-grid",3,"queryChange","rows","rowKey","locale","query","label","emptyText"],["uiGridColumn","id",3,"header","width"],["uiGridColumn","date",3,"header","width"],["uiGridColumn","minorUnits",3,"header","width"],["uiGridColumn","status",3,"header","width"],["uiGridColumn","discrepancy",3,"header","width"],["uiGridColumn","action",3,"header","width"],["uiGridDetailRow",""],["aria-labelledby","admin-ledger-receipt-heading","data-testid","ledger-receipt-panel",1,"ledger-panel"],["app-select","","data-testid","ledger-status",3,"change","value"],["value","settled"],["value","review"],["app-button","","type","button","data-testid","ledger-export",3,"click","disabled"],["app-button","","type","button","size","sm","variant","secondary","data-testid","settlement-resolve"],["app-button","","type","button","size","sm","variant","secondary","data-testid","ledger-receipt"],["app-button","","type","button","size","sm","variant","secondary","data-testid","settlement-resolve",3,"click"],["app-button","","type","button","size","sm","variant","secondary","data-testid","ledger-receipt",3,"click"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],["aria-labelledby","admin-settlement-detail-heading","data-testid","settlement-details",1,"ledger-discrepancy"],["id","admin-settlement-detail-heading"],[1,"ledger-error"],["tabindex","-1","id","admin-ledger-receipt-heading"],["data-testid","ledger-receipt-mask"]],template:function(u,t){u&1&&(a(0,"section",8),v(1,Lt,4,2)(2,te,27,36),o()),u&2&&(_("lang",t.locale())("dir",t.english()?"ltr":"rtl")("data-ledger-view",t.view()),i(),h(t.view()==="transfer"?1:2))},dependencies:[Nu,su,ku,du,fu,Pu,Ru,Ou,ct,Lu,gu,Su,qu,$u,R,Bu,zu,j,lu],styles:[`[_nghost-%COMP%], .ledger[_ngcontent-%COMP%] { display: block; min-inline-size: 0; }
.ledger[_ngcontent-%COMP%] { font-variant-numeric: tabular-nums; }
.ledger-filters[_ngcontent-%COMP%], .ledger-fields[_ngcontent-%COMP%], .ledger-actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ui-space-3);
  align-items: end;
  margin-block-end: var(--ui-space-4);
}
.ledger-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .ledger-fields[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  display: grid;
  gap: var(--ui-space-1);
  flex: 1 1 10rem;
  min-inline-size: 0;
}
.ledger-actions[_ngcontent-%COMP%] { align-items: center; margin-block-end: var(--ui-space-3); }
.ledger-actions[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; }
.ledger-panel[_ngcontent-%COMP%] {
  max-inline-size: 48rem;
  padding: var(--ui-space-4);
  margin-block-start: var(--ui-space-4);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius-md);
  background: var(--ui-surface);
}
.ledger-panel[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin-block: 0 var(--ui-space-3); }
.ledger-details[_ngcontent-%COMP%] { display: grid; grid-template-columns: minmax(0, auto) minmax(0, 1fr); gap: var(--ui-space-2) var(--ui-space-4); }
.ledger-details[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] { color: var(--ui-text-muted); }
.ledger-details[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] { margin: 0; overflow-wrap: anywhere; }
.ledger-error[_ngcontent-%COMP%] { color: var(--ui-danger); }\r
.ledger-discrepancy[_ngcontent-%COMP%] { max-inline-size: min(36rem, 70vw); white-space: normal; }
.ledger-discrepancy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin-block: 0 var(--ui-space-3); font-size: 1rem; }
.ledger-discrepancy[_ngcontent-%COMP%]   .ledger-details[_ngcontent-%COMP%] { margin-block: 0; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&Q($,[{type:iu,args:[{selector:"admin-ledger",standalone:!0,changeDetection:nu.OnPush,imports:[Nu,su,ku,du,R,Bu,zu,j,lu],template:`<section class="ledger" [attr.lang]="locale()" [attr.dir]="english() ? 'ltr' : 'rtl'" [attr.data-ledger-view]="view()">
  @if (view() === 'transfer') {
    @let current = step();
    @switch (current.kind) {
      @case ('review') {
        <section class="ledger-panel" aria-labelledby="admin-transfer-review" data-testid="transfer-review">
          <h2 tabindex="-1" #stepHeading id="admin-transfer-review">{{ t('Review transfer', 'مرور انتقال') }}</h2>
          <dl class="ledger-details">
            <dt>{{ t('Customer', 'مشتری') }}</dt><dd><bdi>{{ customerLabel(current.transfer.customerId) }}</bdi></dd>
            <dt>{{ t('Destination', 'مقصد') }}</dt><dd><bdi>{{ destinationLabel(current.transfer.destinationId) }}</bdi> · <bdi dir="ltr">{{ mask(current.transfer.destinationId) }}</bdi></dd>
            <dt>{{ t('Amount (IRR)', 'مبلغ (ریال)') }}</dt><dd data-testid="transfer-review-amount"><bdi dir="ltr">{{ current.transfer.minorUnits }}</bdi></dd>
          </dl>
          <p>{{ t('Confirm to record this sample in the demo ledger. No money will move.', 'تأیید، فقط یک رکورد نمونه در دفتر دمو ثبت می‌کند. پولی جابه‌جا نمی‌شود.') }}</p>
          <div class="ledger-actions">
            <button app-button type="button" data-testid="transfer-confirm" (click)="confirm()">{{ t('Confirm simulated transfer', 'تأیید انتقال آزمایشی') }}</button>
            <button app-button type="button" variant="secondary" (click)="editTransfer()">{{ t('Edit transfer', 'ویرایش انتقال') }}</button>
          </div>
        </section>
      }
      @case ('result') {
        <section class="ledger-panel" aria-labelledby="admin-transfer-result" data-testid="transfer-result">
          <h2 tabindex="-1" #stepHeading id="admin-transfer-result">{{ t('Simulated transfer recorded', 'انتقال آزمایشی ثبت شد') }}</h2>
          <p>{{ t('Tracking ID', 'شناسه پیگیری') }}: <strong data-testid="transfer-result-id"><bdi dir="ltr">{{ current.id }}</bdi></strong></p>
          <div class="ledger-actions">
            <a app-button variant="secondary" [href]="transactionsHref" data-testid="transfer-find" (click)="store.tracking.set(current.id)">{{ t('View in transactions', 'نمایش در تراکنش‌ها') }}</a>
            <button app-button type="button" variant="ghost" (click)="editTransfer()">{{ t('New transfer', 'انتقال جدید') }}</button>
          </div>
        </section>
      }
      @default {
        <form class="ledger-panel" [formGroup]="form" (ngSubmit)="review()" data-testid="transfer-form" novalidate>
          <h2 tabindex="-1" #stepHeading>{{ t('Enter transfer details', 'ورود اطلاعات انتقال') }}</h2>
          <p>{{ t('Use demo data only. This form does not send money.', 'فقط از داده‌های نمونه استفاده کنید. این فرم پولی منتقل نمی‌کند.') }}</p>
          <div class="ledger-fields">
            <label for="admin-transfer-customer">{{ t('Verified customer', 'مشتری احراز‌شده') }}
              <select #customerField app-select id="admin-transfer-customer" formControlName="customer" required data-testid="transfer-customer"
                [attr.aria-invalid]="attempted() && form.controls.customer.invalid ? 'true' : null">
                <option value="">{{ t('Choose a customer', 'مشتری را انتخاب کنید') }}</option>
                @for (customer of store.customers(); track customer.id) {
                  <option [value]="customer.id" [disabled]="!customer.verified">{{ customer.label }}{{ customer.verified ? '' : t(' (not verified)', ' (احراز‌نشده)') }}</option>
                }
              </select>
            </label>
            <label for="admin-transfer-destination">{{ t('Destination', 'مقصد') }}
              <select #destinationField app-select id="admin-transfer-destination" formControlName="destination" required data-testid="transfer-destination"
                [attr.aria-invalid]="attempted() && form.controls.destination.invalid ? 'true' : null">
                <option value="">{{ t('Choose a destination', 'مقصد را انتخاب کنید') }}</option>
                @for (destination of store.destinations(); track destination.id) {
                  <option [value]="destination.id">{{ destination.label }} · {{ mask(destination.id) }}</option>
                }
              </select>
            </label>
            <label for="admin-transfer-amount">{{ t('Amount (IRR)', 'مبلغ (ریال)') }}
              <input #amountField app-input id="admin-transfer-amount" dir="ltr" formControlName="amount" [appExactAmount]="policy" required data-testid="transfer-amount"
                [attr.aria-invalid]="amountError ? 'true' : null" [attr.aria-describedby]="amountError ? 'admin-transfer-amount-error' : null">
            </label>
          </div>
          <button app-button type="submit" data-testid="transfer-review-button">{{ t('Review transfer', 'مرور انتقال') }}</button>
          @if (attempted() && (form.controls.customer.invalid || form.controls.destination.invalid)) {
            <p class="ledger-error" role="alert">{{ t('Choose a verified customer and a destination.', 'یک مشتری احراز‌شده و یک مقصد انتخاب کنید.') }}</p>
          }
          @if (amountError) { <p class="ledger-error" id="admin-transfer-amount-error">{{ amountError }}</p> }
          @if (failure()) { <p class="ledger-error" role="alert">{{ t('The demo transfer could not be recorded. Check that the selected customer is verified and the destination is available, then review again.', 'انتقال آزمایشی ثبت نشد. احراز مشتری و در دسترس بودن مقصد را بررسی و دوباره مرور کنید.') }}</p> }
        </form>
      }
    }
  } @else {
    <div class="ledger-filters" role="group" [attr.aria-label]="t('Ledger filters', 'فیلترهای دفتر تراکنش')">
      @if (view() !== 'settlement') {
        <label>{{ t('Status', 'وضعیت') }}
          <select app-select #statusFilter [value]="filters().status" (change)="filter('status', statusFilter.value)" data-testid="ledger-status">
            <option value="">{{ t('All statuses', 'همه وضعیت‌ها') }}</option>
            <option value="settled">{{ statusLabel('settled') }}</option>
            <option value="review">{{ statusLabel('review') }}</option>
          </select>
        </label>
      }
      <label>{{ t('From date', 'از تاریخ') }}
        <input app-input type="date" dir="ltr" [value]="filters().from" (input)="filterInput('from', $event)" data-testid="ledger-from"
          [attr.aria-invalid]="badDates() ? 'true' : null" [attr.aria-describedby]="badDates() ? 'admin-ledger-dates' : null">
      </label>
      <label>{{ t('To date', 'تا تاریخ') }}
        <input app-input type="date" dir="ltr" [value]="filters().to" (input)="filterInput('to', $event)" data-testid="ledger-to"
          [attr.aria-invalid]="badDates() ? 'true' : null" [attr.aria-describedby]="badDates() ? 'admin-ledger-dates' : null">
      </label>
      <label>{{ t('Tracking ID', 'شناسه پیگیری') }}
        <input app-input type="search" dir="ltr" [value]="tracking()" (input)="filterInput('tracking', $event)" data-testid="ledger-tracking">
      </label>
      <button app-button type="button" variant="ghost" data-testid="ledger-clear" (click)="clearFilters()">{{ t('Clear filters', 'پاک کردن فیلترها') }}</button>
    </div>
    @if (badDates()) { <p class="ledger-error" id="admin-ledger-dates" role="alert">{{ t('The end date must be on or after the start date.', 'تاریخ پایان نباید پیش از تاریخ آغاز باشد.') }}</p> }
    @if (view() === 'reports') {
      <div class="ledger-actions">
        <button app-button type="button" data-testid="ledger-export" [disabled]="!rows().length" (click)="exportReport()">{{ t('Export CSV', 'دریافت CSV') }}</button>
        <p>{{ t('Exports all matching demo rows. Amounts are in IRR.', 'همه ردیف‌های نمونه مطابق فیلتر صادر می‌شوند. مبلغ‌ها به ریال‌اند.') }}</p>
      </div>
    }
    @if (view() === 'settlement') { <p #settlementStatus tabindex="-1" role="status" data-testid="settlement-result">{{ status() }}</p> }
    <ng-template #actions let-row>
      @if (view() === 'settlement') {
        <button app-button type="button" size="sm" variant="secondary" (click)="resolve(row.id)" data-testid="settlement-resolve"
          [attr.data-tracking-id]="row.id" [attr.aria-label]="t('Resolve', 'رفع مغایرت') + ' ' + row.id">{{ t('Resolve', 'رفع مغایرت') }}</button>
      } @else {
        <button app-button type="button" size="sm" variant="secondary" (click)="showReceipt(row.id, $event)" data-testid="ledger-receipt"
          [attr.data-tracking-id]="row.id" [attr.aria-label]="t('Receipt for', 'رسید برای') + ' ' + row.id">{{ t('Receipt', 'رسید') }}</button>
      }
    </ng-template>
    <baft-data-grid paginated [rows]="rows()" [rowKey]="rowKey" [locale]="locale()" [(query)]="query" data-testid="ledger-grid"
      [label]="view() === 'settlement' ? t('Settlement queue', 'صف تسویه') : view() === 'reports' ? t('Report results', 'نتیجه گزارش') : t('Transactions', 'تراکنش‌ها')"
      [emptyText]="t('No matching transactions.', 'تراکنش مطابق فیلترها پیدا نشد.')">
      <ng-template uiGridColumn="id" [header]="t('Tracking ID', 'شناسه پیگیری')" [width]="146" let-row><bdi dir="ltr">{{ row.id }}</bdi></ng-template>
      <ng-template uiGridColumn="date" [header]="t('Date', 'تاریخ')" [width]="130" let-row><bdi dir="ltr">{{ row.date }}</bdi></ng-template>
      <ng-template uiGridColumn="minorUnits" [header]="t('Amount (IRR)', 'مبلغ (ریال)')" [width]="180" let-row><bdi dir="ltr">{{ row.minorUnits }}</bdi></ng-template>
      <ng-template uiGridColumn="status" [header]="t('Status', 'وضعیت')" [width]="142" let-row>{{ statusLabel(row.status) }}</ng-template>
      <ng-template uiGridColumn="discrepancy" [header]="t('Discrepancy (IRR)', 'مغایرت (ریال)')" [width]="168" let-row><bdi dir="ltr">{{ row.discrepancy }}</bdi></ng-template>
      <ng-template uiGridColumn="action" [header]="t('Action', 'عملیات')" [width]="146" let-row><ng-container [ngTemplateOutlet]="actions" [ngTemplateOutletContext]="{$implicit: row}" /></ng-template>
      @if (view() === 'settlement') {
        <ng-template uiGridDetailRow let-row>
          <section class="ledger-discrepancy" aria-labelledby="admin-settlement-detail-heading" data-testid="settlement-details" [attr.data-tracking-id]="row.id">
            <h2 id="admin-settlement-detail-heading">{{ t('Discrepancy details', 'جزئیات مغایرت') }}</h2>
            @let comparison = compareDiscrepancy(row);
            <dl class="ledger-details">
              <dt>{{ t('Tracking ID', 'شناسه پیگیری') }}</dt><dd><bdi dir="ltr">{{ row.id }}</bdi></dd>
              <dt>{{ t('Masked destination', 'مقصد پوشیده') }}</dt><dd><bdi dir="ltr">{{ mask(row.destinationId) }}</bdi></dd>
              @if (comparison) {
                <dt>{{ t('Expected (IRR)', 'مبلغ مورد انتظار (ریال)') }}</dt><dd><bdi dir="ltr">{{ comparison.expected }}</bdi></dd>
                <dt>{{ t('Recorded (IRR)', 'مبلغ ثبت‌شده (ریال)') }}</dt><dd><bdi dir="ltr">{{ comparison.recorded }}</bdi></dd>
                <dt>{{ t('Expected minus recorded (IRR)', 'اختلاف مورد انتظار و ثبت‌شده (ریال)') }}</dt><dd><bdi dir="ltr">{{ comparison.difference }}</bdi></dd>
              }
            </dl>
            @if (!comparison) { <p class="ledger-error">{{ t('The saved amounts cannot be compared.', 'مبالغ ذخیره‌شده قابل مقایسه نیستند.') }}</p> }
          </section>
        </ng-template>
      }
    </baft-data-grid>
    @if (receipt(); as row) {
      <section class="ledger-panel" aria-labelledby="admin-ledger-receipt-heading" data-testid="ledger-receipt-panel">
        <h2 tabindex="-1" #receiptHeading id="admin-ledger-receipt-heading">{{ t('Sample receipt', 'رسید نمونه') }}</h2>
        <dl class="ledger-details">
          <dt>{{ t('Tracking ID', 'شناسه پیگیری') }}</dt><dd><bdi dir="ltr">{{ row.id }}</bdi></dd>
          <dt>{{ t('Date', 'تاریخ') }}</dt><dd><bdi dir="ltr">{{ row.date }}</bdi></dd>
          <dt>{{ t('Status', 'وضعیت') }}</dt><dd>{{ statusLabel(row.status) }}</dd>
          <dt>{{ t('Destination', 'مقصد') }}</dt><dd data-testid="ledger-receipt-mask"><bdi dir="ltr">{{ mask(row.destinationId) }}</bdi></dd>
          <dt>{{ t('Amount (IRR)', 'مبلغ (ریال)') }}</dt><dd><bdi dir="ltr">{{ row.minorUnits }}</bdi></dd>
        </dl>
        <button app-button type="button" variant="secondary" (click)="closeReceipt()">{{ t('Close receipt', 'بستن رسید') }}</button>
      </section>
    }
  }
</section>\r
`,styles:[`:host, .ledger { display: block; min-inline-size: 0; }
.ledger { font-variant-numeric: tabular-nums; }
.ledger-filters, .ledger-fields, .ledger-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ui-space-3);
  align-items: end;
  margin-block-end: var(--ui-space-4);
}
.ledger-filters label, .ledger-fields label {
  display: grid;
  gap: var(--ui-space-1);
  flex: 1 1 10rem;
  min-inline-size: 0;
}
.ledger-actions { align-items: center; margin-block-end: var(--ui-space-3); }
.ledger-actions p { margin: 0; }
.ledger-panel {
  max-inline-size: 48rem;
  padding: var(--ui-space-4);
  margin-block-start: var(--ui-space-4);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius-md);
  background: var(--ui-surface);
}
.ledger-panel h2 { margin-block: 0 var(--ui-space-3); }
.ledger-details { display: grid; grid-template-columns: minmax(0, auto) minmax(0, 1fr); gap: var(--ui-space-2) var(--ui-space-4); }
.ledger-details dt { color: var(--ui-text-muted); }
.ledger-details dd { margin: 0; overflow-wrap: anywhere; }
.ledger-error { color: var(--ui-danger); }\r
.ledger-discrepancy { max-inline-size: min(36rem, 70vw); white-space: normal; }
.ledger-discrepancy h2 { margin-block: 0 var(--ui-space-3); font-size: 1rem; }
.ledger-discrepancy .ledger-details { margin-block: 0; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }\r
`]}]}],null,{english:[{type:q,args:[{isSignal:!0,alias:"english",required:!1}]}],view:[{type:q,args:[{isSignal:!0,alias:"view",required:!1}]}],heading:[{type:V,args:["stepHeading",{isSignal:!0}]}],customerField:[{type:V,args:["customerField",{read:P,isSignal:!0}]}],destinationField:[{type:V,args:["destinationField",{read:P,isSignal:!0}]}],amountField:[{type:V,args:["amountField",{read:P,isSignal:!0}]}],receiptHeading:[{type:V,args:["receiptHeading",{isSignal:!0}]}],settlementStatus:[{type:V,args:["settlementStatus",{isSignal:!0}]}]});(typeof ngDevMode>"u"||ngDevMode)&&au($,{className:"AdminLedgerComponent",filePath:"examples/baft-admin/ledger/ledger.component.ts",lineNumber:18});function uu(n){return n.replace(/[۰-۹٠-٩]/g,e=>String(e.charCodeAt(0)&15))}const Wu=Object.freeze({minLength:6,maxLength:20});function tu(n,e,u=Wu){const t=uu(e).trim();switch(n){case"national":return/^\d{10}$/.test(t)&&!/^(\d)\1{9}$/.test(t);case"postal":return/^\d{10}$/.test(t);case"account":return Number.isSafeInteger(u.minLength)&&Number.isSafeInteger(u.maxLength)&&u.minLength>=1&&u.maxLength>=u.minLength&&/^\d+$/.test(t)&&t.length>=u.minLength&&t.length<=u.maxLength;case"mobile":case"landline":{if(!/^\+?\d+(?:[\p{Zs}-]\d+)*$/u.test(t))return!1;const r=t.replace(/[\p{Zs}-]/gu,""),l=r.replace(/^(?:\+98|0098|0)/,"");return l!==r&&(n==="mobile"?/^9\d{9}$/:/^\d{10}$/).test(l)}case"card":{if(!/^\d+(?:[\p{Zs}-]\d+)*$/u.test(t))return!1;const r=t.replace(/[\p{Zs}-]/gu,"");if(r.length!==16||/^(\d)\1{15}$/.test(r))return!1;let l=0;for(let m=0;m<r.length;m++){const I=Number(r[m]),O=m%2===0?I*2:I;l+=O>9?O-9:O}return l%10===0}case"iban":{if(!new RegExp("^[iI][rR]\\d*(?:\\p{Zs}\\d+)*$","u").test(t))return!1;const r=t.replace(new RegExp("\\p{Zs}","gu"),"").slice(2);if(r.length!==24||Number(r.slice(0,2))<2||r.startsWith("99"))return!1;let l=0;for(const m of r.slice(2)+"1827"+r.slice(0,2))l=(l*10+Number(m))%97;return l===1}default:return!1}}function ee(n){const e=uu(n).trim();return tu("mobile",e)?e.replace(/[\p{Zs}-]/gu,"").replace(/^(?:\+98|0098)/,"0"):null}class ne{provider;publish;generation=0;current={status:"idle"};constructor(e,u){this.provider=e,this.publish=u}reset(){this.generation++,this.set({status:"idle"})}async run(e,u){const t=this.current;if(t.status!=="idle"&&t.status!=="unavailable")return;const r=t.status==="unavailable"?t.attempt+1:1,l=++this.generation;this.set({status:"pending",attempt:r});let m;try{m=await this.provider(e,r)}catch{m="unavailable"}l===this.generation&&(m==="verified"&&u(),this.set({status:m,attempt:r}))}set(e){this.current=e,this.publish(e)}}const W={verified:{national:"1000000001",mobile:"09000000001"},retry:{national:"1000000011",mobile:"09000000002"},notFound:{national:"1000000028",mobile:"09000000003"}};function ie(n=()=>new Promise(e=>setTimeout(e,450))){return async(e,u)=>{await n();const t=r=>e.national===r.national&&e.mobile===r.mobile;if(t(W.retry)&&u===1)throw new Error("Demo inquiry temporarily unavailable");return t(W.verified)||t(W.retry)?"verified":"not-found"}}const ae=new rt("Admin customer inquiry",{providedIn:"root",factory:()=>ie()}),Zu=(n,e)=>e.id;function re(n,e){if(n&1){const u=F();a(0,"li")(1,"div")(2,"strong")(3,"bdi"),s(4),o()(),a(5,"p"),s(6),o()(),a(7,"button",13),p("click",function(){const r=f(u).$implicit,l=c(3);return g(l.openProfile(r.id))}),s(8),o()()}if(n&2){const u=e.$implicit,t=c(3);i(4),d(u.label),i(),Iu("verified",u.verified),i(),d(u.verified?t.text("Demo match confirmed.","تطابق نمایشی تأیید شد."):t.text("Not verified","تأیید نشده")),i(),_("aria-pressed",t.customerId()===u.id)("aria-label",t.text("Open profile: ","باز کردن پرونده: ")+u.label),i(),d(t.text("Open profile","باز کردن پرونده"))}}function oe(n,e){if(n&1){const u=F();a(0,"app-form-field",9)(1,"input",10),p("input",function(r){f(u);const l=c(2);return g(l.search.set(l.inputValue(r)))}),o()(),a(2,"p",11),s(3),o(),a(4,"ul",12),k(5,re,9,7,"li",null,Zu),o()}if(n&2){const u=c(2),t=E(0);C("controlId",t+"search")("label",u.text("Search customers","جست‌وجوی مشتریان")),i(),C("id",t+"search")("value",u.search()),i(2),d(u.visibleCustomers().length?"":u.text("No customers match this search.","مشتری‌ای با این جست‌وجو پیدا نشد.")),i(2),D(u.visibleCustomers())}}function se(n,e){if(n&1&&(a(0,"p"),s(1),o()),n&2){const u=c(2);i(),d(u.text("No customers yet.","هنوز مشتری ثبت نشده است."))}}function de(n,e){if(n&1&&s(0),n&2){const u=c(3);A(" ",u.text("Demo match confirmed.","تطابق نمایشی تأیید شد.")," ")}}function le(n,e){if(n&1&&s(0),n&2){const u=c(3);A(" ",u.text("Checking the customer details…","در حال بررسی اطلاعات مشتری…")," ")}}function ce(n,e){if(n&1&&s(0),n&2){const u=c(3);A(" ",u.text("The demo inquiry is temporarily unavailable. Try again.","استعلام آزمایشی موقتاً در دسترس نیست. دوباره تلاش کنید.")," ")}}function Ce(n,e){if(n&1&&s(0),n&2){const u=c(3);A(" ",u.text("No match. Check the national ID and mobile number, then submit again.","تطابقی پیدا نشد. کد ملی و شماره همراه را بررسی و دوباره ارسال کنید.")," ")}}function me(n,e){if(n&1&&s(0),n&2){const u=c(3);A(" ",u.text("Not verified. Use synthetic data only.","تأیید نشده است. فقط از اطلاعات ساختگی استفاده کنید.")," ")}}function pe(n,e){if(n&1){const u=F();a(0,"form",16),p("ngSubmit",function(){f(u);const r=c(3);return g(r.submitInquiry())}),a(1,"div",17)(2,"app-form-field",18)(3,"input",19),p("input",function(r){f(u);const l=c(3);return g(l.editInquiry("national",l.inputValue(r)))}),o()(),a(4,"app-form-field",18)(5,"input",20),p("input",function(r){f(u);const l=c(3);return g(l.editInquiry("mobile",l.inputValue(r)))}),o()()(),a(6,"div",6)(7,"button",21),s(8),o()()(),a(9,"details")(10,"summary"),s(11),o(),a(12,"div",6)(13,"button",13),p("click",function(){f(u);const r=c(3);return g(r.loadFixture("verified"))}),s(14),o(),a(15,"button",13),p("click",function(){f(u);const r=c(3);return g(r.loadFixture("retry"))}),s(16),o(),a(17,"button",13),p("click",function(){f(u);const r=c(3);return g(r.loadFixture("notFound"))}),s(18),o()()()}if(n&2){c();const u=E(5),t=c(2),r=E(0),l=t.errors().has("national")?t.text("Enter a valid national ID.","کد ملی معتبر وارد کنید."):"",m=t.errors().has("mobile")?t.text("Enter a valid Iranian mobile number.","شماره همراه معتبر ایرانی وارد کنید."):"";i(2),C("controlId",r+"national")("label",t.text("National ID","کد ملی"))("error",l),i(),C("id",r+"national")("value",t.national())("invalid",!!l),_("aria-describedby",t.description(r+"national",l)),i(),C("controlId",r+"mobile")("label",t.text("Mobile number","شماره همراه"))("error",m),i(),C("id",r+"mobile")("value",t.mobile())("invalid",!!m),_("aria-describedby",t.description(r+"mobile",m)),i(2),_("aria-disabled",u==="pending"||u==="not-found"?"true":null),i(),A(" ",u==="unavailable"?t.text("Retry inquiry","تلاش دوباره برای استعلام"):t.text("Check identity","استعلام هویت")," "),i(3),d(t.text("Load demo inputs","بارگذاری داده آزمایشی")),i(3),d(t.text("Match","تطابق")),i(2),d(t.text("Temporary failure","خطای موقت")),i(2),d(t.text("No match","بدون تطابق"))}}function fe(n,e){if(n&1&&(a(0,"div",8)(1,"h2",14),s(2),a(3,"bdi"),s(4),o()(),Y(5),a(6,"p",15),v(7,de,1,1)(8,le,1,1)(9,ce,1,1)(10,Ce,1,1)(11,me,1,1),o(),v(12,pe,19,20),o()),n&2){const u=e,t=c(2);i(2),A("",t.text("Customer profile:","پرونده مشتری:")," "),i(2),d(u.label),i();const r=J(t.inquiry().status);i(),Iu("verified",u.verified),_("data-state",u.verified?"verified":r),i(),h(u.verified?7:r==="pending"?8:r==="unavailable"?9:r==="not-found"?10:11),i(5),h(u.verified?-1:12)}}function ge(n,e){if(n&1){const u=F();a(0,"div",2)(1,"h2"),s(2),o(),a(3,"p"),s(4),o(),a(5,"form",3),p("ngSubmit",function(){f(u);const r=c();return g(r.createCustomer())}),a(6,"app-form-field",4)(7,"input",5),p("input",function(r){f(u);const l=c();return l.alias.set(l.inputValue(r)),g(l.clearError("alias"))}),o()(),a(8,"div",6)(9,"button",7),s(10),o()()(),v(11,oe,7,5)(12,se,2,1,"p"),o(),v(13,fe,13,8,"div",8)}if(n&2){let u;const t=c(),r=E(0);i(2),d(t.text("Customers","مشتریان")),i(2),d(t.text("Create a fictional customer and check their verification status.","یک مشتری آزمایشی بسازید و وضعیت احراز هویت او را بررسی کنید."));const l=t.text("Use a fictional name without digits.","از یک نام ساختگی بدون رقم استفاده کنید."),m=t.errors().has("alias")?t.text("Enter a fictional name using letters and spaces.","یک نام ساختگی با حروف و فاصله وارد کنید."):"";i(2),C("controlId",r+"alias")("label",t.text("Customer alias","نام مستعار مشتری"))("hint",l)("error",m),i(),C("id",r+"alias")("value",t.alias())("invalid",!!m),_("aria-describedby",t.description(r+"alias",m,l)),i(3),d(t.text("Create customer","ایجاد مشتری")),i(),h(t.store.customers().length?11:12),i(2),h((u=t.customer())?13:-1,u)}}function _e(n,e){if(n&1){const u=F();a(0,"li")(1,"div")(2,"strong")(3,"bdi"),s(4),o()(),a(5,"p")(6,"bdi",37),s(7),o()()(),a(8,"button",13),p("click",function(){const r=f(u).$implicit,l=c(3);return g(l.openDestination(r))}),s(9),o()()}if(n&2){const u=e.$implicit,t=c(3);i(4),d(u.label),i(3),d(u.masked),i(),_("aria-label",t.text("Edit destination: ","ویرایش مقصد: ")+u.label)("data-testid","edit-destination-"+u.id),i(),d(t.text("Edit","ویرایش"))}}function be(n,e){if(n&1&&(a(0,"ul",25),k(1,_e,10,5,"li",null,Zu),o()),n&2){const u=c(2);i(),D(u.store.destinations())}}function ve(n,e){if(n&1&&(a(0,"p"),s(1),o()),n&2){const u=c(2);i(),d(u.text("No destinations yet. Add one using the form.","هنوز مقصدی ثبت نشده است. از فرم برای افزودن مقصد استفاده کنید."))}}function he(n,e){if(n&1){const u=F();a(0,"button",13),p("click",function(){f(u);const r=c(2);return g(r.cancelDestinationEdit())}),s(1),o()}if(n&2){const u=c(2);i(),d(u.text("Cancel edit","لغو ویرایش"))}}function Ae(n,e){if(n&1){const u=F();a(0,"div",2)(1,"h2"),s(2),o(),a(3,"dl",22)(4,"dt"),s(5),o(),a(6,"dd"),s(7),o(),a(8,"dt"),s(9),o(),a(10,"dd")(11,"bdi",23),s(12,"•••• 0001"),o()()(),a(13,"p"),s(14),o()(),a(15,"div",2)(16,"h2"),s(17),o(),a(18,"p"),s(19),o(),a(20,"a",24),s(21),o(),v(22,be,3,0,"ul",25)(23,ve,2,1,"p"),o(),a(24,"div",2)(25,"h2"),s(26),o(),a(27,"p",26),s(28),o(),a(29,"form",27),p("ngSubmit",function(){f(u);const r=c();return g(r.saveDestination())}),a(30,"app-form-field",4)(31,"input",28),p("input",function(r){f(u);const l=c();return l.destinationLabel.set(l.inputValue(r)),l.clearError("destinationLabel"),g(l.destinationSaved.set(!1))}),o()(),a(32,"div",17)(33,"app-form-field",9)(34,"select",29,0),p("change",function(){f(u);const r=ru(35),l=c();return g(l.changeDestinationKind(r.value))}),a(36,"option",30),s(37),o(),a(38,"option",31),s(39),o(),a(40,"option",32),s(41),o()()(),a(42,"app-form-field",33)(43,"input",34),p("input",function(r){f(u);const l=c();return l.destinationNumber.set(l.inputValue(r)),l.clearError("destinationNumber"),g(l.destinationSaved.set(!1))}),o()()(),a(44,"div",6)(45,"button",35),s(46),o(),v(47,he,2,1,"button",36),o()()()}if(n&2){const u=c(),t=E(0);i(2),d(u.text("Source account","حساب مبدأ")),i(3),d(u.text("Account alias","نام مستعار حساب")),i(2),d(u.text("Demo operating account","حساب عملیاتی آزمایشی")),i(2),d(u.text("Account number","شماره حساب")),i(5),d(u.text("Transfers in this simulation use this fixed source.","در انتقال‌های آزمایشی از این حساب ثابت استفاده می‌شود.")),i(3),d(u.text("Transfer destinations","مقصدهای انتقال")),i(2),d(u.text("Only the alias and the last four digits are kept in this demo.","در این نمونه فقط نام مستعار و چهار رقم آخر نگه داشته می‌شود.")),i(2),d(u.text("Go to transfer","رفتن به انتقال وجه")),i(),h(u.store.destinations().length?22:23);const r=u.editing();i(4),d(r?u.text("Edit destination","ویرایش مقصد"):u.text("Add destination","افزودن مقصد")),i(2),d(u.destinationSaved()?u.text("Destination saved.","مقصد ذخیره شد."):"");const l=u.text("Use a fictional name without digits.","از یک نام ساختگی بدون رقم استفاده کنید."),m=u.errors().has("destinationLabel")?u.text("Enter a fictional name using letters and spaces.","یک نام ساختگی با حروف و فاصله وارد کنید."):"",I=r?u.text("Leave blank to keep the current number.","برای حفظ شماره فعلی، این فیلد را خالی بگذارید."):"",O=u.errors().has("destinationNumber")?u.text("Enter a valid number for the selected type.","شماره معتبر متناسب با نوع انتخاب‌شده وارد کنید."):"";i(2),C("controlId",t+"destination-label")("label",u.text("Destination alias","نام مستعار مقصد"))("hint",l)("error",m),i(),C("id",t+"destination-label")("value",u.destinationLabel())("invalid",!!m),_("aria-describedby",u.description(t+"destination-label",m,l)),i(2),C("controlId",t+"destination-kind")("label",u.text("Number type","نوع شماره")),i(),C("id",t+"destination-kind")("value",u.destinationKind()),i(3),d(u.text("IBAN","شماره شبا")),i(2),d(u.text("Account number","شماره حساب")),i(2),d(u.text("Card number","شماره کارت")),i(),C("controlId",t+"destination-number")("label",u.text("Destination number","شماره مقصد"))("hint",I)("error",O)("required",!r),i(),C("id",t+"destination-number")("required",!r)("value",u.destinationNumber())("invalid",!!O),_("inputmode",u.destinationKind()==="iban"?"text":"numeric")("aria-describedby",u.description(t+"destination-number",O,I)),i(3),d(u.text("Save destination","ذخیره مقصد")),i(),h(r?47:-1)}}class B{english=S(!1,...ngDevMode?[{debugName:"english"}]:[]);view=S("customers",...ngDevMode?[{debugName:"view"}]:[]);store=w(M);alias=b("",...ngDevMode?[{debugName:"alias"}]:[]);search=b("",...ngDevMode?[{debugName:"search"}]:[]);visibleCustomers=y(()=>{const e=this.searchKey(this.search());return this.store.customers().filter(u=>this.searchKey(u.label).includes(e))},...ngDevMode?[{debugName:"visibleCustomers"}]:[]);customerId=b(null,...ngDevMode?[{debugName:"customerId"}]:[]);customer=y(()=>this.store.customers().find(e=>e.id===this.customerId()),...ngDevMode?[{debugName:"customer"}]:[]);inquiry=b({status:"idle"},...ngDevMode?[{debugName:"inquiry"}]:[]);national=b("",...ngDevMode?[{debugName:"national"}]:[]);mobile=b("",...ngDevMode?[{debugName:"mobile"}]:[]);errors=b(new Set,...ngDevMode?[{debugName:"errors"}]:[]);editing=b(null,...ngDevMode?[{debugName:"editing"}]:[]);destinationLabel=b("",...ngDevMode?[{debugName:"destinationLabel"}]:[]);destinationKind=b("iban",...ngDevMode?[{debugName:"destinationKind"}]:[]);destinationNumber=b("",...ngDevMode?[{debugName:"destinationNumber"}]:[]);destinationSaved=b(!1,...ngDevMode?[{debugName:"destinationSaved"}]:[]);id=Uu("admin-people-");injector=w(pu);host=w(P);controller=new ne(w(ae),e=>this.inquiry.set(e));constructor(){w(ot).onDestroy(()=>this.clearInquiry())}ngOnChanges(e){e.view&&!e.view.firstChange&&(this.customerId.set(null),this.search.set(""),this.alias.set(""),this.clearInquiry(),this.resetDestination(),this.errors.set(new Set))}text(e,u){return this.english()?e:u}description(e,u,t=""){return[t&&`${e}-hint`,u&&`${e}-error`].filter(Boolean).join(" ")||null}clearError(e){this.errors().has(e)&&this.errors.update(u=>new Set([...u].filter(t=>t!==e)))}inputValue(e){const u=e.currentTarget;return u instanceof HTMLInputElement?u.value:""}createCustomer(){const e=this.alias().trim();if(!this.isAlias(e)){this.errors.update(u=>new Set([...u,"alias"])),this.focusAfterRender("customer-alias");return}this.alias.set(""),this.clearError("alias"),this.openProfile(this.store.addCustomer(e))}openProfile(e){this.customerId()!==e&&(this.clearInquiry(),this.customerId.set(e)),this.focusAfterRender("customer-profile-title")}editInquiry(e,u){this[e].set(u),this.clearError(e),this.inquiry().status!=="idle"&&this.controller.reset()}loadFixture(e){this.editInquiry("national",W[e].national),this.editInquiry("mobile",W[e].mobile),this.focusAfterRender("customer-national")}submitInquiry(){const e=this.customer();if(!e||e.verified||this.inquiry().status==="pending")return;const u=uu(this.national()).trim(),t=ee(this.mobile()),r=[];if(tu("national",u)||r.push("national"),t===null&&r.push("mobile"),this.errors.update(l=>new Set([...l,...r])),r.length||t===null){this.focusAfterRender(`customer-${r[0]}`);return}this.controller.run({national:u,mobile:t},()=>{this.store.verifyCustomer(e.id),this.national.set(""),this.mobile.set(""),this.focusAfterRender("customer-profile-title")})}openDestination(e){this.resetDestination(),this.editing.set(e),this.destinationLabel.set(e.label),this.focusAfterRender("destination-label")}changeDestinationKind(e){e!=="iban"&&e!=="account"&&e!=="card"||(this.destinationKind.set(e),this.destinationNumber.set(""),this.clearError("destinationNumber"))}cancelDestinationEdit(){const e=this.editing()?.id;this.resetDestination(),e&&this.focusAfterRender(`edit-destination-${e}`)}saveDestination(){const e=this.destinationLabel().trim(),u=uu(this.destinationNumber()).trim(),t=this.destinationKind(),r=this.editing(),l=[];if(e!==r?.label&&!this.isAlias(e)&&l.push("destinationLabel"),!(r&&!u)&&!tu(t,u)&&l.push("destinationNumber"),this.errors.update(I=>new Set([...I,...l])),l.length){this.focusAfterRender(l[0]==="destinationLabel"?"destination-label":"destination-number");return}const m=r&&!u?r.masked:`•••• ${u.replace(/\D/g,"").slice(-4)}`;this.store.saveDestination(e,m,r?.id),this.resetDestination(),this.destinationSaved.set(!0),r&&this.focusAfterRender(`edit-destination-${r.id}`)}searchKey(e){return e.normalize("NFKC").toLowerCase().replace(/ي/g,"ی").replace(/ك/g,"ک").trim()}isAlias(e){return e.length<=60&&new RegExp("^(?=.*\\p{L})[\\p{L}\\p{M}\\p{Zs}\\u200c'’\\-]+$","u").test(e)}clearInquiry(){this.controller.reset(),this.national.set(""),this.mobile.set(""),this.clearError("national"),this.clearError("mobile")}resetDestination(){this.editing.set(null),this.destinationLabel.set(""),this.destinationKind.set("iban"),this.destinationNumber.set(""),this.destinationSaved.set(!1),this.clearError("destinationLabel"),this.clearError("destinationNumber")}focusAfterRender(e){H({write:()=>{Array.from(this.host.nativeElement.querySelectorAll("[data-testid]")).find(t=>t.dataset.testid===e)?.focus()}},{injector:this.injector})}static ɵfac=function(u){return new(u||B)};static ɵcmp=eu({type:B,selectors:[["admin-people"]],inputs:{english:[1,"english"],view:[1,"view"]},features:[Du],decls:4,vars:4,consts:[["typeInput",""],[1,"people"],[1,"panel"],["novalidate","","data-testid","customer-create-form",3,"ngSubmit"],["required","",3,"controlId","label","hint","error"],["app-input","","autocomplete","off","maxlength","60","required","","data-testid","customer-alias",3,"input","id","value","invalid"],[1,"actions"],["app-button","","type","submit","data-testid","customer-create"],["data-testid","customer-profile",1,"panel"],[3,"controlId","label"],["app-input","","type","search","autocomplete","off","data-testid","customer-search",3,"input","id","value"],["role","status"],["role","list","data-testid","customer-list",1,"rows"],["app-button","","variant","secondary","type","button",3,"click"],["tabindex","-1","data-testid","customer-profile-title"],["role","status","data-testid","inquiry-status",1,"inquiry-status"],["novalidate","","data-testid","customer-inquiry-form",3,"ngSubmit"],[1,"fields"],["required","",3,"controlId","label","error"],["app-input","","dir","ltr","inputmode","numeric","autocomplete","off","required","","data-testid","customer-national",3,"input","id","value","invalid"],["app-input","","dir","ltr","inputmode","tel","autocomplete","off","required","","data-testid","customer-mobile",3,"input","id","value","invalid"],["app-button","","type","submit","data-testid","customer-inquire"],["data-testid","source-account",1,"source"],["dir","ltr"],["app-button","","variant","secondary","href","#/baft-admin/transfer","data-testid","people-transfer-link"],["role","list","data-testid","destination-list",1,"rows"],["role","status","data-testid","destination-status",1,"save-status"],["novalidate","","data-testid","destination-form",3,"ngSubmit"],["app-input","","autocomplete","off","maxlength","60","required","","data-testid","destination-label",3,"input","id","value","invalid"],["app-select","","data-testid","destination-kind",3,"change","id","value"],["value","iban"],["value","account"],["value","card"],[3,"controlId","label","hint","error","required"],["app-input","","dir","ltr","autocomplete","off","data-testid","destination-number",3,"input","id","required","value","invalid"],["app-button","","type","submit","data-testid","destination-save"],["app-button","","variant","secondary","type","button"],["dir","ltr","data-testid","destination-masked"]],template:function(u,t){u&1&&(Y(0),a(1,"section",1),v(2,ge,14,13)(3,Ae,48,39),o()),u&2&&(J(t.id+"-"),i(),_("lang",t.english()?"en":"fa")("dir",t.english()?"ltr":"rtl"),i(),h(t.view()==="customers"?2:3))},dependencies:[Vu,fu,Pu,Ru,gu,Ct,R,cu,j,lu],styles:[`[_nghost-%COMP%] { display: block; min-inline-size: 0; }
.people[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
  gap: var(--ui-space-4);
  align-items: start;
  color: var(--ui-text);
}
.panel[_ngcontent-%COMP%] {
  min-inline-size: 0;
  display: grid;
  gap: var(--ui-space-3);
  padding: var(--ui-space-4);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius-md);
  background: var(--ui-surface);
}
.panel[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%] { justify-self: start; }
h2[_ngcontent-%COMP%], p[_ngcontent-%COMP%] { margin: 0; }
h2[_ngcontent-%COMP%] { font-size: 1.125rem; overflow-wrap: anywhere; }
p[_ngcontent-%COMP%] { color: var(--ui-text-muted); }
form[_ngcontent-%COMP%], .fields[_ngcontent-%COMP%] { display: grid; gap: var(--ui-space-3); }
.fields[_ngcontent-%COMP%] { grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); }
.actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
.rows[_ngcontent-%COMP%] { display: grid; list-style: none; padding: 0; margin: 0; }
.rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--ui-space-2) var(--ui-space-3);
  padding-block: var(--ui-space-3);
  border-block-start: 1px solid var(--ui-border);
}
.rows[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { overflow-wrap: anywhere; }
.rows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { max-inline-size: 100%; }
.verified[_ngcontent-%COMP%], .save-status[_ngcontent-%COMP%] { color: var(--ui-success); }
.save-status[_ngcontent-%COMP%]:empty { margin-block-end: calc(-1 * var(--ui-space-3)); }
[aria-disabled='true'][_ngcontent-%COMP%] { opacity: .7; cursor: not-allowed; }
summary[_ngcontent-%COMP%] { cursor: pointer; inline-size: fit-content; }
details[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] { margin-block-start: var(--ui-space-2); }\r
.source[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, auto) minmax(0, 1fr);
  gap: var(--ui-space-2) var(--ui-space-3);
  margin: 0;
  overflow-wrap: anywhere;
}
.source[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] { color: var(--ui-text-muted); }
.source[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] { margin: 0; font-weight: 600; }`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&Q(B,[{type:iu,args:[{selector:"admin-people",imports:[Vu,R,cu,j,lu],changeDetection:nu.OnPush,template:`@let prefix = id + '-';
<section class="people" [attr.lang]="english() ? 'en' : 'fa'" [attr.dir]="english() ? 'ltr' : 'rtl'">
  @if (view() === 'customers') {
    <div class="panel">
      <h2>{{text('Customers', 'مشتریان')}}</h2>
      <p>{{text('Create a fictional customer and check their verification status.', 'یک مشتری آزمایشی بسازید و وضعیت احراز هویت او را بررسی کنید.')}}</p>
      <form novalidate (ngSubmit)="createCustomer()" data-testid="customer-create-form">
        @let aliasHelp = text('Use a fictional name without digits.', 'از یک نام ساختگی بدون رقم استفاده کنید.');
        @let aliasError = errors().has('alias') ? text('Enter a fictional name using letters and spaces.', 'یک نام ساختگی با حروف و فاصله وارد کنید.') : '';
        <app-form-field [controlId]="prefix + 'alias'" [label]="text('Customer alias', 'نام مستعار مشتری')" [hint]="aliasHelp" [error]="aliasError" required>
          <input app-input [id]="prefix + 'alias'" autocomplete="off" maxlength="60" required
            [value]="alias()" (input)="alias.set(inputValue($event)); clearError('alias')" [invalid]="!!aliasError"
            [attr.aria-describedby]="description(prefix + 'alias', aliasError, aliasHelp)" data-testid="customer-alias">
        </app-form-field>
        <div class="actions"><button app-button type="submit" data-testid="customer-create">{{text('Create customer', 'ایجاد مشتری')}}</button></div>
      </form>
      @if (store.customers().length) {
        <app-form-field [controlId]="prefix + 'search'" [label]="text('Search customers', 'جست‌وجوی مشتریان')">
          <input app-input type="search" [id]="prefix + 'search'" autocomplete="off" [value]="search()"
            (input)="search.set(inputValue($event))" data-testid="customer-search">
        </app-form-field>
        <p role="status">{{visibleCustomers().length ? '' : text('No customers match this search.', 'مشتری‌ای با این جست‌وجو پیدا نشد.')}}</p>
        <ul class="rows" role="list" data-testid="customer-list">
          @for (row of visibleCustomers(); track row.id) {
            <li>
              <div><strong><bdi>{{row.label}}</bdi></strong><p [class.verified]="row.verified">{{row.verified ? text('Demo match confirmed.', 'تطابق نمایشی تأیید شد.') : text('Not verified', 'تأیید نشده')}}</p></div>
              <button app-button variant="secondary" type="button" [attr.aria-pressed]="customerId() === row.id"
                [attr.aria-label]="text('Open profile: ', 'باز کردن پرونده: ') + row.label"
                (click)="openProfile(row.id)">{{text('Open profile', 'باز کردن پرونده')}}</button>
            </li>
          }
        </ul>
      } @else {
        <p>{{text('No customers yet.', 'هنوز مشتری ثبت نشده است.')}}</p>
      }
    </div>
    @if (customer(); as profile) {
      <div class="panel" data-testid="customer-profile">
        <h2 tabindex="-1" data-testid="customer-profile-title">{{text('Customer profile:', 'پرونده مشتری:')}} <bdi>{{profile.label}}</bdi></h2>
        @let status = inquiry().status;
        <p role="status" class="inquiry-status" [class.verified]="profile.verified" data-testid="inquiry-status" [attr.data-state]="profile.verified ? 'verified' : status">
          @if (profile.verified) { {{text('Demo match confirmed.', 'تطابق نمایشی تأیید شد.')}} }
          @else if (status === 'pending') { {{text('Checking the customer details…', 'در حال بررسی اطلاعات مشتری…')}} }
          @else if (status === 'unavailable') { {{text('The demo inquiry is temporarily unavailable. Try again.', 'استعلام آزمایشی موقتاً در دسترس نیست. دوباره تلاش کنید.')}} }
          @else if (status === 'not-found') { {{text('No match. Check the national ID and mobile number, then submit again.', 'تطابقی پیدا نشد. کد ملی و شماره همراه را بررسی و دوباره ارسال کنید.')}} }
          @else { {{text('Not verified. Use synthetic data only.', 'تأیید نشده است. فقط از اطلاعات ساختگی استفاده کنید.')}} }
        </p>
        @if (!profile.verified) {
          <form novalidate (ngSubmit)="submitInquiry()" data-testid="customer-inquiry-form">
            @let nationalError = errors().has('national') ? text('Enter a valid national ID.', 'کد ملی معتبر وارد کنید.') : '';
            @let mobileError = errors().has('mobile') ? text('Enter a valid Iranian mobile number.', 'شماره همراه معتبر ایرانی وارد کنید.') : '';
            <div class="fields">
              <app-form-field [controlId]="prefix + 'national'" [label]="text('National ID', 'کد ملی')" [error]="nationalError" required>
                <input app-input [id]="prefix + 'national'" dir="ltr" inputmode="numeric" autocomplete="off" required
                  [value]="national()" (input)="editInquiry('national', inputValue($event))"
                  [invalid]="!!nationalError" [attr.aria-describedby]="description(prefix + 'national', nationalError)"
                  data-testid="customer-national">
              </app-form-field>
              <app-form-field [controlId]="prefix + 'mobile'" [label]="text('Mobile number', 'شماره همراه')" [error]="mobileError" required>
                <input app-input [id]="prefix + 'mobile'" dir="ltr" inputmode="tel" autocomplete="off" required
                  [value]="mobile()" (input)="editInquiry('mobile', inputValue($event))"
                  [invalid]="!!mobileError" [attr.aria-describedby]="description(prefix + 'mobile', mobileError)"
                  data-testid="customer-mobile">
              </app-form-field>
            </div>
            <div class="actions">
              <button app-button type="submit" data-testid="customer-inquire" [attr.aria-disabled]="status === 'pending' || status === 'not-found' ? 'true' : null">
                {{status === 'unavailable' ? text('Retry inquiry', 'تلاش دوباره برای استعلام') : text('Check identity', 'استعلام هویت')}}
              </button>
            </div>
          </form>
          <details>
            <summary>{{text('Load demo inputs', 'بارگذاری داده آزمایشی')}}</summary>
            <div class="actions">
              <button app-button variant="secondary" type="button" (click)="loadFixture('verified')">{{text('Match', 'تطابق')}}</button>
              <button app-button variant="secondary" type="button" (click)="loadFixture('retry')">{{text('Temporary failure', 'خطای موقت')}}</button>
              <button app-button variant="secondary" type="button" (click)="loadFixture('notFound')">{{text('No match', 'بدون تطابق')}}</button>
            </div>
          </details>
        }
      </div>
    }
  } @else {
    <div class="panel">
      <h2>{{text('Source account', 'حساب مبدأ')}}</h2>
      <dl class="source" data-testid="source-account">
        <dt>{{text('Account alias', 'نام مستعار حساب')}}</dt>
        <dd>{{text('Demo operating account', 'حساب عملیاتی آزمایشی')}}</dd>
        <dt>{{text('Account number', 'شماره حساب')}}</dt>
        <dd><bdi dir="ltr">•••• 0001</bdi></dd>
      </dl>
      <p>{{text('Transfers in this simulation use this fixed source.', 'در انتقال‌های آزمایشی از این حساب ثابت استفاده می‌شود.')}}</p>
    </div>
    <div class="panel">
      <h2>{{text('Transfer destinations', 'مقصدهای انتقال')}}</h2>
      <p>{{text('Only the alias and the last four digits are kept in this demo.', 'در این نمونه فقط نام مستعار و چهار رقم آخر نگه داشته می‌شود.')}}</p>
      <a app-button variant="secondary" href="#/baft-admin/transfer" data-testid="people-transfer-link">{{text('Go to transfer', 'رفتن به انتقال وجه')}}</a>
      @if (store.destinations().length) {
        <ul class="rows" role="list" data-testid="destination-list">
          @for (row of store.destinations(); track row.id) {
            <li>
              <div><strong><bdi>{{row.label}}</bdi></strong><p><bdi dir="ltr" data-testid="destination-masked">{{row.masked}}</bdi></p></div>
              <button app-button variant="secondary" type="button" (click)="openDestination(row)"
                [attr.aria-label]="text('Edit destination: ', 'ویرایش مقصد: ') + row.label" [attr.data-testid]="'edit-destination-' + row.id">{{text('Edit', 'ویرایش')}}</button>
            </li>
          }
        </ul>
      } @else {
        <p>{{text('No destinations yet. Add one using the form.', 'هنوز مقصدی ثبت نشده است. از فرم برای افزودن مقصد استفاده کنید.')}}</p>
      }
    </div>
    <div class="panel">
      @let edit = editing();
      <h2>{{edit ? text('Edit destination', 'ویرایش مقصد') : text('Add destination', 'افزودن مقصد')}}</h2>
      <p role="status" class="save-status" data-testid="destination-status">{{destinationSaved() ? text('Destination saved.', 'مقصد ذخیره شد.') : ''}}</p>
      <form novalidate (ngSubmit)="saveDestination()" data-testid="destination-form">
        @let labelHelp = text('Use a fictional name without digits.', 'از یک نام ساختگی بدون رقم استفاده کنید.');
        @let labelError = errors().has('destinationLabel') ? text('Enter a fictional name using letters and spaces.', 'یک نام ساختگی با حروف و فاصله وارد کنید.') : '';
        @let numberHelp = edit ? text('Leave blank to keep the current number.', 'برای حفظ شماره فعلی، این فیلد را خالی بگذارید.') : '';
        @let numberError = errors().has('destinationNumber') ? text('Enter a valid number for the selected type.', 'شماره معتبر متناسب با نوع انتخاب‌شده وارد کنید.') : '';
        <app-form-field [controlId]="prefix + 'destination-label'" [label]="text('Destination alias', 'نام مستعار مقصد')" [hint]="labelHelp" [error]="labelError" required>
          <input app-input [id]="prefix + 'destination-label'" autocomplete="off" maxlength="60" required
            [value]="destinationLabel()" (input)="destinationLabel.set(inputValue($event)); clearError('destinationLabel'); destinationSaved.set(false)"
            [invalid]="!!labelError" [attr.aria-describedby]="description(prefix + 'destination-label', labelError, labelHelp)"
            data-testid="destination-label">
        </app-form-field>
        <div class="fields">
          <app-form-field [controlId]="prefix + 'destination-kind'" [label]="text('Number type', 'نوع شماره')">
            <select #typeInput app-select [id]="prefix + 'destination-kind'" [value]="destinationKind()" (change)="changeDestinationKind(typeInput.value)" data-testid="destination-kind">
              <option value="iban">{{text('IBAN', 'شماره شبا')}}</option>
              <option value="account">{{text('Account number', 'شماره حساب')}}</option>
              <option value="card">{{text('Card number', 'شماره کارت')}}</option>
            </select>
          </app-form-field>
          <app-form-field [controlId]="prefix + 'destination-number'" [label]="text('Destination number', 'شماره مقصد')" [hint]="numberHelp" [error]="numberError" [required]="!edit">
            <input app-input [id]="prefix + 'destination-number'" dir="ltr" autocomplete="off" [attr.inputmode]="destinationKind() === 'iban' ? 'text' : 'numeric'" [required]="!edit"
              [value]="destinationNumber()" (input)="destinationNumber.set(inputValue($event)); clearError('destinationNumber'); destinationSaved.set(false)"
              [invalid]="!!numberError" [attr.aria-describedby]="description(prefix + 'destination-number', numberError, numberHelp)" data-testid="destination-number">
          </app-form-field>
        </div>
        <div class="actions">
          <button app-button type="submit" data-testid="destination-save">{{text('Save destination', 'ذخیره مقصد')}}</button>
          @if (edit) { <button app-button variant="secondary" type="button" (click)="cancelDestinationEdit()">{{text('Cancel edit', 'لغو ویرایش')}}</button> }
        </div>
      </form>
    </div>
  }
</section>\r
`,styles:[`:host { display: block; min-inline-size: 0; }
.people {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
  gap: var(--ui-space-4);
  align-items: start;
  color: var(--ui-text);
}
.panel {
  min-inline-size: 0;
  display: grid;
  gap: var(--ui-space-3);
  padding: var(--ui-space-4);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius-md);
  background: var(--ui-surface);
}
.panel > a { justify-self: start; }
h2, p { margin: 0; }
h2 { font-size: 1.125rem; overflow-wrap: anywhere; }
p { color: var(--ui-text-muted); }
form, .fields { display: grid; gap: var(--ui-space-3); }
.fields { grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); }
.actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
.rows { display: grid; list-style: none; padding: 0; margin: 0; }
.rows li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--ui-space-2) var(--ui-space-3);
  padding-block: var(--ui-space-3);
  border-block-start: 1px solid var(--ui-border);
}
.rows strong { overflow-wrap: anywhere; }
.rows button { max-inline-size: 100%; }
.verified, .save-status { color: var(--ui-success); }
.save-status:empty { margin-block-end: calc(-1 * var(--ui-space-3)); }
[aria-disabled='true'] { opacity: .7; cursor: not-allowed; }
summary { cursor: pointer; inline-size: fit-content; }
details .actions { margin-block-start: var(--ui-space-2); }\r
.source {
  display: grid;
  grid-template-columns: minmax(0, auto) minmax(0, 1fr);
  gap: var(--ui-space-2) var(--ui-space-3);
  margin: 0;
  overflow-wrap: anywhere;
}
.source dt { color: var(--ui-text-muted); }
.source dd { margin: 0; font-weight: 600; }\r
`]}]}],()=>[],{english:[{type:q,args:[{isSignal:!0,alias:"english",required:!1}]}],view:[{type:q,args:[{isSignal:!0,alias:"view",required:!1}]}]});(typeof ngDevMode>"u"||ngDevMode)&&au(B,{className:"AdminPeopleComponent",filePath:"examples/baft-admin/people/people.component.ts",lineNumber:21});function mu(n,{required:e=!1,accountPolicy:u}={}){return t=>{if(t.disabled)return null;const r=t.value;return r==null||typeof r=="string"&&r.trim()===""?e?{required:!0}:null:typeof r=="string"&&tu(n,r,u)?null:{iranFormat:{kind:n}}}}const Fe=(n,e)=>e.title,ye=(n,e)=>e.kind;function xe(n,e){if(n&1&&(a(0,"app-form-field",15),x(1,"input",16),o()),n&2){const u=e.$implicit,t=c(2),r=t.id+"-"+u.kind,l=t.text(u.format[0],u.format[1]),m=t.error(u.kind,l);C("label",t.text(u.label[0],u.label[1]))("controlId",r)("hint",m===l?"":l)("error",m)("required",!u.optional),i(),C("id",r)("formControlName",u.kind)("required",!u.optional),_("inputmode",u.mode)("aria-invalid",m?"true":null)("aria-describedby",m===l?r+"-error":m?r+"-error "+r+"-hint":r+"-hint")}}function we(n,e){if(n&1&&(a(0,"fieldset",3)(1,"legend"),s(2),o(),a(3,"div",4),k(4,xe,2,11,"app-form-field",15,ye),o()()),n&2){const u=e.$implicit,t=c();i(2),d(t.text(u.title[0],u.title[1])),i(2),D(u.fields)}}const yu=[{kind:"national",label:["National ID","کد ملی"],mode:"numeric",format:["Enter 10 digits that are not all identical. Format only.","۱۰ رقم وارد کنید؛ همهٔ رقم‌ها نباید یکسان باشند. فقط بررسی قالب."]},{kind:"mobile",label:["Mobile number","شماره همراه"],mode:"tel",format:["Enter 09 followed by 9 digits, or use +98 instead of the leading 0.","پس از ۰۹، ۹ رقم وارد کنید؛ یا به‌جای صفر اول از ‎+98 استفاده کنید."]},{kind:"landline",label:["Landline number","شماره تلفن ثابت"],mode:"tel",optional:!0,format:["Optional. Enter 0 and 10 digits including the area code, or use +98 instead of 0.","اختیاری. پس از صفر، ۱۰ رقم همراه با پیش‌شماره وارد کنید؛ یا به‌جای صفر اول از ‎+98 استفاده کنید."]},{kind:"postal",label:["Postal code","کد پستی"],mode:"numeric",format:["Enter 10 digits without spaces.","۱۰ رقم بدون فاصله وارد کنید."]}],{minLength:ke,maxLength:De}=Wu,xu=[{kind:"card",label:["Card number","شماره کارت"],mode:"numeric",format:["Enter 16 digits with a valid check digit.","۱۶ رقم با رقم کنترل معتبر وارد کنید."]},{kind:"iban",label:["IBAN (Sheba)","شماره شبا"],mode:"text",format:["Enter IR followed by 24 digits with valid check digits.","پس از IR، ۲۴ رقم با رقم‌های کنترل معتبر وارد کنید."]},{kind:"account",label:["Account number","شماره حساب"],mode:"numeric",format:[`Enter ${ke}–${De} digits for this demo.`,"برای این نمونه ۶ تا ۲۰ رقم وارد کنید."]}];function L(n,e=!0){return new N("",{nonNullable:!0,validators:mu(n,{required:e})})}class z{english=S(!1,...ngDevMode?[{debugName:"english"}]:[]);id=Uu("baft-admin-validation-");groups=[{title:["Identity and contact","هویت و اطلاعات تماس"],fields:yu},{title:["Banking identifiers","شناسه‌های بانکی"],fields:xu}];amountPolicy={unit:"IRR",scale:0};form=new Tu({national:L("national"),mobile:L("mobile"),landline:L("landline",!1),postal:L("postal"),card:L("card"),iban:L("iban"),account:L("account"),readOnlyAccount:new N("000123456",{nonNullable:!0,validators:mu("account")}),disabledAccount:new N({value:"",disabled:!0},{nonNullable:!0,validators:mu("account",{required:!0})}),amount:new N(null,K.required),date:new N(null,K.required)});events=mt(this.form.events);attempted=b(!1,...ngDevMode?[{debugName:"attempted"}]:[]);checked=b(!1,...ngDevMode?[{debugName:"checked"}]:[]);injector=w(pu);host=w(P);constructor(){this.form.valueChanges.pipe(pt()).subscribe(()=>this.checked.set(!1))}text(e,u){return this.english()?e:u}error(e,u){this.events();const t=this.form.controls[e];return!t.invalid||!t.touched&&!this.attempted()?"":t.hasError("exactAmount")?u:t.hasError("required")?e==="date"?this.text("Choose a date in the Persian calendar.","تاریخی از تقویم شمسی انتخاب کنید."):this.text("This field is required.","تکمیل این فیلد الزامی است."):u}check(){if(this.attempted.set(!0),this.checked.set(this.form.valid),this.form.valid)return;const u=[...[...yu,...xu].map(({kind:t})=>t),"amount","date"].find(t=>this.form.controls[t].invalid);u&&this.focusAfterRender(u)}reset(){this.focus("national"),this.form.reset(),this.attempted.set(!1),this.checked.set(!1)}focusAfterRender(e){H({write:()=>this.focus(e)},{injector:this.injector})}focus(e){this.host.nativeElement.ownerDocument.getElementById(`${this.id}-${e}`)?.focus()}static ɵfac=function(u){return new(u||z)};static ɵcmp=eu({type:z,selectors:[["admin-validation"]],inputs:{english:[1,"english"]},decls:31,vars:34,consts:[[1,"validation-desk"],[3,"id"],["novalidate","","autocomplete","off",3,"ngSubmit","formGroup"],[1,"validation-group"],[1,"validation-fields"],["required","",3,"label","controlId","hint","error"],["app-input","","formControlName","amount","dir","ltr","required","",3,"id","appExactAmount"],["calendar","jalali","formControlName","date","clearable","",3,"locale","firstControlId","label","error"],[3,"label","controlId","hint"],["app-input","","dir","ltr","formControlName","readOnlyAccount","readonly","",3,"id"],["app-input","","dir","ltr","formControlName","disabledAccount",3,"id"],[1,"validation-actions"],["app-button","","type","submit"],["app-button","","variant","secondary","type","button",3,"click"],["role","status",1,"validation-result"],[3,"label","controlId","hint","error","required"],["app-input","","dir","ltr","spellcheck","false",3,"id","formControlName","required"]],template:function(u,t){if(u&1&&(a(0,"section",0)(1,"header")(2,"h2",1),s(3),o(),a(4,"p"),s(5),o()(),a(6,"form",2),p("ngSubmit",function(){return t.check()}),k(7,we,6,1,"fieldset",3,Fe),a(9,"fieldset",3)(10,"legend"),s(11),o(),a(12,"div",4)(13,"app-form-field",5),x(14,"input",6),o(),x(15,"baft-date-picker",7),o()(),a(16,"fieldset",3)(17,"legend"),s(18),o(),a(19,"div",4)(20,"app-form-field",8),x(21,"input",9),o(),a(22,"app-form-field",8),x(23,"input",10),o()()(),a(24,"div",11)(25,"button",12),s(26),o(),a(27,"button",13),p("click",function(){return t.reset()}),s(28),o()(),a(29,"p",14),s(30),o()()()),u&2){_("dir",t.english()?"ltr":"rtl")("lang",t.english()?"en":"fa")("aria-labelledby",t.id+"-title"),i(2),C("id",t.id+"-title"),i(),d(t.text("Iran validation desk","میز اعتبارسنجی ایران")),i(2),d(t.text("Use synthetic data only. This demo checks formats locally; it does not verify identities or bank details.","فقط دادهٔ آزمایشی وارد کنید. این نمونه قالب داده‌ها را در همین صفحه بررسی می‌کند و هویت یا اطلاعات بانکی را تأیید نمی‌کند.")),i(),C("formGroup",t.form),i(),D(t.groups),i(4),d(t.text("Amount and date","مبلغ و تاریخ"));const r=t.id+"-amount",l=t.text("Enter a nonnegative amount in whole rials.","مبلغ را به ریال، بدون اعشار و علامت منفی وارد کنید."),m=t.error("amount",l);i(2),C("label",t.text("Amount (IRR)","مبلغ (ریال)"))("controlId",r)("hint",m===l?"":l)("error",m),i(),C("id",r)("appExactAmount",t.amountPolicy),_("aria-invalid",m?"true":null)("aria-describedby",m===l?r+"-error":m?r+"-error "+r+"-hint":r+"-hint"),i(),C("locale",t.english()?"en":"fa")("firstControlId",t.id+"-date")("label",t.text("Date (required)","تاریخ (الزامی)"))("error",t.error("date",t.text("Choose a valid date.","تاریخ معتبری انتخاب کنید."))),i(3),d(t.text("Read-only and disabled examples","نمونه‌های فقط خواندنی و غیرفعال")),i(2),C("label",t.text("Read-only account","حساب فقط خواندنی"))("controlId",t.id+"-readonly")("hint",t.text("This sample stays in the form and can be copied.","این نمونه در فرم می‌ماند و قابل کپی است.")),i(),C("id",t.id+"-readonly"),_("aria-describedby",t.id+"-readonly-hint"),i(),C("label",t.text("Disabled account","حساب غیرفعال"))("controlId",t.id+"-disabled")("hint",t.text("Disabled fields are excluded from validation.","فیلدهای غیرفعال اعتبارسنجی نمی‌شوند.")),i(),C("id",t.id+"-disabled"),_("aria-describedby",t.id+"-disabled-hint"),i(3),d(t.text("Check fields","بررسی فیلدها")),i(2),d(t.text("Clear form","پاک کردن فرم")),i(2),d(t.checked()?t.text("All fields passed the local checks. Nothing was sent or saved.","همهٔ فیلدها بررسی شدند و خطایی نداشتند. چیزی ارسال یا ذخیره نشد."):"")}},dependencies:[du,fu,Ou,Lu,gu,Su,qu,$u,ju,su,R,cu,j],styles:[`[_nghost-%COMP%] { display: block; min-inline-size: 0; }
.validation-desk[_ngcontent-%COMP%], form[_ngcontent-%COMP%] { display: grid; gap: var(--ui-space-6); }
.validation-desk[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .validation-desk[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; }
.validation-desk[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin-block-start: var(--ui-space-2); max-inline-size: 66ch; color: var(--ui-text-muted); }
.validation-group[_ngcontent-%COMP%] { margin: 0; min-inline-size: 0; border: 0; padding: 0; }
.validation-group[_ngcontent-%COMP%]    + .validation-group[_ngcontent-%COMP%] { border-block-start: 1px solid var(--ui-border); }
.validation-group[_ngcontent-%COMP%]   legend[_ngcontent-%COMP%] { float: inline-start; inline-size: 100%; padding: 0; margin-block-end: var(--ui-space-3); font-weight: 600; }
.validation-group[_ngcontent-%COMP%]    + .validation-group[_ngcontent-%COMP%]   legend[_ngcontent-%COMP%] { margin-block-start: var(--ui-space-4); }
.validation-fields[_ngcontent-%COMP%] { clear: both; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: var(--ui-space-4); }
.validation-fields[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { inline-size: 100%; min-inline-size: 0; }
.validation-actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
.validation-result[_ngcontent-%COMP%]:empty { margin-block-start: calc(-1 * var(--ui-space-6)); }`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&Q(z,[{type:iu,args:[{selector:"admin-validation",standalone:!0,imports:[du,ju,su,R,cu,j],changeDetection:nu.OnPush,template:`<section class="validation-desk" [attr.dir]="english() ? 'ltr' : 'rtl'" [attr.lang]="english() ? 'en' : 'fa'"
  [attr.aria-labelledby]="id + '-title'">
  <header>
    <h2 [id]="id + '-title'">{{ text('Iran validation desk', 'میز اعتبارسنجی ایران') }}</h2>
    <p>{{ text('Use synthetic data only. This demo checks formats locally; it does not verify identities or bank details.',
      'فقط دادهٔ آزمایشی وارد کنید. این نمونه قالب داده‌ها را در همین صفحه بررسی می‌کند و هویت یا اطلاعات بانکی را تأیید نمی‌کند.') }}</p>
  </header>
  <form [formGroup]="form" (ngSubmit)="check()" novalidate autocomplete="off">
    @for (group of groups; track group.title) {
      <fieldset class="validation-group">
        <legend>{{ text(group.title[0], group.title[1]) }}</legend>
        <div class="validation-fields">
          @for (field of group.fields; track field.kind) {
            @let fieldId = id + '-' + field.kind;
            @let format = text(field.format[0], field.format[1]);
            @let issue = error(field.kind, format);
            <app-form-field [label]="text(field.label[0], field.label[1])" [controlId]="fieldId" [hint]="issue === format ? '' : format"
              [error]="issue" [required]="!field.optional">
              <input app-input [id]="fieldId" [formControlName]="field.kind" [attr.inputmode]="field.mode"
                dir="ltr" spellcheck="false" [required]="!field.optional" [attr.aria-invalid]="issue ? 'true' : null"
                [attr.aria-describedby]="issue === format ? fieldId + '-error' : issue ? fieldId + '-error ' + fieldId + '-hint' : fieldId + '-hint'" />
            </app-form-field>
          }
        </div>
      </fieldset>
    }
    <fieldset class="validation-group">
      <legend>{{ text('Amount and date', 'مبلغ و تاریخ') }}</legend>
      <div class="validation-fields">
        @let amountId = id + '-amount';
        @let amountFormat = text('Enter a nonnegative amount in whole rials.', 'مبلغ را به ریال، بدون اعشار و علامت منفی وارد کنید.');
        @let amountIssue = error('amount', amountFormat);
        <app-form-field [label]="text('Amount (IRR)', 'مبلغ (ریال)')" [controlId]="amountId" [hint]="amountIssue === amountFormat ? '' : amountFormat"
          [error]="amountIssue" required>
          <input app-input [id]="amountId" formControlName="amount" [appExactAmount]="amountPolicy" dir="ltr" required
            [attr.aria-invalid]="amountIssue ? 'true' : null"
            [attr.aria-describedby]="amountIssue === amountFormat ? amountId + '-error' : amountIssue ? amountId + '-error ' + amountId + '-hint' : amountId + '-hint'" />
        </app-form-field>
        <baft-date-picker calendar="jalali" [locale]="english() ? 'en' : 'fa'" formControlName="date" clearable
          [firstControlId]="id + '-date'" [label]="text('Date (required)', 'تاریخ (الزامی)')"
          [error]="error('date', text('Choose a valid date.', 'تاریخ معتبری انتخاب کنید.'))" />
      </div>
    </fieldset>
    <fieldset class="validation-group">
      <legend>{{ text('Read-only and disabled examples', 'نمونه‌های فقط خواندنی و غیرفعال') }}</legend>
      <div class="validation-fields">
        <app-form-field [label]="text('Read-only account', 'حساب فقط خواندنی')" [controlId]="id + '-readonly'"
          [hint]="text('This sample stays in the form and can be copied.', 'این نمونه در فرم می‌ماند و قابل کپی است.')">
          <input app-input [id]="id + '-readonly'" dir="ltr" formControlName="readOnlyAccount" readonly
            [attr.aria-describedby]="id + '-readonly-hint'" />
        </app-form-field>
        <app-form-field [label]="text('Disabled account', 'حساب غیرفعال')" [controlId]="id + '-disabled'"
          [hint]="text('Disabled fields are excluded from validation.', 'فیلدهای غیرفعال اعتبارسنجی نمی‌شوند.')">
          <input app-input [id]="id + '-disabled'" dir="ltr" formControlName="disabledAccount"
            [attr.aria-describedby]="id + '-disabled-hint'" />
        </app-form-field>
      </div>
    </fieldset>
    <div class="validation-actions">
      <button app-button type="submit">{{ text('Check fields', 'بررسی فیلدها') }}</button>
      <button app-button variant="secondary" type="button" (click)="reset()">{{ text('Clear form', 'پاک کردن فرم') }}</button>
    </div>
    <p class="validation-result" role="status">{{ checked() ? text('All fields passed the local checks. Nothing was sent or saved.',
      'همهٔ فیلدها بررسی شدند و خطایی نداشتند. چیزی ارسال یا ذخیره نشد.') : '' }}</p>
  </form>
</section>\r
`,styles:[`:host { display: block; min-inline-size: 0; }
.validation-desk, form { display: grid; gap: var(--ui-space-6); }
.validation-desk h2, .validation-desk p { margin: 0; }
.validation-desk header p { margin-block-start: var(--ui-space-2); max-inline-size: 66ch; color: var(--ui-text-muted); }
.validation-group { margin: 0; min-inline-size: 0; border: 0; padding: 0; }
.validation-group + .validation-group { border-block-start: 1px solid var(--ui-border); }
.validation-group legend { float: inline-start; inline-size: 100%; padding: 0; margin-block-end: var(--ui-space-3); font-weight: 600; }
.validation-group + .validation-group legend { margin-block-start: var(--ui-space-4); }
.validation-fields { clear: both; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: var(--ui-space-4); }
.validation-fields input { inline-size: 100%; min-inline-size: 0; }
.validation-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
.validation-result:empty { margin-block-start: calc(-1 * var(--ui-space-6)); }\r
`]}]}],()=>[],{english:[{type:q,args:[{isSignal:!0,alias:"english",required:!1}]}]});(typeof ngDevMode>"u"||ngDevMode)&&au(z,{className:"AdminValidationComponent",filePath:"examples/baft-admin/validation/validation.component.ts",lineNumber:52});const Ee=n=>[n],Ie=(n,e)=>e[0],wu=(n,e)=>e.id;function Me(n,e){if(n&1&&s(0),n&2){const u=c();A(" ",u.t("Sample data restored.","داده‌های نمونه بازنشانی شدند.")," ")}}function Te(n,e){if(n&1&&(a(0,"li")(1,"bdi"),s(2),o(),s(3),o()),n&2){const u=e.$implicit,t=c(3);i(2),d(u[0]),i(),A(" · ",t.money(u[1].sum))}}function Ne(n,e){if(n&1){const u=F();a(0,"li")(1,"a",18),p("click",function(){const r=f(u).$implicit,l=c(3);return g(l.track(r.id))}),a(2,"bdi"),s(3),o()(),a(4,"span"),s(5),o()()}if(n&2){const u=e.$implicit,t=c(3);i(),C("href",t.href("transactions"),G),i(2),d(u.id),i(2),ou("",t.money(u.minorUnits)," ",t.t("IRR","ریال"))}}function Pe(n,e){if(n&1&&(a(0,"li")(1,"bdi"),s(2),o(),a(3,"span"),s(4),o()()),n&2){const u=e.$implicit,t=c(3);i(2),d(u.id),i(2),ou("",t.money(u.discrepancy)," ",t.t("IRR difference","ریال اختلاف"))}}function Re(n,e){if(n&1&&(a(0,"li"),s(1),o()),n&2){const u=c(3);i(),d(u.t("No differences awaiting review.","مغایرتی در انتظار رسیدگی نیست."))}}function Oe(n,e){if(n&1&&(a(0,"h2"),s(1),o(),a(2,"div",7),x(3,"app-stat-card",8)(4,"app-stat-card",9)(5,"app-stat-card",9),o(),a(6,"nav",10)(7,"a",11),s(8),o(),a(9,"a",12),s(10),o()(),a(11,"div",13)(12,"section"),x(13,"baft-chart",14),o(),a(14,"section"),x(15,"baft-chart",15),a(16,"details")(17,"summary"),s(18),o(),a(19,"ul"),k(20,Te,4,2,"li",null,Ie),o()()()(),a(22,"div",13)(23,"section")(24,"h2"),s(25),o(),a(26,"ul",16),k(27,Ne,6,4,"li",null,wu),o()(),a(29,"section")(30,"h2"),s(31),o(),a(32,"ul",16),k(33,Pe,5,3,"li",null,wu,!1,Re,2,1,"li"),o(),a(36,"a",17),s(37),o()()()),n&2){const u=c(2);i(),d(u.t("Operations overview","مرور عملیات")),i(2),C("title",u.t("Recorded amount","مبلغ ثبت‌شده"))("value",u.money(u.total()))("unit",u.t("IRR","ریال")),i(),C("title",u.t("Transactions","تراکنش‌ها"))("value",u.store.transactions().length),i(),C("title",u.t("Awaiting reconciliation","در انتظار رسیدگی"))("value",u.pending().length),i(),_("aria-label",u.t("Start a workflow","شروع گردش‌کار")),i(),C("href",u.href("customers"),G),i(),d(u.t("Register a sample customer","ثبت مشتری نمونه")),i(),C("href",u.href("transfer"),G),i(),d(u.t("New transfer","ثبت حواله")),i(3),C("label",u.t("Daily transaction count","تعداد تراکنش روزانه"))("categories",u.labels())("series",u.counts())("locale",u.english()?"en":"fa")("dir",u.english()?"ltr":"rtl"),i(2),C("label",u.t("Daily transfer value","مبلغ حواله‌های روزانه"))("description",u.t("Relative to the largest day shown. Exact IRR totals below.","نسبت به روز با بیشترین مبلغ؛ مبالغ دقیق ریالی در زیر."))("categories",u.labels())("series",u.amounts())("locale",u.english()?"en":"fa")("dir",u.english()?"ltr":"rtl"),i(3),d(u.t("Exact daily amounts (IRR)","مبالغ دقیق روزانه (ریال)")),i(2),D(u.days()),i(5),d(u.t("Recent transactions","تراکنش‌های اخیر")),i(2),D(u.store.transactions().slice(0,u.recentLimit())),i(4),d(u.t("Reconciliation queue","صف مغایرت‌گیری")),i(2),D(u.pending().slice(0,u.recentLimit())),i(3),C("href",u.href("settlement"),G),i(),d(u.t("Review queue","رسیدگی به صف"))}}function Le(n,e){if(n&1&&(a(0,"li"),s(1),a(2,"time"),s(3),o()()),n&2){const u=e.$implicit,t=c(3);i(),A("",t.eventLabel(u.kind)," "),i(),_("datetime",u.at),i(),A("",u.at.slice(11,19)," UTC")}}function Se(n,e){if(n&1&&(a(0,"li"),s(1),o()),n&2){const u=c(3);i(),d(u.t("No actions yet. Register a customer or simulate a transfer to start.","هنوز رویدادی نیست. یک مشتری ثبت کنید یا یک حوالهٔ نمایشی بسازید."))}}function qe(n,e){if(n&1){const u=F();a(0,"label"),s(1),a(2,"select",19,0),p("change",function(){f(u);const r=ru(3),l=c(2);return g(l.recentLimit.set(+r.value))}),a(4,"option",20),s(5,"3"),o(),a(6,"option",21),s(7,"5"),o()()(),a(8,"h2"),s(9),o(),a(10,"ul",16),k(11,Le,4,3,"li",null,Mu,!1,Se,2,1,"li"),o()}if(n&2){const u=c(2);i(),A("",u.t("Recent rows on overview","تعداد ردیف‌های اخیر در مرور عملیات")," "),i(),C("value",u.recentLimit()),i(7),d(u.t("Activity this session","رویدادهای این نشست")),i(2),D(u.store.activity())}}function $e(n,e){if(n&1&&x(0,"admin-validation",5),n&2){const u=c(2);C("english",u.english())}}function Be(n,e){if(n&1&&x(0,"admin-people",6),n&2){c();const u=E(0),t=c();C("view",u)("english",t.english())}}function ze(n,e){if(n&1&&x(0,"admin-ledger",6),n&2){c();const u=E(0),t=c();C("view",u)("english",t.english())}}function Ue(n,e){if(n&1&&(Y(0),v(1,Oe,38,30)(2,qe,14,4)(3,$e,1,1,"admin-validation",5)(4,Be,1,2,"admin-people",6)(5,ze,1,2,"admin-ledger",6)),n&2){const u=J(c().view());i(),h(u==="overview"?1:u==="settings"?2:u==="validation"?3:u==="customers"||u==="accounts"?4:5)}}const Ve={customer:["Sample customer registered","مشتری نمونه ثبت شد"],verification:["Demo match accepted","تطابق نمایشی ثبت شد"],destination:["Sample destination saved","مقصد نمونه ذخیره شد"],transfer:["Simulated transfer recorded","حوالهٔ نمایشی ثبت شد"],resolution:["Difference resolved","مغایرت رسیدگی شد"],reset:["Sample data restored","داده‌های نمونه بازنشانی شدند"]};class Z{view=S("overview",...ngDevMode?[{debugName:"view"}]:[]);english=S(!0,...ngDevMode?[{debugName:"english"}]:[]);store=w(M);href=Ku;recentLimit=b(3,...ngDevMode?[{debugName:"recentLimit"}]:[]);notice=b(!1,...ngDevMode?[{debugName:"notice"}]:[]);pending=y(()=>this.store.transactions().filter(e=>e.status==="review"),...ngDevMode?[{debugName:"pending"}]:[]);total=y(()=>this.store.transactions().reduce((e,u)=>e+BigInt(u.minorUnits),0n),...ngDevMode?[{debugName:"total"}]:[]);days=y(()=>{const e=new Map;for(const u of this.store.transactions()){const t=e.get(u.date)??{count:0,sum:0n};t.count++,t.sum+=BigInt(u.minorUnits),e.set(u.date,t)}return[...e].sort(([u],[t])=>u.localeCompare(t)).slice(-7)},...ngDevMode?[{debugName:"days"}]:[]);labels=y(()=>this.days().map(([e])=>e),...ngDevMode?[{debugName:"labels"}]:[]);counts=y(()=>[{label:this.t("Transfers","حواله‌ها"),values:this.days().map(([,e])=>e.count)}],...ngDevMode?[{debugName:"counts"}]:[]);amounts=y(()=>{const e=this.days().reduce((u,[,t])=>t.sum>u?t.sum:u,1n);return[{label:this.t("% of busiest day by value","درصد نسبت به بیشترین مبلغ روزانه"),values:this.days().map(([,u])=>Number(u.sum*100n/e))}]},...ngDevMode?[{debugName:"amounts"}]:[]);money(e){return BigInt(e).toLocaleString(this.english()?"en":"fa")}eventLabel(e){return Ve[e][this.english()?0:1]}t(e,u){return this.english()?e:u}track(e){this.store.tracking.set(e)}reset(){this.store.reset(),this.recentLimit.set(3),this.notice.set(!0)}static ɵfac=function(u){return new(u||Z)};static ɵcmp=eu({type:Z,selectors:[["baft-admin-workspace"]],inputs:{view:[1,"view"],english:[1,"english"]},features:[st([M])],decls:14,vars:6,consts:[["limit",""],[1,"admin-banner"],["lang","en"],["app-button","","type","button","variant","secondary",3,"click"],["role","status",1,"admin-status"],[3,"english"],[3,"view","english"],[1,"admin-stats"],[3,"title","value","unit"],[3,"title","value"],[1,"admin-actions"],["data-variant","primary",1,"bf-button",3,"href"],["data-variant","secondary",1,"bf-button",3,"href"],[1,"admin-panels"],[3,"label","categories","series","locale","dir"],[3,"label","description","categories","series","locale","dir"],[1,"admin-list"],[3,"href"],[3,"click","href"],[3,"change","value"],["value","3"],["value","5"]],template:function(u,t){u&1&&(a(0,"div",1)(1,"div")(2,"strong",2),s(3,"BaftAdmin"),o(),a(4,"span"),s(5),o(),a(6,"p"),s(7),o()(),a(8,"button",3),p("click",function(){return t.reset()}),s(9),o()(),a(10,"p",4),v(11,Me,1,1),o(),k(12,Ue,6,2,null,null,Mu)),u&2&&(i(5),d(t.t("Simulation only","محیط آزمایشی")),i(2),d(t.t("Use fictional values only. Nothing here moves money or verifies a real person.","فقط دادهٔ ساختگی وارد کنید. اینجا پولی جابه‌جا نمی‌شود و هویت واقعی بررسی نمی‌شود.")),i(2),d(t.t("Reset demo","بازنشانی دمو")),i(2),h(t.notice()?11:-1),i(),D(Eu(4,Ee,t.store.epoch())))},dependencies:[Hu,R,Gu,$,B,z],styles:[`[_nghost-%COMP%] {display:block;min-inline-size:0;color:var(--ui-text)}
.admin-banner[_ngcontent-%COMP%], .admin-actions[_ngcontent-%COMP%], .admin-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--ui-space-2)}
.admin-banner[_ngcontent-%COMP%] {padding:var(--ui-space-3);border:1px solid var(--ui-border);background:var(--ui-surface-muted);border-radius:var(--ui-radius-md)}
.admin-banner[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-inline-start:var(--ui-space-2);color:var(--ui-warning);font-weight:600}.admin-banner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-block:var(--ui-space-1) 0;color:var(--ui-text-muted)}
.admin-status[_ngcontent-%COMP%]:empty{margin:0}.admin-actions[_ngcontent-%COMP%]{justify-content:flex-start;margin-block:var(--ui-space-4)}
.admin-stats[_ngcontent-%COMP%], .admin-panels[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:var(--ui-space-3);margin-block:var(--ui-space-3)}
.admin-panels[_ngcontent-%COMP%]{grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr))}.admin-panels[_ngcontent-%COMP%]   section[_ngcontent-%COMP%]{min-inline-size:0;border:1px solid var(--ui-border);border-radius:var(--ui-radius-md);padding:var(--ui-space-3);background:var(--ui-surface)}
.admin-panels[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin-block-start:0;font-size:1.15rem}.admin-list[_ngcontent-%COMP%]{list-style:none;padding:0}.admin-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{padding-block:var(--ui-space-2);border-block-end:1px solid var(--ui-border);font-variant-numeric:tabular-nums}.admin-stats[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{min-inline-size:0;overflow-wrap:anywhere}select[_ngcontent-%COMP%]{font:inherit;color:var(--ui-text);background:var(--ui-surface);padding:var(--ui-space-1)}`],changeDetection:0})}(typeof ngDevMode>"u"||ngDevMode)&&Q(Z,[{type:iu,args:[{selector:"baft-admin-workspace",providers:[M],changeDetection:nu.OnPush,imports:[Hu,R,Gu,$,B,z],template:`<div class="admin-banner">
  <div><strong lang="en">BaftAdmin</strong> <span>{{ t('Simulation only','محیط آزمایشی') }}</span><p>{{ t('Use fictional values only. Nothing here moves money or verifies a real person.', 'فقط دادهٔ ساختگی وارد کنید. اینجا پولی جابه‌جا نمی‌شود و هویت واقعی بررسی نمی‌شود.') }}</p></div>
  <button app-button type="button" variant="secondary" (click)="reset()">{{t('Reset demo','بازنشانی دمو')}}</button>
</div>
<p role="status" class="admin-status">@if(notice()){ {{t('Sample data restored.','داده‌های نمونه بازنشانی شدند.')}} }</p>
@for(epoch of [store.epoch()];track epoch){
  @let page = view();
  @if(page==='overview'){
    <h2>{{t('Operations overview','مرور عملیات')}}</h2>
    <div class="admin-stats">
      <app-stat-card [title]="t('Recorded amount','مبلغ ثبت‌شده')" [value]="money(total())" [unit]="t('IRR','ریال')" />
      <app-stat-card [title]="t('Transactions','تراکنش‌ها')" [value]="store.transactions().length" />
      <app-stat-card [title]="t('Awaiting reconciliation','در انتظار رسیدگی')" [value]="pending().length" />
    </div>
    <nav class="admin-actions" [attr.aria-label]="t('Start a workflow','شروع گردش‌کار')">
      <a class="bf-button" data-variant="primary" [href]="href('customers')">{{t('Register a sample customer','ثبت مشتری نمونه')}}</a>
      <a class="bf-button" data-variant="secondary" [href]="href('transfer')">{{t('New transfer','ثبت حواله')}}</a>
    </nav>
    <div class="admin-panels">
      <section><baft-chart [label]="t('Daily transaction count','تعداد تراکنش روزانه')" [categories]="labels()" [series]="counts()" [locale]="english()?'en':'fa'" [dir]="english()?'ltr':'rtl'"/></section>
      <section><baft-chart [label]="t('Daily transfer value','مبلغ حواله‌های روزانه')" [description]="t('Relative to the largest day shown. Exact IRR totals below.', 'نسبت به روز با بیشترین مبلغ؛ مبالغ دقیق ریالی در زیر.')" [categories]="labels()" [series]="amounts()" [locale]="english()?'en':'fa'" [dir]="english()?'ltr':'rtl'"/>
        <details><summary>{{t('Exact daily amounts (IRR)','مبالغ دقیق روزانه (ریال)')}}</summary><ul>@for(day of days();track day[0]){<li><bdi>{{day[0]}}</bdi> · {{money(day[1].sum)}}</li>}</ul></details>
      </section>
    </div>
    <div class="admin-panels"><section><h2>{{t('Recent transactions','تراکنش‌های اخیر')}}</h2><ul class="admin-list">@for(row of store.transactions().slice(0,recentLimit());track row.id){<li><a [href]="href('transactions')" (click)="track(row.id)"><bdi>{{row.id}}</bdi></a><span>{{money(row.minorUnits)}} {{t('IRR','ریال')}}</span></li>}</ul></section>
      <section><h2>{{t('Reconciliation queue','صف مغایرت‌گیری')}}</h2><ul class="admin-list">@for(row of pending().slice(0,recentLimit());track row.id){<li><bdi>{{row.id}}</bdi><span>{{money(row.discrepancy)}} {{t('IRR difference','ریال اختلاف')}}</span></li>}@empty{<li>{{t('No differences awaiting review.','مغایرتی در انتظار رسیدگی نیست.')}}</li>}</ul><a [href]="href('settlement')">{{t('Review queue','رسیدگی به صف')}}</a></section></div>
  } @else if(page==='settings'){
    <label>{{t('Recent rows on overview','تعداد ردیف‌های اخیر در مرور عملیات')}} <select #limit [value]="recentLimit()" (change)="recentLimit.set(+limit.value)"><option value="3">3</option><option value="5">5</option></select></label>
    <h2>{{t('Activity this session','رویدادهای این نشست')}}</h2><ul class="admin-list">@for(event of store.activity();track event){<li>{{eventLabel(event.kind)}} <time [attr.datetime]="event.at">{{event.at.slice(11,19)}} UTC</time></li>}@empty{<li>{{t('No actions yet. Register a customer or simulate a transfer to start.', 'هنوز رویدادی نیست. یک مشتری ثبت کنید یا یک حوالهٔ نمایشی بسازید.')}}</li>}</ul>
  } @else if(page==='validation'){<admin-validation [english]="english()"/>}
  @else if(page==='customers' || page==='accounts'){<admin-people [view]="page" [english]="english()"/>}
  @else {<admin-ledger [view]="page" [english]="english()"/>}
}\r
`,styles:[`:host {display:block;min-inline-size:0;color:var(--ui-text)}
.admin-banner,.admin-actions,.admin-list li{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--ui-space-2)}
.admin-banner {padding:var(--ui-space-3);border:1px solid var(--ui-border);background:var(--ui-surface-muted);border-radius:var(--ui-radius-md)}
.admin-banner span{margin-inline-start:var(--ui-space-2);color:var(--ui-warning);font-weight:600}.admin-banner p{margin-block:var(--ui-space-1) 0;color:var(--ui-text-muted)}
.admin-status:empty{margin:0}.admin-actions{justify-content:flex-start;margin-block:var(--ui-space-4)}
.admin-stats,.admin-panels{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:var(--ui-space-3);margin-block:var(--ui-space-3)}
.admin-panels{grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr))}.admin-panels section{min-inline-size:0;border:1px solid var(--ui-border);border-radius:var(--ui-radius-md);padding:var(--ui-space-3);background:var(--ui-surface)}
.admin-panels h2{margin-block-start:0;font-size:1.15rem}.admin-list{list-style:none;padding:0}.admin-list li{padding-block:var(--ui-space-2);border-block-end:1px solid var(--ui-border);font-variant-numeric:tabular-nums}.admin-stats>*{min-inline-size:0;overflow-wrap:anywhere}select{font:inherit;color:var(--ui-text);background:var(--ui-surface);padding:var(--ui-space-1)}\r
`]}]}],null,{view:[{type:q,args:[{isSignal:!0,alias:"view",required:!1}]}],english:[{type:q,args:[{isSignal:!0,alias:"english",required:!1}]}]});(typeof ngDevMode>"u"||ngDevMode)&&au(Z,{className:"AdminWorkspaceComponent",filePath:"examples/baft-admin/workspace.component.ts",lineNumber:17});export{Z as AdminWorkspaceComponent};
