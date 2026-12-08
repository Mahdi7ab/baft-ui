import {useEffect, useState} from 'react';
import type {State} from '../react/primitives';

type Outcome = Exclude<State, 'loading'>;
export const demoScenarios = {
  ready: 'سفارش‌های نمونه',
  empty: 'بدون سفارش',
  error: 'خطای موقت',
} satisfies Record<Outcome, string>;

const loadDelay = 800;
type Run = {state: 'loading'; outcome: Outcome} | {state: Outcome; reset?: true};

export const demoStateTitles: Record<State, string> = {
  ready: 'سفارش‌های نمونه آماده‌اند',
  loading: 'در حال بارگذاری سفارش‌ها',
  empty: 'در این سناریو سفارشی وجود ندارد',
  error: 'بارگذاری سفارش‌ها ناموفق بود',
};
export const englishDemoStates: Record<State, string> = {
  ready: 'Sample orders are ready', loading: 'Loading orders', empty: 'No orders in this scenario', error: 'Could not load orders',
};
export const englishDemoReset = 'Orders, shipments, and notes were reset.';
export const demoResetMessage = 'سفارش‌ها، ارسال‌ها و یادداشت دمو به حالت اولیه برگشتند.';

export function useDemoScenario() {
  const [outcome, setOutcome] = useState<Outcome>('ready');
  const [run, setRun] = useState<Run>({state: 'ready'});
  useEffect(() => {
    if (run.state !== 'loading') return;
    const timer = setTimeout(() => {
      setRun(active => active === run ? {state: run.outcome} : active);
    }, loadDelay);
    return () => clearTimeout(timer);
  }, [run]);

  const wasReset = run.state !== 'loading' && run.reset === true;
  return {
    outcome, setOutcome, state: run.state, wasReset,
    englishAnnouncement: wasReset ? englishDemoReset : englishDemoStates[run.state],
    announcement: wasReset ? demoResetMessage : demoStateTitles[run.state],
    start: () => setRun({state: 'loading', outcome}),
    recover: () => {
      setOutcome('ready');
      setRun({state: 'loading', outcome: 'ready'});
    },
    reset: () => {
      setOutcome('ready');
      setRun({state: 'ready', reset: true});
    },
  };
}
