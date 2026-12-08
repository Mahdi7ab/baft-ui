import {Button, FormField, Select, type State} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {BaftSkeleton} from '../react/skeleton';
import {englishDemoReset, englishDemoStates, demoResetMessage, demoScenarios, demoStateTitles} from './demo-scenario';

type Outcome = keyof typeof demoScenarios;
const scenarioOptions = Object.entries(demoScenarios) as [Outcome, string][];

export function DemoScenarioControls({english = false, outcome, wasReset, onOutcomeChange, onStart, onReset}: {
  english?: boolean; outcome: Outcome; wasReset: boolean; onOutcomeChange: (value: Outcome) => void;
  onStart: () => void; onReset: () => void;
}) {
  const t = (en: string, fa: string) => english ? en : fa;
  return <section className="ref-demo-scenario" aria-labelledby="demo-scenario-title">
    <div>
      <h2 id="demo-scenario-title">{t('Demo scenario', 'سناریوی دمو')}</h2>
      <p className="ref-lead" id="demo-scenario-hint">{wasReset ? t(englishDemoReset, demoResetMessage) :
        t('Simulate a result or reset changes to the demo data.', 'هر اجرا با بارگذاری شروع می‌شود. بازنشانی، تغییرات آزمایشی را پاک می‌کند.')}</p>
    </div>
    <form className="ref-demo-scenario-actions" aria-describedby="demo-scenario-hint" onSubmit={event => { event.preventDefault(); onStart(); }}>
      <FormField label={t('Scenario result', 'نتیجهٔ سناریو')}>
        {attrs => <Select {...attrs} name="demo-scenario" value={outcome} controlSize="lg" onChange={event => {
          const next = scenarioOptions.find(([value]) => value === event.target.value);
          if (next) onOutcomeChange(next[0]);
        }}>
          {scenarioOptions.map(([value, label]) => <option key={value} value={value}>{english ? {ready: 'Sample orders', empty: 'No orders', error: 'Temporary error'}[value] : label}</option>)}
        </Select>}
      </FormField>
      <Button type="submit" variant="secondary" size="lg"><RefIcon name="play" />{t('Run scenario', 'اجرای سناریو')}</Button>
      <Button variant="ghost" size="lg" onClick={onReset}><RefIcon name="reset" />{t('Reset demo', 'بازنشانی دمو')}</Button>
    </form>
  </section>;
}

const stateDescription = {
  loading: 'داده‌های آزمایشی در حال آماده‌سازی‌اند.',
  empty: 'فعلاً سفارشی برای پیگیری یا هماهنگی ارسال ندارید.',
  error: 'این خطا شبیه‌سازی شده است. با تلاش مجدد می‌توانید به سفارش‌های دمو برگردید.',
};

export function DemoDataState({english = false, state, onRecover}: {english?: boolean; state: Exclude<State, 'ready'>; onRecover: () => void}) {
  const t = (en: string, fa: string) => english ? en : fa;
  return <section className="bf-state ref-demo-data-state" aria-labelledby="demo-state-title" data-state={state} aria-busy={state === 'loading'}>
    <h2 id="demo-state-title" className="ref-icon-label"><RefIcon name={state === 'error' ? 'warning' : state === 'loading' ? 'clock' : 'folder'} />{english ? englishDemoStates[state] : demoStateTitles[state]}</h2>
    <p className="ref-lead">{english ? {loading: 'Preparing sample data.', empty: 'There are no orders to track or ship.', error: 'This simulated error can be retried.'}[state] : stateDescription[state]}</p>
    {state === 'loading' ? <BaftSkeleton /> :
      <Button variant="secondary" size="lg" onClick={onRecover}><RefIcon name={state === 'error' ? 'reset' : 'list'} />{state === 'error' ? t('Retry', 'تلاش مجدد') : t('Show sample orders', 'نمایش سفارش‌های نمونه')}</Button>}
  </section>;
}
