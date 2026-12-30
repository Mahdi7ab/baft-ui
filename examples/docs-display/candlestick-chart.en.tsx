import {BaftCandlestickChart, type BaftCandle} from '../../react';
import '../../styles/tokens.css';
import '../../styles/candlestick-chart.css';

const values: readonly BaftCandle[] = [
  {
    "date": "2026-05-18",
    "open": 100,
    "high": 112,
    "low": 97,
    "close": 108
  },
  {
    "date": "2026-05-19",
    "open": 108,
    "high": 115,
    "low": 101,
    "close": 104
  },
  {
    "date": "2026-05-20",
    "open": 104,
    "high": 110,
    "low": 100,
    "close": 109
  }
];
export default function CandlestickExample() {
  return <BaftCandlestickChart label="Daily prices" locale="en" dir="ltr" values={values}/>;
}
