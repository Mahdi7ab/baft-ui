# Baft components: RRG coverage

Reference: the local `RrgNgMaterial` development snapshot `a83c359`, including the public component exports, shared directives, and shell. These are independent Angular and React adapters using Baft tokens, not a dependency on RRG or a promise of drop-in API compatibility. Import from the existing adapter entry point and add `styles/components.css` after `styles/tokens.css` and the adapter base stylesheet. The earlier Colony components still use `styles/colony.css`.

| Source family | Baft public API / equivalent |
| --- | --- |
| Tabbar, stepbar, breadcrumb | `BaftTabs`, `BaftStepbar`, `BaftBreadcrumb` |
| Card, avatar, numeric badge | `BaftCard`, `BaftAvatar`, `BaftCountBadge`. For a labelled status rather than a count, use the existing `StatusBadge`. |
| Date/time pickers | `BaftDatePicker`, `BaftTimePicker`: native field groups, Jalali years 1200–1599, Gregorian date-only `YYYY-MM-DD` and 24-hour `HH:mm` model values. Clearing emits `null`. |
| Chip, multi-select, lookup / entity lookup | `BaftChip`, `BaftMultiSelect`, `BaftLookup`, `BaftEntityPicker`. Options and IDs come from the caller, not an entity service. |
| File upload | `BaftFileUpload`: local file selection, limits and previews; the application performs uploads and server-side validation. |
| Rich text | `BaftTextEditor`: HTML form value, allow-listed formatting and links; arbitrary HTML or embedded media is not a supported transfer format. |
| Notification, toast, notification outlet | `BaftNotification`, `BaftNotificationOutlet`, `BaftToastQueue`. Stacked application messages are distinct from the existing notification inbox. |
| Dialog, message box, busy indicator | `BaftDialog`, `BaftMessageBox`, `BaftBusyIndicator`. Use `ConfirmDialog` for the existing domain-specific confirmation preview. |
| Shell | `BaftAppShell`, `BaftLoadingBar`, `BaftSplash`: grouped navigation, account/notification slots, theme and responsive layout. The host owns routes and account actions. |
| Button, input, form field | Existing native controls and control sizes; `FormField.labelAction` in React and `[baftFieldAction]` projection in Angular add an action **outside** the always-visible label. |
| Input mask, formatting, resize observer | React: `BaftMaskedInput`, `useBaftElementSize`; Angular: `[baftInputMask]`, `(baftResize)`, standalone `baftNumber` and `baftTimestamp` pipes. Both adapters export `maskDigits`, `formatBaftNumber`, and `formatBaftTimestamp`. Masked models contain raw digit strings, preserving leading zeroes. |
| Grid, Excel | [Baft Data Grid](data-grid.md) and its export helpers were already available before this port. |

Names in the table are the React component names. In Angular, import the corresponding standalone classes from the Angular entry point (for example `BaftTabsComponent` and `BaftAppShellComponent`). For the dispatch scheduling example, see the workbench section «هماهنگی ارسال».

**Intentionally outside the component library:** Keycloak, authentication and 401 interceptors, account balances, remote version checks, application-specific API/metadata services, route policy, backend writes and Angular base classes. Baft also does not expose a pipe to mark arbitrary HTML as trusted. These are application concerns rather than reusable views.
