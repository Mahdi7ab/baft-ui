# BaftChart · نمودار داده

BaftChart draws **column, horizontal bar, stacked column, stacked bar, line, step line, area, pie, and donut** charts with SVG and CSS. It needs no chart library, browser canvas, or CDN asset. Open `#/docs/components/chart` in the reference app to try all nine types and copy the React, Angular, or Vue 3 examples.

| Use | `type` | Data |
| --- | --- | --- |
| Compare categories | `column` (default), `bar` | One or more series, grouped side by side |
| Compare totals and contributions | `stacked-column`, `stacked-bar` | Series are stacked per category. Positive and negative values accumulate separately from zero. |
| Show a trend | `line`, `area`, `step` | One or more series; missing values break the line and fill. Step lines hold the previous value until the next category. |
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

## Point details, selection, and motion

All three settings are off by default and work independently:

- **`showTooltip`** displays the category, series, and formatted value on hover. Pie and donut points also show their share. With selection enabled, focus and touch selection can display these details too.
- **`interactive`** turns data marks into point buttons. Tab enters the chart at one point. Use the arrow keys to move between points, Home/End to reach the first/last point, and Enter/Space to select. In column, stacked column, line, step and area charts, horizontal arrows move between categories and vertical arrows move between series. In bar, stacked bar, pie and donut charts, arrows move through the points in data order. Missing points are skipped. Activating the same point again clears its selection; Escape while focused on a point clears the tooltip and selection. After the pointer leaves, a selected point stays highlighted. Hovering another point temporarily shows its details instead.
- **`animated`** fades in the plot on mount or a change of chart type and animates mark emphasis. It does not animate data updates or when the system requests reduced motion. Set `--ui-motion-duration-chart-reveal` on the chart or an ancestor to change the plot fade (default `360ms`), and `--ui-motion-duration-mark` for mark emphasis (default `140ms`). Neither token enables animation on its own.

Bind the point handler alongside the settings on the chart from the preceding examples:

| Framework | Settings and handler |
| --- | --- |
| React | `showTooltip interactive animated onPointClick={handlePoint}` |
| Angular | `[showTooltip]="true" [interactive]="true" [animated]="true" (pointClick)="handlePoint($event)"` |
| Vue | `show-tooltip interactive animated @point-click="handlePoint"` |

`handlePoint` receives a `BaftChartPoint` containing `categoryIndex`, `seriesIndex` (both zero-based), `category`, `series`, `value`, `formattedValue` and, for slices, the formatted `share`. It fires on activation, including a second activation that deselects a point, but not on hover or Escape. Keep the category and series arrays stable between renders; replacing the data resets the chart's current interaction.

Stacked charts retain each segment's original value in the data table and point event. If adding finite values overflows the numeric range, the chart displays an empty-state message. For a two-dimensional view of values, see `BaftHeatmap` at `#/docs/components/heatmap`.

## Data, reading order and theming

- Supply categories in display order. Each value is matched by index; extra values after the last category are ignored. `null`, `undefined`, `NaN`, and infinities are treated as missing. Zero and negative values are valid in Cartesian charts. Non-positive values in pie and donut charts remain in the data table but do not contribute to the shares.
- `locale` defaults to `fa`; use `en` (or a BCP 47 locale) for different number formatting. The supplied `label`, `description`, series names, and categories are not translated. `emptyMessage` overrides the built-in Persian or English message. Direction follows its container unless `dir` is set; RTL places the category or value origin on the right for Cartesian charts.
- Give a meaningful label, unit, and, when important, a short summary of the trend in `description`. The native **View data** disclosure is keyboard-operable and provides a table with exact values and headers; SVG marks do not create duplicate screen-reader stops unless point selection is enabled.
- The chart inherits Baft's theme and palette. Set `--bf-chart-height` for the plot height and `--bf-chart-series-1` through `--bf-chart-series-6` for colors on a containing element if needed. Colors cycle after six entries. Use a manageable number of categories and series; long axis labels may be shortened visually but remain available in the table. Aggregate high-volume data before rendering.

- In forced-colors mode the chart uses the system palette instead of custom series colors. Use **View data** to identify series and read exact values even when marks share a color.

**فارسی:** برای مقایسه از ستونی یا میله‌ای، برای روند از خطی یا مساحتی، و برای سهم از کل از دایره‌ای یا دونات استفاده کنید. همهٔ حالت‌ها بدون Chart.js اجرا می‌شوند. «مشاهدهٔ داده‌ها» جدول دقیق را بدون نیاز به تشخیص رنگ یا حرکت نشانگر باز می‌کند.
