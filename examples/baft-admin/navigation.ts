import {baftMenuIcons as icons} from '../../shared/menu/icons';

export const adminViews = {
  overview:['Operations overview','مرور عملیات',icons.dashboard],
  transactions:['Transactions','تراکنش‌ها',icons.table],
  customers:['Customers','مشتریان',icons.fields],
  accounts:['Accounts & destinations','حساب‌ها و مقصدها',icons.list],
  transfer:['New transfer','ثبت حواله',icons.next],
  settlement:['Reconciliation','تسویه و مغایرت‌گیری',icons.checkmark],
  reports:['Statements','گزارش و گردش حساب',icons.chart],
  validation:['Iran validation desk','میز اعتبارسنجی ایران',icons.filter],
  settings:['Settings & activity','تنظیمات و فعالیت‌ها',icons.settings],
} as const;
export type AdminView = keyof typeof adminViews;
export const adminHref = (view:AdminView='overview') => view==='overview' ? '#/baft-admin' : `#/baft-admin/${view}`;
export const adminTitle = (view:AdminView,english:boolean) => adminViews[view][english?0:1];
export const adminSidebar = (english:boolean) => ({label:english?'BaftAdmin navigation':'منوی BaftAdmin',groups:[{label:'BaftAdmin',links:(Object.keys(adminViews) as AdminView[]).map(view=>({href:adminHref(view),label:adminTitle(view,english),icon:adminViews[view][2]}))}]});
