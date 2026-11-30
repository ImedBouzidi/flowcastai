# Contributing

## Branches
- `main` — releasable, protected; merges only from `develop` or `hotfix/*` via PR.
- `develop` — integration branch, protected; feature branches `feat/<issue>-<slug>`.
- Required: 1 approving review, green CI, linear history (squash merge).

## Conventional commits
`<type>(<scope>): <summary>` — types: feat, fix, docs, test, refactor, chore, ci, build.
Scopes: gateway, business, frontend, ml, infra, docs. Example: `feat(business): add tenant-aware product repository`.

## Definition of done
Automated tests for changed behaviour · versioned migrations only · contracts documented ·
authorization and tenant boundary tested on the backend · UI loading/empty/error states ·
logs carry correlation ids, never secrets · README/runbook updated.
