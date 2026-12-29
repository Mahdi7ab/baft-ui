import {useState} from 'react';
import {BaftChart, FormField, Select, type BaftChartPoint, type BaftChartType} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/chart.css';

const categories = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'];
const series = [
  {label: 'ثبت‌شده', values: [24, 32, 28, 41, 36, 48]},
  {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},
];
const stackedSeries = [
  {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},
  {label: 'در انتظار ارسال', values: [6, 9, 3, 10, 7, 6]},
];

export function ChartDemo() {
  const [type, setType] = useState<BaftChartType>('column');
  const [showTooltip, setShowTooltip] = useState(true);
  const [interactive, setInteractive] = useState(true);
  const [animated, setAnimated] = useState(true);
  const [lastPoint, setLastPoint] = useState<BaftChartPoint>();
  const radial = type === 'pie' || type === 'donut';
  const stacked = type === 'stacked-column' || type === 'stacked-bar';
  return <div className="ref-docs-chart-example" lang="fa" data-example="chart">
    <FormField label="نوع نمودار">
      {({id}) => <Select id={id} value={type} onChange={event => { setType(event.target.value as BaftChartType); setLastPoint(undefined); }}>
        <option value="column">ستونی</option>
        <option value="bar">میله‌ای افقی</option>
        <option value="line">خطی</option>
        <option value="area">مساحتی</option>
        <option value="stacked-column">ستونی انباشته</option>
        <option value="stacked-bar">میله‌ای افقی انباشته</option>
        <option value="step">خطی پله‌ای</option>
        <option value="pie">دایره‌ای</option>
        <option value="donut">دونات</option>
      </Select>}
    </FormField>
    <fieldset className="ref-docs-chart-controls">
      <legend>رفتار نمودار</legend>
      <label><input type="checkbox" checked={showTooltip} onChange={event => setShowTooltip(event.target.checked)} /> نمایش جزئیات با نشانگر</label>
      <label><input type="checkbox" checked={interactive} onChange={event => { setInteractive(event.target.checked); setLastPoint(undefined); }} /> انتخاب نقطه</label>
      <label><input type="checkbox" checked={animated} onChange={event => setAnimated(event.target.checked)} /> انیمیشن</label>
    </fieldset>
    <BaftChart label={radial ? 'سهم هر ماه از سفارش‌های ثبت‌شده' : 'سفارش‌های نیمهٔ اول سال'}
      description="دادهٔ آزمایشی · تعداد سفارش" categories={categories} series={stacked ? stackedSeries : series} type={type}
      showTooltip={showTooltip} interactive={interactive} animated={animated} onPointClick={setLastPoint} />
    <p className="ref-docs-chart-status" role="status">
      {lastPoint ? <>آخرین نقطهٔ فعال‌شده: <bdi>{lastPoint.category} · {lastPoint.series}: {lastPoint.formattedValue}</bdi></>
        : interactive ? 'برای انتخاب لمس یا کلیک کنید، یا با Tab به نقطه بروید و Enter بزنید.' : 'انتخاب نقطه خاموش است.'}
    </p>
  </div>;
}
