import {ChangeDetectionStrategy, Component, computed, inject, input, signal} from '@angular/core';
import {BaftChartComponent, UiButtonComponent, UiStatCardComponent} from '../../angular';
import {AdminLedgerComponent} from './ledger/ledger.component';
import {AdminPeopleComponent} from './people/people.component';
import {AdminValidationComponent} from './validation/validation.component';
import {adminHref, type AdminView} from './navigation';
import {AdminStore, type ActivityKind} from './store';

const activityNames:Record<ActivityKind,readonly [string,string]> = {
  customer:['Sample customer registered','مشتری نمونه ثبت شد'], verification:['Demo match accepted','تطابق نمایشی ثبت شد'],
  destination:['Sample destination saved','مقصد نمونه ذخیره شد'], transfer:['Simulated transfer recorded','حوالهٔ نمایشی ثبت شد'],
  resolution:['Difference resolved','مغایرت رسیدگی شد'], reset:['Sample data restored','داده‌های نمونه بازنشانی شدند'],
};
@Component({selector:'baft-admin-workspace', providers:[AdminStore],changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[BaftChartComponent,UiButtonComponent,UiStatCardComponent,AdminLedgerComponent,AdminPeopleComponent,AdminValidationComponent],
  templateUrl:'./workspace.component.html',styleUrl:'./workspace.component.css'})
export class AdminWorkspaceComponent {
  readonly view=input<AdminView>('overview'); readonly english=input(true);
  protected readonly store=inject(AdminStore);
  protected readonly href=adminHref;
  protected readonly recentLimit=signal(3);
  protected readonly notice=signal(false);
  protected readonly pending=computed(()=>this.store.transactions().filter(row=>row.status==='review'));
  protected readonly total=computed(()=>this.store.transactions().reduce((sum,row)=>sum+BigInt(row.minorUnits),0n));
  protected readonly days=computed(()=>{
    const days=new Map<string,{count:number;sum:bigint}>();
    for (const row of this.store.transactions()) {const day=days.get(row.date) ?? {count:0,sum:0n}; day.count++; day.sum+=BigInt(row.minorUnits); days.set(row.date,day);}
    return [...days].sort(([a],[b])=>a.localeCompare(b)).slice(-7);
  });
  protected readonly labels=computed(()=>this.days().map(([date])=>date));
  protected readonly counts=computed(()=>[{label:this.t('Transfers','حواله‌ها'),values:this.days().map(([,d])=>d.count)}]);
  protected readonly amounts=computed(()=>{
    const peak=this.days().reduce((max,[,d])=>d.sum>max?d.sum:max,1n);
    // Only the bounded display percentage is a Number. Exact daily totals remain strings/integers.
    return [{label:this.t('% of busiest day by value','درصد نسبت به بیشترین مبلغ روزانه'),values:this.days().map(([,d])=>Number(d.sum*100n/peak))}];
  });
  protected money(value:bigint|string){return BigInt(value).toLocaleString(this.english()?'en':'fa');}
  protected eventLabel(kind:ActivityKind){return activityNames[kind][this.english()?0:1];}
  protected t(en:string,fa:string){return this.english()?en:fa;}
  protected track(id:string){this.store.tracking.set(id);}
  protected reset(){this.store.reset();this.recentLimit.set(3);this.notice.set(true);}
}
