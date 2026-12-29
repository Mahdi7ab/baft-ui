import {useState} from 'react';
import {BaftChart, FormField, Select, type BaftChartPoint, type BaftChartType} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';
import '../../styles/chart.css';

const categories = ['Farvardin', 'Ordibehesht', 'Khordad', 'Tir', 'Mordad', 'Shahrivar'];
const series = [
  {label: 'Placed', values: [24, 32, 28, 41, 36, 48]},
  {label: 'Shipped', values: [18, 23, 25, 31, 29, 42]},
];
const stackedSeries = [
  {label: 'Shipped', values: [18, 23, 25, 31, 29, 42]},
  {label: 'Pending', values: [6, 9, 3, 10, 7, 6]},
];

export function ChartDemo() {
  const [type, setType] = useState<BaftChartType>('column');
  const [showTooltip, setShowTooltip] = useState(true);
  const [interactive, setInteractive] = useState(true);
  const [animated, setAnimated] = useState(true);
  const [lastPoint, setLastPoint] = useState<BaftChartPoint>();
  const radial = type === 'pie' || type === 'donut';
  const stacked = type === 'stacked-column' || type === 'stacked-bar';
  return <div className="ref-docs-chart-example" lang="en" dir="ltr" data-example="chart">
    <FormField label="Chart type">
      {({id}) => <Select id={id} value={type} onChange={event => { setType(event.target.value as BaftChartType); setLastPoint(undefined); }}>
        <option value="column">Column</option>
        <option value="bar">Horizontal bar</option>
        <option value="line">Line</option>
        <option value="area">Area</option>
        <option value="stacked-column">Stacked column</option>
        <option value="stacked-bar">Stacked horizontal bar</option>
        <option value="step">Step line</option>
        <option value="pie">Pie</option>
        <option value="donut">Donut</option>
      </Select>}
    </FormField>
    <fieldset className="ref-docs-chart-controls">
      <legend>Chart behavior</legend>
      <label><input type="checkbox" checked={showTooltip} onChange={event => setShowTooltip(event.target.checked)} /> Show tooltips</label>
      <label><input type="checkbox" checked={interactive} onChange={event => { setInteractive(event.target.checked); setLastPoint(undefined); }} /> Allow point selection</label>
      <label><input type="checkbox" checked={animated} onChange={event => setAnimated(event.target.checked)} /> Animate chart</label>
    </fieldset>
    <BaftChart label={radial ? 'Share of orders placed by month' : 'Orders in the first half of the Persian year'}
      locale="en-US" description="Sample data · Order count" categories={categories} series={stacked ? stackedSeries : series} type={type}
      showTooltip={showTooltip} interactive={interactive} animated={animated} onPointClick={setLastPoint} />
    <p className="ref-docs-chart-status" role="status">
      {lastPoint ? <>Last point activated: <bdi>{lastPoint.category} · {lastPoint.series}: {lastPoint.formattedValue}</bdi></>
        : interactive ? 'To select a point, tap or click it, or press Tab to focus it and then press Enter.' : 'Point selection is off.'}
    </p>
  </div>;
}
