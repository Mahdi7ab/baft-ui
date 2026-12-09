---
name: baft-ui
description: Use Baft UI to build Angular, React, or Vue 3 screens, incrementally migrate existing views/components to Baft, or extend Baft's own component library. Use when the project or request calls for Baft UI, not for unrelated UI stacks.
---

# Baft UI

Baft is an RTL-first design system with source adapters for React, Angular, and Vue 3. Installing this skill does not install the adapters. Do not suggest `npm install baft-ui`; use a Baft source checkout.

## Find the source and the API

1. Read the target project's instructions, package manifest, lockfile, build configuration, and relevant UI. Identify its framework and installed version before modifying dependencies or choosing an adapter.
2. Find the Baft root from existing imports, a project-pinned source path such as `vendor/baft-ui/`, the current repository if it is Baft, or a checkout path provided by the user. Use the integrated revision first. If source is missing, identify the missing checkout and use or request an authorized source revision; do not draw an API from a newer demo or assume the current tag contains it.
3. Read the [integration reference](references/integration.md) for entry points, styles, and where to find catalog and example code. Verify exact names, props, inputs, templates, slots, and events against that revision's public exports and types rather than translating props directly between adapters.

## Choose the adapter

- **Angular:** Start with the [Angular reference](references/angular.md) for standalone imports, Forms, CRUD, FinTech and strict-template verification.
- **React or Vue 3:** Use the matching entry point and integration instructions. Keep the existing host framework; Angular-first guidance is not a migration directive.

## Build or refactor an app

- **New UI:** Start with one runnable host route or view. Compose the smallest Baft components that fit and connect them to real application state. Keep data fetching, authorization, persistence, navigation, and mutations in the host. Use fixture data only for demos or tests, not as a replacement for existing services.
- **Refactor:** Pick one page, component family, or interaction. Identify its public/bound behavior and cover key cases before swapping its UI. Map legacy props and events at the view boundary. Preserve route and form contracts, validation/submit semantics, filtering/paging/selection, focus and permission rules where applicable. Keep a wrapper if that avoids changing all call sites at once.
- **Verify:** Run the host's type check/build and relevant tests. For visual changes check the host's supported directions and themes, responsive layout, keyboard navigation, and labels. Exercise the relevant loading, empty, failure, and success states. Do not claim support for untested framework versions; report failed or unavailable checks.

If the user asks to **change Baft itself**, use [the maintainer workflow](references/maintaining.md) instead of editing a vendored copy in a consumer project.
