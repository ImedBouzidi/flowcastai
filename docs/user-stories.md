# MVP user stories
Permissions are server-side rules enforced per endpoint (`@PreAuthorize`) and by organization scoping.

## System Administrator (ADMIN)
- US-A1 As an admin I sign in with SSO and see the admin area. *AC: non-admins get 403 from `/api/admin/**`.*
- US-A2 As an admin I list users of my organization only. *AC: users of other orgs never appear.*
- US-A3 As an admin I read the audit trail of imports, model promotions and decisions.

## Operations Manager (MANAGER)
- US-M1 I view the dashboard of forecasts, risks and recommendations (Phase 4–5).
- US-M2 I approve/reject a recommendation with a reason; decision is audited (Phase 5).
- US-M3 I read the audit trail of my organization.

## Inventory / Sales Analyst (ANALYST)
- US-N1 I upload CSV files and receive an import report (Phase 2).
- US-N2 I manage products and suppliers (Phase 2).
- US-N3 I request forecasts and inspect their status (Phase 4).

## Permission matrix
| Capability | ADMIN | MANAGER | ANALYST | ML_PIPELINE |
|---|---|---|---|---|
| Read own profile/org | ✔ | ✔ | ✔ | – |
| User administration | ✔ | – | – | – |
| Audit trail | ✔ | ✔ | – | – |
| Manage business data / imports | ✔ | – | ✔ | – |
| Run forecasts | ✔ | ✔ | ✔ | ✔ |
| Decide recommendations | – | ✔ | – | – |
