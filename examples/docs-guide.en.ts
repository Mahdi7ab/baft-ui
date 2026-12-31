import type {CatalogComponent} from './component-catalog';

export const englishGuides = {
  'page-outline': {usage: 'Link to headings on the current page. Supply the current section ID from the host application.', accessibility: 'Native links support keyboard navigation. The current section uses aria-current and nested lists preserve heading depth.'},
  'range-band-chart': {usage: 'Show lower and upper bounds and an optional value for each period. Set both bounds to null for missing periods.', accessibility: 'An expandable table provides exact values. Missing periods are never connected.'},
  'dumbbell-chart': {usage: 'Compare two values per category on a shared scale. Missing values remain visible in the text.', accessibility: 'Each value has a text label. The two markers have different shapes.'},
  'notification-inbox': {usage: 'Show a persistent notification list. Handle read changes in the host and supply the updated items.', accessibility: 'Filter buttons expose their pressed state. Removing a read item from the unread view returns focus to the filter.'},
  'slope-chart': {usage: 'Compare two periods on a shared scale. Missing observations are never connected.', accessibility: 'A readable table provides each value. Line patterns and colors distinguish the series.'},
  'sync-status': {usage: 'Show synchronization state and optionally mark data stale after a supplied age. The host owns retries and the reference clock.', accessibility: 'Text and symbols identify the state. Optional announcements report changes. An unavailable retry action leaves the Tab order while retaining existing focus.'},
  'color-contrast': {usage: 'Check two opaque hex colors against WCAG contrast thresholds for normal and large text.', accessibility: 'AA and AAA results use text and symbols. The decorative color sample is accompanied by text identifying both colors.'},
  'lollipop-chart': {usage: 'Compare signed values using dots and stems on a zero-inclusive scale. The chart preserves input order.', accessibility: 'Each label, value and scale is available as text. The graphic is decorative.'},
  'duration-display': {usage: 'Display elapsed seconds as a clock or readable localized units. Invalid durations are shown as unavailable.', accessibility: 'Clock values include a readable unit description for screen readers and valid durations expose a machine-readable time.'},
  'metric-change': {usage: 'Compare a metric with its baseline. Choose whether higher or lower values are desirable. A zero baseline has no percentage change.', accessibility: 'An arrow and readable text identify the direction. Color also indicates whether the change is desirable.'},
  'text-highlight': {usage: 'Highlight search matches while preserving the original text. Persian matches support common letter, digit and spacing variants.', accessibility: 'Native mark elements identify matches while preserving the reading order.'},
  'bulk-action-bar': {usage: 'Show the selected record count and available bulk actions. The host owns selection and performs the requested actions.', accessibility: 'The count is announced in a status region. The active button retains focus after selection is cleared, and disabled actions leave the Tab order.'},
  'copy-field': {usage: 'Display a read-only value with a copy action. If clipboard access fails, the value is selected for manual copying.', accessibility: 'The input has a visible label. Copy results are announced in a status region, and manual copying remains available.'},
  'image-compare': {usage: 'Compare two aligned images with a draggable divider or the position slider.', accessibility: 'Both images have alternative text. The labeled native slider supports keyboard controls and announces the percentage of the first image.'},
  'image-gallery': {usage: 'Browse images using thumbnails or open the selected image in a modal preview.', accessibility: 'Each thumbnail has a descriptive name. Arrow keys follow the reading direction, and Escape closes the preview and restores focus.'},
  'empty-state': {usage: 'Explain why a section has no content and offer a relevant next action.', accessibility: 'The title is a heading. Actions use native buttons or links, and the decorative icon is hidden from assistive technology.'},
  'relative-time': {usage: 'Show the age of an event alongside its exact timestamp. Supply a shared reference time in milliseconds for consistent rendering.', accessibility: 'The semantic time element includes an ISO timestamp. The absolute date is available to assistive technology.'},
  'expandable-text': {usage: 'Show a short plain-text preview with an option to read the full content. The limit counts whitespace-separated words.', accessibility: 'The native button reports its expanded state and identifies the content it controls.'},
  'weekday-picker': {usage: 'Choose the ISO weekdays for a recurring schedule. Values are emitted in Monday-to-Sunday order.', accessibility: 'Each day has a native checkbox. The optional actions select all days or clear the selection.'},
  'duration-picker': {usage: 'Choose an elapsed duration from the allowed seconds. The form submits the number of seconds.', accessibility: 'The native select has a visible label. Unavailable values and invalid options are described in text.'},
  'date-range-presets': {usage: 'Choose a reporting period and use its preset ID or inclusive Gregorian date range.', accessibility: 'Each option shows its dates. Options outside the allowed bounds are disabled and identified in text.'},
  'time-zone-picker': {usage: 'Choose a time-zone ID from the allowed list. The form stores the ID.', accessibility: 'The native select groups zones by region. When offsets are shown, the reference time is described.'},
  'password-requirements': {usage: 'Show password requirements as a person types. Enforce the policy again on the server.', accessibility: 'Each requirement has a text status and symbol. Associate the guide with the password input using describedBy.'},
  'availability-picker': {usage: 'Group available appointment times by day and keep the selected ID in the form.', accessibility: 'The radio group has a label and supports arrow keys. Disabled times and unavailable selections are identified.'},
  'pivot-table': {usage: 'Group long-form records by row and column. Totals use the original records.', accessibility: 'The table has row and column headers. A wide table can be scrolled with the keyboard.'},
  'diverging-bar-chart': {usage: 'Compare positive and negative values around zero on a symmetric scale.', accessibility: 'Every bar has a text label and signed value. The scale and sign legend are also provided as text.'},
  'cohort-table': {usage: 'Compare retained counts and percentages against each original cohort size.', accessibility: 'The table identifies rows and periods, and distinguishes unobserved periods from zero retention.'},
  'bump-chart': {usage: 'Track changes in rank across periods. Rank 1 is highest.', accessibility: 'Line patterns distinguish series. An expandable table provides every rank and missing value.'},
  'tree-select': {usage: 'Select a leaf from a searchable hierarchy. The selected path appears in the summary.', accessibility: 'Use Tab and Enter to open the disclosure. Arrow keys navigate the tree and Escape returns focus to the summary.'},
  'filter-builder': {usage: 'Build conditions using fields and their supported operators. Handle the expression when it is applied.', accessibility: 'Each condition has labeled native controls. Adding or removing a condition moves focus to the next condition or the Add button.'},
  'schedule-calendar': {usage: 'Browse a calendar month and view the selected day’s events.', accessibility: 'Use arrow keys to move between days. Month and date changes are controlled by the host.'},
  'command-palette': {usage: 'Open a searchable list of commands and handle the selected ID.', accessibility: 'The native modal traps focus. Arrow keys move through results and Escape requests closing.'},
  'radar-chart': {usage: 'Compare series across metrics on a shared zero-based scale.', accessibility: 'Numbered axes and distinct line styles identify the series. Open the table for exact values.'},
  'sankey-chart': {usage: 'Show weighted flows between sources and targets. Zero-value links are omitted.', accessibility: 'The scroll region supports keyboard navigation. Open the data table for all positive links.'},
  'candlestick-chart': {usage: 'Show daily open, high, low and close prices. Dates are sorted chronologically.', accessibility: 'Open the data table for exact prices. The chart can be scrolled with a keyboard.'},
  'org-chart': {usage: 'Show reporting relationships using nested members. Enable selection to request a member ID.', accessibility: 'Native disclosures expand direct reports. Selectable cards are keyboard-operable buttons.'},
  'treemap': {usage: 'Show hierarchical values as proportional areas. Group values are calculated from their children.', accessibility: 'Open the data table for names, values and shares, including small tiles.'},
  'agenda': {usage: 'Group scheduled events by civil date and time. Enable selection to request an event ID from the host.', accessibility: 'Events use native buttons when selectable. The selected event is announced as pressed.'},
  'checklist': {usage: 'Show a controlled list of tasks with optional select all. Update checked IDs when a change is requested.', accessibility: 'Native checkboxes support keyboard navigation and announce the mixed selection state.'},
  'gauge-chart': {usage: 'Display a value on a bounded scale with an optional target marker. Values and targets must be within the range.', accessibility: 'The value, target and range are also presented as text. The dial is decorative.'},
  'kanban-board': {usage: 'Show cards in workflow columns. Update the card data in your app when it receives a move request.', accessibility: 'Each card has a labeled move selector for keyboard use. Move requests are announced to assistive technology.'},
  'calendar-heatmap': {usage: 'Display daily activity for a Gregorian year. Missing days are distinct from days with a value of zero.', accessibility: 'The calendar can be scrolled with a keyboard. Open the daily data table for dates and values.'},
  'pareto-chart': {usage: 'Compare categories by value and cumulative share. Categories are sorted from largest to smallest.', accessibility: 'Open the data table to read each value and cumulative share. The chart scrolls with the keyboard on narrow screens.'},
  'gantt-chart': {usage: 'Show task schedules and progress. Dates use inclusive Gregorian YYYY-MM-DD values.', accessibility: 'Each task lists its name, dates and progress as text.'},
  'search-input': {usage: 'Bind a search query to local or server-side results.', accessibility: 'The clear button and Escape return focus to the labeled search field.'},
  'rating-distribution': {usage: 'Show the average and the count of each rating, with optional filtering.', accessibility: 'Counts and percentages are available as text. Filter buttons expose their pressed state.'},
  'scatter-plot': {usage: 'Show the relationship between two numeric variables.', accessibility: 'Open the data table to read each point and its coordinates.'},
  'comparison-table': {usage: 'Compare features across multiple options.', accessibility: 'Row and column headers identify each value. The scroll area is keyboard accessible.'},
  'histogram-chart': {usage: 'Show the frequency of finite samples in equal-width bins.', accessibility: 'Open the data table to read the bounds and count for every bin.'},
  'box-plot': {usage: 'Display an ordered five-number summary and optional outliers.', accessibility: 'Whiskers, quartiles, median and outliers are also listed in text.'},
  'funnel-chart': {usage: 'Compare nested conversion stages with non-negative, non-increasing counts.', accessibility: 'Each stage exposes its value, share of the first stage and conversion from the previous stage in text.'},
  'bullet-chart': {usage: 'Compare an actual value with a target on a shared scale. Out-of-scale values are marked in text.', accessibility: 'Actual, target, scale and quality bands are available as text.'},
  'range-slider': {usage: 'Choose a lower and upper numeric bound on a shared step grid.', accessibility: 'Each native slider has its own label and value. The handles cannot cross.'},
  'waterfall-chart': {usage: 'Show cumulative changes and absolute totals, such as stock received and shipped.', accessibility: 'Each row includes its change type, value and running balance in text. Color is supplementary.'},
  'date-calendar': {usage: 'Choose a date in an always-visible calendar. Values and limits use Gregorian YYYY-MM-DD.', accessibility: 'Select a month or year with the labeled controls. Use arrow keys to move between days and Enter to select.'},
  'action-bar': {usage: 'Show related actions as buttons that wrap on narrow screens. The host handles each action ID.', accessibility: 'Buttons support Tab, Enter and Space. Busy actions prevent repeated activation.'},
  'file-list': {usage: 'Display host-managed file upload states. The host owns transfers and handles retry and remove requests.', accessibility: 'Each file has a text status and native progress indicator. Action names include the file name.'},
  'avatar-group': {usage: 'Show a compact group of people and open the remaining member names when needed.', accessibility: 'Each avatar has a name. The native disclosure for additional members supports keyboard navigation.'},
  'password-input': {usage: 'Enter a password with an optional visibility control. Set autocomplete to current-password or new-password for the appropriate browser autofill behavior.', accessibility: 'The label stays visible. The show and hide button has a name that includes the field label. Hints and errors are associated with the input.'},
  'diff-viewer': {usage: 'Compare two plain-text values by line. The viewer reports added and removed lines and limits the displayed input for large texts.', accessibility: 'A named, keyboard-scrollable table includes line numbers and text labels for each change. Color is supplementary.'},
  'inline-edit': {usage: 'Edit a short value in place. The host owns the saved value and updates it after a successful synchronous or asynchronous save.', accessibility: 'The edit button names the field. Enter saves and Escape cancels. Errors are announced and the draft remains available for retry.'},
  'action-menu': {usage: 'Group actions for an item behind a menu button. Handle the selected action ID in the host.', accessibility: 'Use arrow keys, Home and End to move between enabled actions. Type to find an action. Tab moves onward and Escape returns focus to the button.'},
  'transfer-list': {usage: 'Move multiple options between two lists, such as team membership. Search limits bulk selection and moves to visible items.', accessibility: 'Each list has a search field and native checkboxes. After moving items, focus returns to the source search and the result is announced.'},
  'filter-bar': {usage: 'Show applied filters so people can remove one or clear them all. The host manages filter state.', accessibility: 'Each remove button names its filter. After removal, focus moves to the next control or the filter region.'},
  combobox: {usage: 'Enter text with searchable suggestions. People can also keep a custom value.', accessibility: 'Use Up and Down to review enabled suggestions. Enter selects and Escape closes the list. Focus stays in the input.'},
  popover: {usage: 'Open a short contextual panel from a button. The panel can contain interactive controls.', accessibility: 'Focus moves into the panel on open. Escape and Close return focus to the trigger. Moving focus or clicking outside closes the panel.'},
  carousel: {usage: 'Let people browse related slides manually. Make each slide understandable on its own.', accessibility: 'Use the previous and next buttons or the arrow keys in the navigation. Home and End go to the first and last slides. The current slide is announced.'},
  drawer: {usage: 'Open related details and actions in a panel at the edge of the screen. Mount the drawer to open it.', accessibility: 'Give the drawer a clear title. Focus stays inside while it is open and returns to the opener on close. Escape requests dismissal.'},
  'pin-input': {usage: 'Enter a numeric one-time code. Leading zeroes are preserved, and Persian and Arabic digits are normalized.', accessibility: 'The native input has a label and a length hint and supports one-time-code autofill.'},
  'color-picker': {usage: 'Choose a brand color from a palette or the browser color picker. Values use #RRGGBB notation.', accessibility: 'Each swatch shows its hex value and exposes a text name and selected state. The selected value is also visible in the input.'},
  sparkline: {usage: 'Show a compact trend alongside a metric. Missing values break the line.', accessibility: 'A text summary provides the minimum, maximum and overall direction.'},
  'copy-button': {usage: 'Copy a short text value to the clipboard. If access fails, select the text field for manual copying.', accessibility: 'The button supports keyboard activation and announces the result. The fallback field selects its text on focus.'},
  'number-stepper': {usage: 'Adjust a controlled numeric value in fixed increments.', accessibility: 'Named buttons support keyboard use and indicate bounds. The updated value is announced.'},
  "code-block": {usage: "Display a readable code snippet with optional copying and line wrapping.", accessibility: "The buttons have accessible names and copy results are announced. The code area is keyboard-scrollable."},
  "split-pane": {usage: "Use a split pane for two adjacent regions whose relative sizes the user can adjust.", accessibility: "The separator accepts focus. Arrow keys, Home and End adjust its value, and Shift increases the step size."},
  "tree-view": {usage: "Browse hierarchical structures such as folders. Each node ID must be unique across the tree. Disabling a branch also disables its descendants.", accessibility: "Tab enters the tree. Use arrow keys to move through nodes and expand or collapse branches. Enter or Space selects a node. Expansion follows the writing direction."},
  'segmented-control': {usage: 'Use a segmented control for a small set of equally important choices.', accessibility: 'Options form a native radio group. Use arrow keys to move between them.'},
  'tag-input': {usage: 'Use tag input to enter a list of free-text tags.', accessibility: 'Press Enter or leave the field to add a tag. Removing a focused tag moves focus to its neighbor. Issues are announced.'},
  tooltip: {usage: 'Use a tooltip for brief supplementary information.', accessibility: 'Focus or hover reveals the tooltip and Escape dismisses it. Keep essential text visible on the page.'},
  alert: {usage: 'Use an inline alert for a message relevant to the current page.', accessibility: 'Describe the message in text. Reserve urgent for time-sensitive announcements. Dismissal is optional.'},
  switch: {usage: 'Use a switch for a setting that takes effect immediately.', accessibility: 'Name the setting clearly. Space toggles the native control.'},
  slider: {usage: 'Use a slider to choose a numeric value within a range.', accessibility: 'Show the label and value. Arrow keys change the value by one step.'},
  pagination: {usage: 'Provide the current page and total page count to navigate result pages.', accessibility: 'The current page is identified with aria-current. All buttons support keyboard navigation.'},
  'progress-ring': {usage: 'Use a ring for compact progress. A null value displays the indeterminate state.', accessibility: 'The task name and progress are exposed to assistive technology. Reduced motion is respected.'},
  button: {
    usage: 'Use a button for an action such as placing an order. For navigation to another page, use a link.',
    accessibility: 'Name the action in the button text. For an icon-only button, use aria-label. Press Enter or Space to activate it.',
  },
  input: {
    usage: 'Use a single line for short values such as a recipient’s name. Choose a textarea if the answer may span several lines.',
    accessibility: 'Keep the label visible after typing starts. A placeholder can show an example, but it cannot replace the label.',
  },
  textarea: {
    usage: 'Use multiple lines for notes such as delivery instructions. Add a character counter if the text has a length limit.',
    accessibility: 'Show the length limit next to the field and associate it with the textarea so the guidance remains available while typing.',
  },
  select: {
    usage: 'Use a native select for one choice from a short list, such as a shipping method. For a long list, consider a searchable lookup.',
    accessibility: 'Give each option a recognizable name rather than an internal ID. Use the arrow keys to move through the options.',
  },
  choice: {
    usage: 'Use a checkbox for an independent setting such as receiving updates. Give radio buttons a shared name when only one option can be selected.',
    accessibility: 'Associate each label with its control so clicking the text also selects the option. Space toggles a focused checkbox.',
  },
  'form-field': {
    usage: 'Group a control with its label, hint, and validation message. For an order code, show the expected format before the user types.',
    accessibility: 'Associate the hint and error with the same control. Explain how to fix the entry in words, not just with a red border.',
  },
  'masked-input': {
    usage: 'Format a value with a predictable pattern, such as a mobile number. Try Persian digits and inspect the raw string, including the leading zero.',
    accessibility: 'Keep the number left to right even beside a right-to-left label. Explain the required pattern and validate the number separately.',
  },
  'price-input': {
    usage: 'Display a nonnegative price with grouped digits. The form receives a number, so use a different field if you need arbitrary precision.',
    accessibility: 'Include the currency or unit in the label or visible hint. Distinguish an empty field from an amount of zero.',
  },
  'grouped-number-input': {
    usage: 'Use grouped digits for quantities that can be positive or negative, such as a change in stock.',
    accessibility: 'State the unit and explain what a negative value means. Keep the minus sign next to the number in both text directions.',
  },
  'text-editor': {
    usage: 'Use rich text when formatting matters, such as in an order note. Select a phrase and apply formatting to see the resulting HTML as plain text.',
    accessibility: 'Label the editing area and name each toolbar action. Keep focus distinct from active formatting, and avoid announcing the HTML on every keystroke.',
  },
  'date-picker': {
    usage: 'Choose a date in the Solar Hijri (Jalali), Gregorian, or civil Islamic calendar. The value is a Gregorian date in YYYY-MM-DD format, not a timestamp.',
    accessibility: 'Label the date by purpose, such as “Delivery date.” Identify the display calendar and explain any limits in that calendar.',
  },
  'time-picker': {
    usage: 'Pick a time of day, such as opening time, independently of a date. The 24-hour HH:mm value has no seconds or time zone.',
    accessibility: 'Distinguish hours from minutes and state the 24-hour format. Show any permitted time window beside the control.',
  },
  'date-time-picker': {
    usage: 'Choose a date and time together. Switching calendars only changes the display of a completed selection. The Gregorian value is YYYY-MM-DDTHH:mm, without seconds or a time zone.',
    accessibility: 'Give the whole selection a clear label and distinguish the date and time parts. If the time refers to a particular location, name it nearby.',
  },
  'date-range-picker': {
    usage: 'Set the start and end dates for a report. A complete range contains two Gregorian dates in YYYY-MM-DD format, and the end cannot precede the start.',
    accessibility: 'Use distinct start and end labels. Explain that both dates are required and identify which one needs correction if the range is invalid.',
  },
  'time-range-picker': {
    usage: 'Choose a start and end time within the same day. Values use HH:mm and the end cannot precede the start.',
    accessibility: 'Label the time window and identify its start and end. State the 24-hour format and any limits.',
  },
  'date-time-range-picker': {
    usage: 'Choose both dates and times for a booking or reporting window. Values use Gregorian YYYY-MM-DDTHH:mm without a time zone.',
    accessibility: 'Give each endpoint a distinct label. Specify the relevant time zone in nearby text when the window refers to a location.',
  },
  'file-upload': {
    usage: 'Let people select, review, and remove local attachments before submitting. Your app handles the upload, and the server must validate the files again.',
    accessibility: 'List accepted file types and limits on file count and total size up front. Name each Remove button for its file and explain errors in text.',
  },
  'multi-select': {
    usage: 'Choose several options from a searchable list. Filtering changes which options are visible without clearing earlier selections.',
    accessibility: 'Space toggles the focused checkbox. Make the scope of bulk selection clear and leave disabled options unchanged.',
  },
  lookup: {
    usage: 'Find one record, such as a shipping destination, by name. Store its stable key rather than the search text or display name.',
    accessibility: 'Label the search field and the list separately. Changing the query should not erase the selected record.',
  },
  'key-hint': {
    usage: 'Show a shortcut beside the command it runs. The hint displays the keys; your app registers the shortcut and handles the command.',
    accessibility: 'Use familiar key names in the order they are pressed. Keep the hint out of the Tab order because it is not a button.',
  },
  'capacity-meter': {
    usage: 'Show how much of a known limit is in use, such as storage space. Use a loading bar instead for work in progress.',
    accessibility: 'Name the resource and show the amount used, the limit, and the unit in text, for example “12 of 20 GB used.”',
  },
  avatar: {
    usage: 'Identify a person by photo, with initials as a fallback. Make the avatar interactive only when it has a specific action, such as opening a profile.',
    accessibility: 'Give screen readers the full name once, without repeating the initials. Enter or Space activates an avatar button.',
  },
  'count-badge': {
    usage: 'Place the count beside the category it describes. When space is tight, show a compact count such as 99+.',
    accessibility: 'Screen readers get the exact count instead of the shortened one. Name what the number represents, such as unread messages.',
  },
  chip: {
    usage: 'Represent a tag or an active filter. When someone requests removal, update the underlying tags or filters in your app.',
    accessibility: 'Include the chip text in the removal button’s name. If that button disappears, move focus to the next chip or the control for adding one.',
  },
  'status-badge': {
    usage: 'Describe the current state of an order or task in a few words, such as “Awaiting pickup.” Keep actions separate from the badge.',
    accessibility: 'Spell out the status rather than relying on color or an icon. The badge is not a live region, so announce important changes separately.',
  },
  card: {
    usage: 'Group related details under one heading. If the entire surface opens a destination or performs one action, use an action card instead.',
    accessibility: 'Fit the card heading into the page hierarchy. Only links and controls inside the card need a place in the Tab order.',
  },
  'action-card': {
    usage: 'Make the whole card a single link to a destination or a single button for an action. Use the title to say where it leads or what it does.',
    accessibility: 'Enter activates a link; Enter or Space activates a button. Do not nest other links or buttons inside the card.',
  },
  'stat-card': {
    usage: 'Show one metric with its unit and context, such as the number of orders shipped this week. Give comparisons a clear reference period.',
    accessibility: 'Describe changes in words as well as color. If the value is unavailable, explain why instead of displaying zero.',
  },
  chart: {
    usage: 'Compare categories with columns or bars, stack series to show contributions, use lines or steps for trends, and use pie or donut charts for shares.',
    accessibility: 'Describe the units and reporting period. Keep the data table accessible by keyboard so reading exact values never depends on hover or color.',
  },
  heatmap: {
    usage: 'Compare values across rows and columns. Missing values appear as a dash and do not affect the color scale.',
    accessibility: 'The table provides row and column headers and exact values. Interactive cells are native buttons.',
  },
  rating: {
    usage: 'Collect a whole-number rating from one to the configured maximum. A value of zero means no rating has been selected.',
    accessibility: 'Native radio inputs support arrow keys and Space. Read-only ratings expose the value as text.',
  },
  'widget-shell': {
    usage: 'Frame a dashboard widget with its title, actions, and content. Show loading, empty, and error states within that widget rather than replacing the dashboard.',
    accessibility: 'Use a distinct title to name the widget region. Describe its state in text and offer Retry only when the app can repeat the request.',
  },
  accordion: {
    usage: 'Put optional details under descriptive headings. In single-panel mode, opening a section closes the one that was open.',
    accessibility: 'Tab to a heading and press Enter or Space to toggle it. Make the expanded state clear even when colors or the arrow icon are hard to see.',
  },
  'record-details': {
    usage: 'Present a read-only record as label–value pairs instead of a form full of disabled inputs.',
    accessibility: 'Keep each label with its value in the description list. Isolate text direction so a Latin ID reads correctly beside a Persian label.',
  },
  timeline: {
    usage: 'Show a sequence of events, such as an order’s journey to delivery. Sort events first; the timeline preserves the order you provide.',
    accessibility: 'Pair each readable date with a machine-readable value. The list order and dates should convey the sequence without the connecting line.',
  },
  'data-grid': {
    usage: 'Open Columns or Filter above the grid to change what it shows. Closing Filter keeps applied filters. Distinguish “No records yet” from “No matches for these filters.”',
    accessibility: 'Give the grid and columns clear names. Explain the empty state in text and offer the relevant next step, such as adding a record or clearing filters.',
  },
  'crud-table': {
    usage: 'Find and sort records, then choose an action on a row. The table identifies the action and record; your app performs the change.',
    accessibility: 'Give row actions meaningful names. Use column header buttons for sorting and indicate the sort direction on the active column.',
  },
  'crud-form': {
    usage: 'Use field definitions to create or edit a record on one page. Try saving the example to see validation errors or the submitted record.',
    accessibility: 'Include units in field labels where needed. Place each correction beside the input it describes so the user knows what to change.',
  },
  'crud-wizard': {
    usage: 'Group related fields into steps. Next validates the current step; Save checks all visible steps and returns to the first one with errors.',
    accessibility: 'Name each step for its contents. Keep forward and back controls keyboard accessible and show errors in the step where they can be corrected.',
  },
  'price-tier-display': {
    usage: 'Pair each minimum order quantity with its unit price, starting at the lowest threshold. The list shows prices rather than calculating an order total.',
    accessibility: 'State the quantity unit and currency for each tier. If only some tiers are visible, provide a clearly labeled way to reveal the rest.',
  },
  'audit-log-table': {
    usage: 'Review each event’s time, actor, action, and outcome. Send only data the viewer may access, even if some columns are hidden.',
    accessibility: 'Show event severity and outcome in text. On narrow screens, let the table scroll horizontally without moving the rest of the page.',
  },
  tabs: {
    usage: 'Switch between related views of the same subject without changing the route. Use navigation links for separate pages.',
    accessibility: 'Tab reaches the active tab, then its panel. Arrow keys cycle through enabled tabs: Right advances in LTR, Left in RTL. Home and End select the first and last enabled tabs.',
  },
  stepbar: {
    usage: 'Show the current step in a process. Your app validates each step and decides when to mark it complete.',
    accessibility: 'Tab through enabled steps and press Enter or Space to select one. The current step is marked with aria-current="step".',
  },
  breadcrumb: {
    usage: 'Show where the current page sits in the site hierarchy. Link to parent pages and leave the current page as text by default.',
    accessibility: 'Tab moves between links and Enter follows them. Mark the current page with aria-current="page" and keep separators silent for screen readers.',
  },
  menu: {
    usage: 'Lay out primary links horizontally or organize a sidebar into expandable groups. Keep the control for reopening a hidden menu outside it.',
    accessibility: 'Use Tab to reach groups and links, Enter or Space to toggle a group, and Enter to follow a link. Keep names available on focus in icon-only mode.',
  },
  'cart-menu': {
    usage: 'Show cart contents and the sum of item quantities. Your app supplies the total price and handles removal and checkout.',
    accessibility: 'Name each Remove button for its item. If the focused button disappears, return focus to the cart summary.',
  },
  'quick-access-menu': {
    usage: 'Collect shortcuts to common tasks. Use links for destinations and buttons for actions on the current page.',
    accessibility: 'Open the list with Enter or Space, then Tab through enabled shortcuts. Enter follows a link; Enter or Space activates a button.',
  },
  'notification-menu': {
    usage: 'Show recent notifications and an unread count. Update read status in your app when someone selects a message or marks all as read.',
    accessibility: 'Identify unread messages in text. If “Mark all as read” disappears after activation, return focus to the notification summary.',
  },
  'global-search': {
    usage: 'Group results by type, such as products and suppliers. Your app filters or fetches matches and opens the selected result.',
    accessibility: 'Tab through the search controls to the results. Enter or Space activates a result. When Escape dismisses the list, return focus to the search field.',
  },
  'smart-guide-assistant': {
    usage: 'Offer suggested actions or guide someone through a task one step at a time. Your app handles commands; the example runs locally.',
    accessibility: 'Tab moves through the nonmodal panel and Enter submits a command. Keep Close visible and return focus to the opener when the panel closes.',
  },
  'workspace-menu': {
    usage: 'Wrap workspace options to show or hide them by permission. This wrapper does not build a menu or enforce authorization; check access separately.',
    accessibility: 'Only visible links and buttons should be reachable with Tab. If permissions change, move focus away from any control that becomes hidden.',
  },
  'theme-toggle': {
    usage: 'Offer Light, Dark, and System. Save the choice, not the current theme, so System can follow changes to the device setting.',
    accessibility: 'Name the group and each option, including in icon-only mode. Tab to the selected option and use the arrow keys to change it.',
  },
  'app-shell': {
    usage: 'Keep the top bar and main navigation consistent around the current route. Update the active link when the route changes.',
    accessibility: 'Use the skip link to bypass navigation. On narrow screens, Escape inside the open navigation closes it and returns focus to its toggle.',
  },
  'platform-admin-page-shell': {
    usage: 'Group an admin page’s title, description, and actions above its content. Place it inside the app shell rather than replacing the main navigation.',
    accessibility: 'Use one clear page heading. Order header actions before the content controls so the Tab sequence follows the task.',
  },
  splash: {
    usage: 'Show a splash screen while the app starts, not for every data request. Switch to a local loading state once the page is usable.',
    accessibility: 'Explain what is starting. The splash screen is not modal, so your app must manage focus and prevent interaction with any unavailable content behind it.',
  },
  'loading-bar': {
    usage: 'Provide only the operation name when the total is unknown. For measurable progress, use the same unit for both values, such as 2 of 5 packages.',
    accessibility: 'Keep the operation label stable as progress changes. State the outcome in text so completion is clear without seeing the bar.',
  },
  skeleton: {
    usage: 'Match the placeholder to the content: a circle for an avatar, lines for a description. Replace it in place once the content loads.',
    accessibility: 'Skeletons are decorative. Announce loading separately in a status region outside the part of the page marked as busy.',
  },
  'busy-indicator': {
    usage: 'Temporarily block a section when using it again could repeat an operation, such as submitting an order twice. Leave unrelated controls available.',
    accessibility: 'Keep the status message outside the blocked section. If a control inside had focus, give the user a logical place to resume when processing ends.',
  },
  'data-state': {
    usage: 'Distinguish loading, no data, and a failed request. Show the content itself when ready, and offer Retry only for recoverable errors.',
    accessibility: 'Give each state a short, descriptive heading. If retrying removes the focused button, move focus to a stable part of the same section.',
  },
  'error-summary': {
    usage: 'After a failed submission, list the problems together so people can jump straight to each field that needs attention.',
    accessibility: 'Pass the target input’s ID with each field error so the summary can move focus there. Keep the error message beside the input too.',
  },
  notification: {
    usage: 'Use a short notification for routine feedback such as “Draft saved.” Keep essential instructions on the page.',
    accessibility: 'Explain the outcome without relying on color. A standalone notification is not a live region; use an outlet or a status message for announcements.',
  },
  'notification-outlet': {
    usage: 'Show queued notifications in one place. If a message requires action, keep it available until the user responds.',
    accessibility: 'The outlet announces messages politely without taking focus. Timers pause on hover or focus and resume with the remaining time once both leave.',
  },
  dialog: {
    usage: 'Use a modal dialog for a task that must be finished or dismissed before work can continue. Handle the close request in your app.',
    accessibility: 'Give the dialog a title and a visible way to close it. Tab stays within the dialog, and Escape requests dismissal. Return focus to the opener on close.',
  },
  'message-box': {
    usage: 'Ask for a brief acknowledgment or a choice that needs immediate attention. Use an inline message or notification for less urgent news.',
    accessibility: 'Label each button with the outcome of choosing it. Make dismissal distinct from choosing an option, and return focus when the box closes.',
  },
  'confirm-dialog': {
    usage: 'Explain what will change before asking for confirmation. Perform the action only on explicit approval, never on cancellation or dismissal.',
    accessibility: 'Use “Delete draft” rather than “Yes” to name the action. Make Cancel easy to identify without relying on color.',
  },
  'notification-details-dialog': {
    usage: 'Let people open a notification to read the full message and its context. Offer a route to the related record when one is available.',
    accessibility: 'Use the notification title to name the dialog. Distinguish “View order 1028” from “Close” so the next step is clear.',
  },
  'setup-prerequisite-dialog': {
    usage: 'Explain what must happen before the task can start, such as choosing a warehouse before shipping an order. Offer to start setup now or defer it.',
    accessibility: 'Name the missing step in the title and describe why it matters. Use a specific action label such as “Choose shipping warehouse.”',
  },
  'select-public-product-dialog': {
    usage: 'Pick a supplier, then choose a product from that supplier’s catalog. Your app provides the catalog and handles the selected product.',
    accessibility: 'Label supplier and product searches separately. Make both sets of options keyboard accessible and distinguish no matches from a loading error in text.',
  },
} satisfies Record<CatalogComponent['id'], {usage: string; accessibility: string}>;
