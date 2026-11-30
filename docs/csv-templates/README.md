# CSV templates
UTF-8, comma separated, header row required, `.` decimal separator. Dates `YYYY-MM-DD` interpreted in organization timezone (default UTC). Max 10 MB / 200 000 rows per file. organization_id is never in the file: it comes from the uploader's token.

| File | Required columns | Optional | Duplicate key | Rules |
|---|---|---|---|---|
| products.csv | sku, name, category | active (true/false, default true), unit_price | sku | sku ≤ 64 chars |
| suppliers.csv | code, name, lead_time_days | email | code | lead_time_days integer 0–365 |
| sales.csv | sku, date, quantity | unit_price, promotion (true/false) | sku+date | quantity integer ≥ 0; sku must exist |
| inventory.csv | sku, snapshot_date, quantity | | sku+snapshot_date | quantity integer ≥ 0 |
| orders.csv | order_ref, supplier_code, order_date, status, sku, quantity | | order_ref+sku | status ∈ DRAFT,PLACED,SHIPPED,RECEIVED,CANCELLED |
| deliveries.csv | order_ref, promised_date, delivered_date | shipping_method, distance_km | order_ref | delivered_date may be empty (in transit) |
