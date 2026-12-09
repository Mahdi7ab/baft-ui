# Integrating Baft in a consumer project

Paths in this reference are relative to the Baft source root unless stated otherwise. At the chosen revision, confirm availability and supported versions in its `README.md`, package/lock files, and tests. Do not switch the host's framework or bump its dependencies to match the reference app without agreement. Vue 2 is not a Vue 3 adapter target; see `docs/vue-compatibility.fa.md` for the Vue matrix, template toolchain and SSR details if that guide exists in the chosen revision.

| Host | Public source entry | Global styles | Quick-start example |
| --- | --- | --- | --- |
| Angular | `angular/index.ts` | `styles/tokens.css`, then `styles/angular-controls.css`; add family styles listed in the selected component guide | `examples/angular-order-alerts.component.ts` |
| React | `react/index.tsx` | `styles/tokens.css`, then `styles/react.css`; add `styles/components.css` and/or `styles/colony.css` for the relevant families | `examples/first-order-form.tsx` |
| Vue 3 | `vue/index.ts` | `styles/vue.css` already imports tokens, controls and shared family styles | `examples/vue-order-search.vue` (live counterpart: `examples/vue-order-search.ts`) |

Keep relative layout across source trees such as `shared/`, `grid/` and `styles/fonts/`. Keep the checkout accessible to the host compiler and production build; prefer a project-relative pinned source dependency over absolute paths. `npm ci` in Baft sets up the **reference app**, not the host's dependency versions. Test the host's actual toolchain; for Angular, check standalone imports and the pinned revision’s dependency list. Current Baft controls do not require Angular Material or CDK. Prefer Baft or native controls and do not add an external UI library just to wire up an adapter.

## Selecting components

- Search `examples/component-catalog.ts` by ID, Persian/English label, or legacy alias (e.g. `rrg-ng-grid`). Follow `examples/docs.tsx` to the matching React and Angular snippets (usually `examples/docs-<category>.tsx`), and `examples/vue-demos/<category>.ts` to Vue examples. Catalog names aid discovery; the matching source barrel and types are the API authority. Adapt example import paths to the host, and check the component's own tests for edge cases.
- For grids, start from `docs/data-grid.md`: use `BaftDataGrid` for controlled query, paging, selection, tree or export; consider `GenericCrudTable` for simpler editor-oriented actions. In server mode, pass the fetched page and filtered total; keep fetching, bulk permissions and export scope in the host. A visible page is not the full result set.
- For forms and overlays, preserve native label/description/error association, keyboard operation, and focus after dismiss. Do not convert a submit button to an implicit click handler or allow enter/click to submit twice. Use framework-native bindings (React props/callbacks, Angular inputs/outputs, Vue props/events/slots).
- Use `lang="fa"` for Persian typography and `dir="rtl"` when appropriate. Set `data-theme` / `data-palette` on the token scope instead of hardcoding palette colors; see `docs/persian-font.fa.md` for `--ui-font-fa`. For Material Icons ligatures load `styles/material-icons.css`; hide decorative icons from assistive technology and give the control, not the glyph, an accessible name.
