# Baft components: RRG coverage

Reference: the local `RrgNgMaterial` development snapshot `a83c359`, including the public component exports, shared directives, and shell. These are independent Angular and React adapters using Baft tokens, not a dependency on RRG or a promise of drop-in API compatibility. Import from the existing adapter entry point and add `styles/components.css` after `styles/tokens.css` and the adapter base stylesheet. The earlier Colony components still use `styles/colony.css`.

| Source family | Baft public API / equivalent |
| --- | --- |
| Tabbar, stepbar, breadcrumb | `BaftTabs`, `BaftStepbar`, `BaftBreadcrumb` |
| Card, avatar, numeric badge | `BaftCard`, `BaftAvatar`, `BaftCountBadge`. For a labelled status rather than a count, use the existing `StatusBadge`. |
| Date/time pickers | `BaftDatePicker`, `BaftTimePicker`, `BaftDateRangePicker`, `BaftDateTimePicker`: native field groups with inclusive `min` and `max`. Date views default to Jalali and can switch to Gregorian or civil Hijri without a calendar package; models use Gregorian `YYYY-MM-DD`, 24-hour `HH:mm`, ordered `{from, to}` dates, or local `YYYY-MM-DDTHH:mm` without a timezone. Clearing emits `null`. |
| Chip, multi-select, lookup / entity lookup | `BaftChip`, `BaftMultiSelect`, `BaftLookup`, `BaftEntityPicker`. Options and IDs come from the caller, not an entity service. |
| File upload | `BaftFileUpload`: local file selection, limits and previews; the application performs uploads and server-side validation. |
| Rich text | `BaftTextEditor`: HTML form value with allow-listed formatting, links, configurable toolbar order and labels, and simple tables with insert/delete operations for rows and columns. Image URLs and alternative text can be retained without loading remote previews; set `allowRemoteImages` only when the host intends to load them. Arbitrary embeds are not supported. |
| Notification, toast, notification outlet | `BaftNotification`, `BaftNotificationOutlet`, `BaftToastQueue`. Stacked application messages are distinct from the existing notification inbox. |
| Dialog, message box, busy indicator | `BaftDialog`, `BaftMessageBox`, `BaftBusyIndicator`. Use `ConfirmDialog` for the existing domain-specific confirmation preview. |
| Shell | `BaftAppShell`, `BaftThemeToggle`, `BaftLoadingBar`, `BaftSplash`: grouped navigation, account/notification slots, a Light/Dark/System selector and responsive layout. The shell resolves System from the OS; theme callbacks receive the selected preference (`light`, `dark`, or `system`), not the resolved theme. The host owns routes, account actions, and theme persistence. |
| Button, input, form field | Existing native controls and control sizes; `FormField.labelAction` in React and `[baftFieldAction]` projection in Angular add an action **outside** the always-visible label. |
| Input mask, formatting, resize observer | React: `BaftMaskedInput`, `useBaftElementSize`; Angular: `[baftInputMask]`, `(baftResize)`, standalone `baftNumber` and `baftTimestamp` pipes. Both adapters export `maskDigits`, `formatBaftNumber`, and `formatBaftTimestamp`. Use a text or telephone input for a mask. The model contains a raw digit string, preserving leading zeroes. |
| Pagination | `baftPageRange` formats a Persian page range from a zero-based page index. Existing Angular Material paginators can use the optional provider below. |
| Grid, Excel | [Baft Data Grid](data-grid.md) and its export helpers were already available before this port. |

Names in the table are the React component names. In Angular, import the corresponding standalone classes from the Angular entry point (for example `BaftTabsComponent` and `BaftAppShellComponent`). For the dispatch scheduling example, see the workbench section «هماهنگی ارسال».

## DateTimePicker locale and clearing

- **Locale:** In React, Angular, and Vue, `BaftDateTimePicker` defaults to Persian (`fa`). Set `locale="en"` on the picker for English built-in labels and option text. Translate any label you supply yourself. Locale is independent of the display `calendar`; neither changes the Gregorian `YYYY-MM-DDTHH:mm` model format.
- **Clearing:** Set `clearable` (a boolean, default `false`) to offer a localized **Clear date and time** button. Use `clearable` in React and Vue or `[clearable]="true"` in Angular. Clearing both parts sets the model to `null` and does not submit the form.
- **Form errors:** Use `error` to associate a message with each part and `firstControlId` to link to the picker from an error summary.
- **Native forms:** In React and Vue, named pickers submit the last valid committed value, not an unfinished edit. Angular uses the value of its bound form control.

## Optional Angular Material integration

The Baft Angular entry point and reference app do not require Angular Material or CDK. In a host app that already uses Angular Material:

- Use the standalone Baft controls on normal input, textarea, and select elements. Use `[invalid]` for Baft-managed validation. If the same element is marked `matInput` or `matNativeControl`, the host Material field owns validation ARIA and the outline. Use the Material field’s form control or error-state configuration there rather than reading a `materialInput` reference from Baft.
- For an existing Material paginator, provide the localized labels using the host’s `MatPaginatorIntl` token. The factory supplies a compatible value (including `changes`), not an instance of the Material class.

```ts
import { MatPaginatorIntl } from '@angular/material/paginator';
import { createBaftPaginatorIntl } from '../vendor/baft-ui/angular';

const providers = [{ provide: MatPaginatorIntl, useFactory: createBaftPaginatorIntl }];
```

**Intentionally outside the component library:** Keycloak, authentication and 401 interceptors, account balances, remote version checks, application-specific API/metadata services, route policy, backend writes and Angular base classes. Baft also does not expose a pipe to mark arbitrary HTML as trusted. These are application concerns rather than reusable views.
