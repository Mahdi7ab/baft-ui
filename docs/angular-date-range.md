# Date ranges in Angular

`BaftDateRangePicker` is one Angular Forms control. Add `showCalendar` to replace the six year/month/day selects with **two calendar buttons**, one per endpoint. There are no hidden copies of the old fields. Each button opens the same day grid as `BaftDatePicker`, including its month and year navigation. Omit `showCalendar` or bind `[showCalendar]="false"` to keep the original selects.

In the day grid, use the arrow keys to move by day or week, Home/End to move to the beginning/end of the week, Page Up/Down to move by month, and Shift+Page Up/Down to move by year. Movement stays within the configured bounds and keeps the day when the destination month allows it. Enter or Space selects the focused day.

## Reactive Forms example

Import from your checkout's public `angular` entry. Load `styles/tokens.css` and `styles/calendar.css` globally. The live demos also use `styles/angular-controls.css` for their surrounding settings and buttons.

```ts
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {BaftDateRangePicker, type BaftDateRange} from '../vendor/baft-ui/angular';

@Component({
  selector: 'app-report-range',
  standalone: true,
  imports: [ReactiveFormsModule, BaftDateRangePicker],
  template: `
    <div lang="en" dir="ltr">
      <baft-date-range-picker showCalendar clearable locale="en"
        label="Report period" firstControlId="report-start"
        calendar="jalali" presentation="responsive"
        min="2025-03-20" max="2025-04-30" [formControl]="range"
        [error]="range.invalid && range.touched ? 'Choose both dates within the reporting period.' : undefined" />
      <button type="button" (click)="range.reset()">Reset</button>
    </div>
  `,
})
export class ReportRangeComponent {
  readonly range = new FormControl<BaftDateRange | null>(
    {from: '2025-03-21', to: '2025-03-25'}, Validators.required,
  );
}
```

For Persian, use `lang="fa" dir="rtl"` on the container, omit `locale` and supply Persian label and error text. Direction comes from the surrounding layout, not the calendar system.

## Inputs

| Input | Default | Behavior |
| --- | --- | --- |
| `showCalendar` | `false` | Boolean opt-in for both calendars. Switching views does not emit a value. |
| `presentation` | `'responsive'` | With calendars enabled, choose a modal at viewport widths **≤ 600 CSS px**, otherwise a dropdown, each time a calendar opens. `'auto'` is a range-only alias for `'responsive'`. Force `'modal'`, `'dropdown'` or `'inline'` to override. Without Popover support the dropdown opens inline. |
| `calendar` | `'jalali'` | Display both dates in `'jalali'`, `'gregorian'` or `'islamic-civil'` (tabular, not moon sighting). The model and bounds stay Gregorian. |
| `locale` | Persian (`'fa'`) | `'en'` switches labels, month names and digits to English. |
| `label` | Localized date range title | Legend for the entire range. Each calendar has its own localized start or end label. |
| `firstControlId` | Unset | Assign a unique ID to the start calendar button or, in legacy mode, the start year select. Use it as the host's focus target. |
| `min`, `max` | Unset | Inclusive Gregorian `YYYY-MM-DD` strings. `null` or `undefined` removes a bound. |
| `clearable` | `false` | Adds one localized clear button for the entire range, including a partial selection. |
| `disabled` | `false` | Blocks user interaction. With Reactive Forms, use `range.disable()` / `range.enable()` to also control the form state. |
| `error` | Unset | Shows a single host-supplied message, linked to both buttons or all legacy selects with `aria-describedby`. Does not itself add a Forms validation error. |

Use the public `BaftDatePickerPresentation` type for shared settings (`'responsive'`, `'modal'`, `'dropdown'`, `'inline'`). The range input also accepts the literal `'auto'`; the shared type is unchanged.

## Model and validation

- The model is `BaftDateRange | null`: `{from: 'YYYY-MM-DD', to: 'YYYY-MM-DD'}` with **Gregorian civil dates**, no times or offsets. Both endpoints are inclusive; a same-day range is valid. All displays use Baft's supported window of Jalali years 1200–1599.
- Choose either end first. A lone endpoint is a local draft, not a partial Forms value. The other calendar initially focuses that date without selecting it. The start cannot exceed the end, and the end cannot precede the start. A completed edit commits the pair once; clearing emits `null`.
- External writes, resets and changes to bounds or display calendar discard drafts. Changing the display calendar re-renders committed dates without converting the model. Invalid external values are not reordered, clamped or written back. The two controls remain available for correction when the bounds are valid.
- Empty is valid by default; add `Validators.required` when a complete range is mandatory. The picker returns `dateRange` for malformed, incomplete, unsupported or reversed nonempty ranges, `min` or `max` for out-of-bounds endpoints, and `calendarBounds` for malformed or reversed bounds. Invalid bounds disable date selection. Provide localized error text via `error`; the picker sets `aria-invalid` for its own validation errors or a supplied message.

## Keyboard and focus

| Key | Action |
| --- | --- |
| Tab / Shift+Tab | Move between the start and end buttons when closed. In a panel, the month, year and active day are keyboard reachable. Tabbing out of a nonmodal calendar closes it; focus stays inside a modal until dismissed. |
| Enter / Space | Open a calendar or select the focused day. Selection returns focus to the button that opened it. |
| Left / Right | Move one day in the visual direction. Right advances in LTR; Left advances in RTL. |
| Up / Down | Move back / forward seven days. Arrows cross months and years and stop at the allowed limits. |
| Escape | Close without committing the focused day and return focus to the trigger. |

Only the active day is in the grid's tab order. `aria-pressed` marks the selected day, not the day reached by navigation. Moving focus between endpoints does not mark the range touched; leaving the group does.

## Verification

Run `npx tsx --test tests/angular-date-range.test.tsx` with Chrome or Chromium available (`CHROME_BIN` if needed). The test compiles a strict Forms host in a temporary directory and covers both views, focus, bounds, drafts, write-back and clearing. With the docs already built, run `npx playwright test tests/cross-browser/angular-date-picker.spec.ts tests/cross-browser/angular-date-range.spec.ts -g "Angular date range"` for the English and Persian Angular demos at `#/docs/components/date-range-picker`.
