# ADR 0001 — Start with a small number of deployable services
Status: Accepted · 2026-11
## Context
The spec lists many candidate services. Splitting every entity early adds network, deployment and consistency cost without benefit at MVP volume.
## Decision
Phase 1 ships **gateway** + **business-service** (Spring Boot, Java 17) + **ml-service** skeleton (FastAPI). Forecast/Risk service is created in Phase 4. Eureka and Config Server are deferred; the gateway routes by static URI from environment variables.
## Consequences
Module boundaries are kept as Java packages (`identity`, `organization`, `audit`, later `catalog`, `sales`, ...) so they can be extracted later.
