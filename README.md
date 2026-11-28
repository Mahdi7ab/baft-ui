# Baft UI · بافت

An RTL-first design system extracted from Colony’s dashboard UI. **Baft** means *weave* in Persian: two framework implementations share one set of design tokens.

![React workbench showing a Persian order dashboard](docs/workbench.png)

[Try the live React workbench](https://mahdi7ab.github.io/baft-ui/)

## Run the workbench

With Node 24 and npm:

```sh
npm ci
npm run dev
npm test
npm run build
```

Open the local URL printed by Vite. Switch between light/dark, change text direction, or preview loading, empty and recoverable error states. The dashboard uses fictional order data and makes no API requests. `dist/demo` is a static site after building.

## Components

| Pattern | Angular | React |
| --- | --- | --- |
| Actions | `UiButtonComponent`, `UiActionCardComponent` | `Button`, `ActionCard` |
| Native controls | `UiInputComponent`, `UiSelectDirective`, `UiChoiceDirective` | `Input`, `Textarea`, `Select`, `Choice` |
| Labels and validation | `UiFormFieldComponent` | `FormField` |
| Dashboard widgets | `UiWidgetShellComponent`, `UiStatCardComponent` | `WidgetShell`, `StatCard` |
| Status and feedback | `UiStatusBadgeComponent`, `UiDataStateComponent` | `StatusBadge`, `DataState` |

**Angular**: import standalone components from `angular/index.ts` into a consumer component. Load `styles/tokens.css` and `styles/angular-controls.css` globally. Angular Material widgets use `MatIcon`; supply a Material icon font if using ligature icons. `app-select` and `app-choice` preserve native forms behavior. **React**: import from `react/index.tsx` and load `styles/tokens.css` and `styles/react.css`. These are source entry points; no npm package is published. Framework APIs intentionally follow native conventions rather than matching prop for prop. Angular uses RouterLink; React action cards accept a standard `href`.

```tsx
<FormField label="Order number" hint="Enter the number on your receipt">
  {attrs => <Input {...attrs} name="order" />}
</FormField>
```

```html
<app-form-field label="Order number" controlId="order" hint="Enter the number on your receipt">
  <input app-input id="order" name="order" aria-describedby="order-hint" />
</app-form-field>
```

## Design decisions

Set `dir="rtl"` or `dir="ltr"` on the surrounding surface. Add `.dark` for both adapters. Color, spacing, radii, control heights, typography and shadows are CSS custom properties. For semantic colors override `--ui-primary` **with** `--ui-on-primary`. Status badges always include a label. Controls preserve native keyboard semantics; loading buttons suppress duplicate activation. Format amounts in the caller so that zero stays distinct from missing data. React status messages default to Persian; pass `stateTitle` and `retryLabel` to localize them.

## Scope

Includes standalone controls and widgets, not Colony’s application code, private dependencies, identity, data grid or backend. Angular components are extracted from the original UI; React components are independent ports. The workbench exercises React. The build also compiles Angular templates, and the React test suite checks server-rendered semantics.


