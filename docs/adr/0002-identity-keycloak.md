# ADR 0002 — Keycloak with OIDC; authorization in the backend
Status: Accepted
## Decision
- Realm `flowcast`; realm roles `ADMIN`, `MANAGER`, `ANALYST`, `ML_PIPELINE`.
- `flowcast-web`: public client, authorization-code + PKCE (S256). `flowcast-service`: confidential client-credentials for service-to-service.
- Access tokens carry `organization_id` (user attribute) and audience `flowcast-api`; lifetime 5 min, refresh via silent refresh token.
- Gateway validates tokens (first line). Each service validates again as a resource server and enforces role + organization (defence in depth). Angular guards are UX only.
## Consequences
Tenant id never comes from the request body or URL; services read it from the validated token.
