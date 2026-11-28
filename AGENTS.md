# Baft UI project workflow

- Start new work on `development` or a focused branch based on it. Keep `main` for reviewed changes and `gh-pages` for the built demo.
- Commit each coherent, independently reviewable change when it is ready. Keep an implementation with the tests that verify it; separate unrelated fixes, documentation or tooling. Prefer clear commit subjects that describe what changed.
- Do not create empty commits, backdate work or rewrite published history to increase activity.
- Before promoting changes to `main`, run `npm test` and `npm run build`.
