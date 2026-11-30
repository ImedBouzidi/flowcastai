# FlowCast AI

Intelligent business operations forecasting platform — Angular 19 (standalone) · Spring Boot 3 / Java 17 · PostgreSQL · Keycloak · Python ML.

This repository implements **Phase 0 (setup & specification freeze)** and **Phase 1 (foundation, identity, application shell)** of the implementation plan.

## Layout
```
backend/                 Maven multi-module (Java 17)
  gateway/               Spring Cloud Gateway: routing, CORS, JWT validation, request IDs, error envelope
  business-service/      Spring Boot core: Flyway, JPA, tenant-aware services, OpenAPI, actuator
frontend/                Angular 19 standalone app shell (OIDC code flow + PKCE)
ml-service/              FastAPI skeleton (health only; real ML arrives in Phase 3)
infra/                   Keycloak realm import, Postgres init
docs/                    ADRs, glossary, ERD, API draft, user stories, CSV templates, backlog
```

## Prerequisites
Docker 24+, Java 17, Maven 3.9+, Node 20+ (npm), Python 3.11+.

## Quick start
```bash
cp .env.example .env                     # local-only values, never commit .env
docker compose up -d postgres keycloak   # wait until both are healthy
cd backend && mvn -q spring-boot:run -pl business-service   # :8081
cd backend && mvn -q spring-boot:run -pl gateway            # :8080
cd frontend && npm install && npm start                     # :4200
```
Or everything in containers: `docker compose --profile app up --build`.

Keycloak admin console: http://localhost:8180 (credentials from `.env`).
Demo users (realm `flowcast`, password `Passw0rd!` — local only):

| user | role | organization |
|---|---|---|
| admin@acme.test | ADMIN | Acme Retail |
| manager@acme.test | MANAGER | Acme Retail |
| analyst@acme.test | ANALYST | Acme Retail |
| analyst@globex.test | ANALYST | Globex Stores |

## Request path
```
Angular ──(Bearer JWT, X-Request-Id)──> Gateway :8080 ──> business-service :8081 ──> PostgreSQL
              ▲  code flow + PKCE                 │ validates token        │ validates token again,
              └──────── Keycloak :8180 ◄──────────┘                        │ enforces role + organization
```
Authorization is enforced in the backend; Angular guards are UX only.

## Phase 1 endpoints
| Method | Path | Role |
|---|---|---|
| GET | /api/health (actuator via gateway) | public |
| GET | /api/me | any authenticated |
| GET | /api/organization | any authenticated |
| GET | /api/admin/users | ADMIN |
| GET | /api/audit-events | ADMIN, MANAGER |

OpenAPI: http://localhost:8081/swagger-ui.html

## Tests
```bash
cd backend && mvn verify        # unit + Testcontainers integration tests (needs Docker)
cd frontend && npm run lint && npm test -- --watch=false && npm run build
cd ml-service && pip install -r requirements-dev.txt && pytest
```

See `CONTRIBUTING.md` for branching (main/develop), PR rules and conventional commits.
