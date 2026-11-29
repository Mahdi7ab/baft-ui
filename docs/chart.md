# BaftChart · نمودار داده

BaftChart draws **column, horizontal bar, line, area, pie, and donut** charts with SVG and CSS. It needs no chart library, browser canvas, or CDN asset. Open `#/docs/components/chart` in the reference app to try all six types and copy the React, Angular, or Vue 3 examples.

| Use | `type` | Data |
| --- | --- | --- |
| Compare categories | `column` (default), `bar` | One or more series, grouped side by side |
| Show a trend | `line`, `area` | One or more series; missing values break the line and fill |
| Show parts of a whole | `pie`, `donut` | Positive values from the first series only |

## Use the same data in each adapter

```ts
const categories = ['January', 'February', 'March'];
const series = [
  {label: 'Orders', values: [24, 32, 28]},
  {label: 'Dispatched', values: [18, null, 25]},
];
```

**React** — import `BaftChart` from the `react` entry, and load `styles/tokens.css` and `styles/chart.css` (or `styles/components.css`) once.

```tsx
<BaftChart label="Monthly orders" description="Units: orders" type="line"
  categories={categories} series={series} locale="en" dir="ltr" />
```

**Angular** — add `BaftChartComponent` from the `angular` entry to the standalone host's `imports`, expose the example data on the host, and load `styles/tokens.css` and `styles/chart.css` globally.

```html
<baft-chart label="Monthly orders" description="Units: orders" type="line"
  [categories]="categories" [series]="series" locale="en" dir="ltr" />
```

**Vue 3** — import `BaftChart` from the `vue` entry and load `styles/vue.css` once.

```vue
<BaftChart label="Monthly orders" description="Units: orders" type="line"
  :categories="categories" :series="series" locale="en" dir="ltr" />
```

## Data, reading order and theming

- Supply categories in display order. Each value is matched by index; extra values after the last category are ignored. `null`, `undefined`, `NaN`, and infinities are treated as missing. Zero and negative values are valid in Cartesian charts. Non-positive values in pie and donut charts remain in the data table but do not contribute to the shares.
- `locale` defaults to `fa`; use `en` (or a BCP 47 locale) for different number formatting. The supplied `label`, `description`, series names, and categories are not translated. `emptyMessage` overrides the built-in Persian or English message. Direction follows its container unless `dir` is set; RTL places the category or value origin on the right for Cartesian charts.
- Give a meaningful label, unit, and, when important, a short summary of the trend in `description`. The native **View data** disclosure is keyboard-operable and provides a table with exact values and headers; SVG marks do not create duplicate screen-reader stops.
- The chart inherits Baft's theme and palette. Set `--bf-chart-height` for the plot height and `--bf-chart-series-1` through `--bf-chart-series-6` for colors on a containing element if needed. Colors cycle after six entries. Use a manageable number of categories and series; long axis labels may be shortened visually but remain available in the table. Aggregate high-volume data before rendering.

**فارسی:** برای مقایسه از ستونی یا میله‌ای، برای روند از خطی یا مساحتی، و برای سهم از کل از دایره‌ای یا دونات استفاده کنید. همهٔ حالت‌ها بدون Chart.js اجرا می‌شوند. «مشاهدهٔ داده‌ها» جدول دقیق را بدون نیاز به تشخیص رنگ یا حرکت نشانگر باز می‌کند.
