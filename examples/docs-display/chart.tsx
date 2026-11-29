import {useState} from 'react';
import {BaftChart, FormField, Select, type BaftChartType} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/chart.css';

const categories = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'];
const series = [
  {label: 'ثبت‌شده', values: [24, 32, 28, 41, 36, 48]},
  {label: 'ارسال‌شده', values: [18, 23, 25, 31, 29, 42]},
];

export function ChartDemo() {
  const [type, setType] = useState<BaftChartType>('column');
  const radial = type === 'pie' || type === 'donut';
  return <div className="ref-docs-chart-example" lang="fa" data-example="chart">
    <FormField label="نوع نمودار">
      {({id}) => <Select id={id} value={type} onChange={event => setType(event.target.value as BaftChartType)}>
        <option value="column">ستونی</option>
        <option value="bar">میله‌ای افقی</option>
        <option value="line">خطی</option>
        <option value="area">مساحتی</option>
        <option value="pie">دایره‌ای</option>
        <option value="donut">دونات</option>
      </Select>}
    </FormField>
    <BaftChart label={radial ? 'سهم هر ماه از سفارش‌های ثبت‌شده' : 'سفارش‌های نیمهٔ اول سال'}
      description="دادهٔ آزمایشی · تعداد سفارش" categories={categories} series={series} type={type} />
  </div>;
}
