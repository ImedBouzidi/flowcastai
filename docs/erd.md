# ERD (MVP)
```mermaid
erDiagram
  ORGANIZATION ||--o{ USER_PROFILE : has
  ORGANIZATION ||--o{ PRODUCT : owns
  ORGANIZATION ||--o{ SUPPLIER : owns
  ORGANIZATION ||--o{ IMPORT_JOB : owns
  ORGANIZATION ||--o{ AUDIT_EVENT : records
  PRODUCT ||--o{ SALES_RECORD : sold
  PRODUCT ||--o{ INVENTORY_SNAPSHOT : stocked
  SUPPLIER ||--o{ CUSTOMER_ORDER : fulfils
  CUSTOMER_ORDER ||--|{ ORDER_ITEM : contains
  PRODUCT ||--o{ ORDER_ITEM : in
  CUSTOMER_ORDER ||--o| DELIVERY : delivered_by
  FORECAST_RUN ||--|{ FORECAST_POINT : produces
  MODEL_VERSION ||--o{ FORECAST_RUN : used_by
  FORECAST_RUN ||--o{ RECOMMENDATION : drives
```
Ownership: everything above the forecast line → `business` schema (business-service). FORECAST_RUN, FORECAST_POINT, MODEL_VERSION, RECOMMENDATION → `forecast` schema (Phase 4); they reference product ids by value, not cross-schema FK.

Phase 1 migrations create the full `business` schema (see `backend/business-service/src/main/resources/db/migration`).
