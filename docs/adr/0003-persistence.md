# ADR 0003 — PostgreSQL, Flyway, UUID keys, tenant scoping
Status: Accepted
## Decision
UUID primary keys, `created_at`/`updated_at` (timestamptz, UTC) on every table, `organization_id` + index on every tenant-owned table, FKs everywhere. Schema changes only through Flyway (`ddl-auto=validate`). Repositories expose only organization-scoped finders (`findByIdAndOrganizationId`). Each service owns its own schema (`business`, later `forecast`).
