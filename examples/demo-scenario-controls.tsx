import {Button, FormField, Select, type State} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {BaftSkeleton} from '../react/skeleton';
import {demoResetMessage, demoScenarios, demoStateTitles} from './demo-scenario';

type Outcome = keyof typeof demoScenarios;
const scenarioOptions = Object.entries(demoScenarios) as [Outcome, string][];

export function DemoScenarioControls({outcome, wasReset, onOutcomeChange, onStart, onReset}: {
  outcome: Outcome; wasReset: boolean; onOutcomeChange: (value: Outcome) => void;
  onStart: () => void; onReset: () => void;
}) {
  return <section className="ref-demo-scenario" aria-labelledby="demo-scenario-title">
    <div>
      <h2 id="demo-scenario-title">سناریوی دمو</h2>
      <p className="ref-lead" id="demo-scenario-hint">{wasReset ? demoResetMessage :
        'هر اجرا با بارگذاری شروع می‌شود. بازنشانی، تغییرات آزمایشی را پاک می‌کند.'}</p>
    </div>
    <form className="ref-demo-scenario-actions" aria-describedby="demo-scenario-hint" onSubmit={event => { event.preventDefault(); onStart(); }}>
      <FormField label="نتیجهٔ سناریو">
        {attrs => <Select {...attrs} name="demo-scenario" value={outcome} controlSize="lg" onChange={event => {
          const next = scenarioOptions.find(([value]) => value === event.target.value);
          if (next) onOutcomeChange(next[0]);
        }}>
          {scenarioOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>}
      </FormField>
      <Button type="submit" variant="secondary" size="lg"><RefIcon name="play" />اجرای سناریو</Button>
      <Button variant="ghost" size="lg" onClick={onReset}><RefIcon name="reset" />بازنشانی دمو</Button>
    </form>
  </section>;
}

const stateDescription = {
  loading: 'داده‌های آزمایشی در حال آماده‌سازی‌اند.',
  empty: 'فعلاً سفارشی برای پیگیری یا هماهنگی ارسال ندارید.',
  error: 'این خطا شبیه‌سازی شده است. با تلاش مجدد می‌توانید به سفارش‌های دمو برگردید.',
};

export function DemoDataState({state, onRecover}: {state: Exclude<State, 'ready'>; onRecover: () => void}) {
  return <section className="bf-state ref-demo-data-state" aria-labelledby="demo-state-title" data-state={state} aria-busy={state === 'loading'}>
    <h2 id="demo-state-title" className="ref-icon-label"><RefIcon name={state === 'error' ? 'warning' : state === 'loading' ? 'clock' : 'folder'} />{demoStateTitles[state]}</h2>
    <p className="ref-lead">{stateDescription[state]}</p>
    {state === 'loading' ? <BaftSkeleton /> :
      <Button variant="secondary" size="lg" onClick={onRecover}><RefIcon name={state === 'error' ? 'reset' : 'list'} />{state === 'error' ? 'تلاش مجدد' : 'نمایش سفارش‌های نمونه'}</Button>}
  </section>;
}
