-- Business data owned by business-service (CRUD + import in Phase 2)
CREATE TABLE product (
  id uuid PRIMARY KEY,
  organization_id uuid NOT NULL REFERENCES organization(id),
  sku varchar(64) NOT NULL,
  name varchar(255) NOT NULL,
  category varchar(120),
  unit_price numeric(12,2),
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_product_sku UNIQUE (organization_id, sku)
);
CREATE INDEX ix_product_org ON product(organization_id);

CREATE TABLE supplier (
  id uuid PRIMARY KEY,
  organization_id uuid NOT NULL REFERENCES organization(id),
  code varchar(64) NOT NULL,
  name varchar(255) NOT NULL,
  email varchar(320),
  lead_time_days integer NOT NULL CHECK (lead_time_days BETWEEN 0 AND 365),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_supplier_code UNIQUE (organization_id, code)
);
CREATE INDEX ix_supplier_org ON supplier(organization_id);

CREATE TABLE import_job (
  id uuid PRIMARY KEY,
  organization_id uuid NOT NULL REFERENCES organization(id),
  import_type varchar(32) NOT NULL,
  file_name varchar(255) NOT NULL,
  status varchar(16) NOT NULL,
  total_rows integer NOT NULL DEFAULT 0,
  accepted_rows integer NOT NULL DEFAULT 0,
  rejected_rows integer NOT NULL DEFAULT 0,
  error_report_uri varchar(500),
  requested_by varchar(255) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_import_job_org_time ON import_job(organization_id, created_at DESC);

CREATE TABLE sales_record (
  id uuid PRIMARY KEY,
  organization_id uuid NOT NULL REFERENCES organization(id),
  product_id uuid NOT NULL REFERENCES product(id),
  sale_date date NOT NULL,
  quantity integer NOT NULL CHECK (quantity >= 0),
  unit_price numeric(12,2),
  promotion boolean NOT NULL DEFAULT false,
  import_job_id uuid REFERENCES import_job(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_sales_product_date UNIQUE (organization_id, product_id, sale_date)
);
CREATE INDEX ix_sales_org_product_date ON sales_record(organization_id, product_id, sale_date);

CREATE TABLE inventory_snapshot (
  id uuid PRIMARY KEY,
  organization_id uuid NOT NULL REFERENCES organization(id),
  product_id uuid NOT NULL REFERENCES product(id),
  snapshot_date date NOT NULL,
  quantity integer NOT NULL CHECK (quantity >= 0),
  import_job_id uuid REFERENCES import_job(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_inventory_product_date UNIQUE (organization_id, product_id, snapshot_date)
);
CREATE INDEX ix_inventory_org_product_date ON inventory_snapshot(organization_id, product_id, snapshot_date);

CREATE TABLE customer_order (
  id uuid PRIMARY KEY,
  organization_id uuid NOT NULL REFERENCES organization(id),
  order_ref varchar(64) NOT NULL,
  supplier_id uuid NOT NULL REFERENCES supplier(id),
  order_date date NOT NULL,
  status varchar(16) NOT NULL CHECK (status IN ('DRAFT','PLACED','SHIPPED','RECEIVED','CANCELLED')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_order_ref UNIQUE (organization_id, order_ref)
);
CREATE INDEX ix_order_org_date ON customer_order(organization_id, order_date);

CREATE TABLE order_item (
  id uuid PRIMARY KEY,
  organization_id uuid NOT NULL REFERENCES organization(id),
  order_id uuid NOT NULL REFERENCES customer_order(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES product(id),
  quantity integer NOT NULL CHECK (quantity > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_order_item UNIQUE (order_id, product_id)
);
CREATE INDEX ix_order_item_org ON order_item(organization_id);

CREATE TABLE delivery (
  id uuid PRIMARY KEY,
  organization_id uuid NOT NULL REFERENCES organization(id),
  order_id uuid NOT NULL UNIQUE REFERENCES customer_order(id),
  promised_date date NOT NULL,
  delivered_date date,
  shipping_method varchar(32),
  distance_km numeric(10,2),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_delivery_org_promised ON delivery(organization_id, promised_date);
