# Domain glossary (frozen for MVP)
| Term | Meaning | Owner |
|---|---|---|
| Organization | Tenant boundary; every business record belongs to exactly one. | business-service |
| UserProfile | App-side profile of a Keycloak user: organization, role, display name. Keycloak `sub` is the link. | business-service |
| Product | Sellable item identified by SKU (unique per organization). | business-service |
| Supplier | Vendor with a typical lead time in days. | business-service |
| SalesRecord | Quantity of a product sold on a date (demand observation, daily grain). | business-service |
| InventorySnapshot | On-hand quantity of a product at end of a date. | business-service |
| CustomerOrder | Replenishment/purchase order towards a supplier with a status lifecycle. | business-service |
| OrderItem | Product + quantity line in an order. | business-service |
| Delivery | Promised vs delivered date for an order; source of delay labels. | business-service |
| ImportJob | One CSV upload, its status and validation summary. | business-service |
| ForecastRun | One forecast execution (model version, horizon, status). | forecast-service (Phase 4) |
| ForecastPoint | Predicted quantity for product/date with optional bounds. | forecast-service |
| ModelVersion | Trained model metadata, metrics, artifact URI. | forecast-service / ml |
| Recommendation | Suggested action; PENDING → APPROVED/REJECTED → COMPLETED. | forecast-service |
| AuditEvent | Immutable record of a high-impact action (who, what, when, why). | business-service |

Conventions: dates ISO-8601 `YYYY-MM-DD`; timestamps UTC; quantities are integer units; money is decimal(12,2) in the organization currency.
