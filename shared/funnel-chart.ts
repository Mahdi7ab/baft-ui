import {controlLocale} from './control-locale';

export interface BaftFunnelStage {label: string; value: number}

/** Stages represent nested populations and must be non-increasing. */
export function funnelModel(stages: readonly BaftFunnelStage[] | null | undefined, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const percent = new Intl.NumberFormat(format.resolvedOptions().locale, {style: 'percent', maximumFractionDigits: 1});
  const text = fa
    ? {empty: 'داده‌ای برای نمایش وجود ندارد.', invalid: 'مراحل قیف معتبر نیستند.', share: 'از مرحلهٔ آغاز', previous: 'از مرحلهٔ قبل'}
    : {empty: 'No data to display.', invalid: 'The funnel stages are invalid.', share: 'Of first stage', previous: 'From previous stage'};
  if (!stages?.length) return {text, error: text.empty, rows: []};
  let previous = Infinity;
  for (const stage of stages) {
    if (!stage || typeof stage.label !== 'string' || !stage.label.trim() || !Number.isFinite(stage.value) ||
      stage.value < 0 || stage.value > previous) return {text, error: text.invalid, rows: []};
    previous = stage.value;
  }
  const first = stages[0].value;
  return {text, error: null, rows: stages.map((stage, index) => {
    const share = first ? stage.value / first : 0;
    const prior = index ? stages[index - 1].value : null;
    return {label: stage.label, value: format.format(stage.value), width: share * 100,
      share: first ? percent.format(share) : '—',
      previous: prior === null ? null : prior ? percent.format(stage.value / prior) : '—'};
  })};
}
