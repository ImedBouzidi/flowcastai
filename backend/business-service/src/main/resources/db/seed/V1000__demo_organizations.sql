-- Local/demo seed: ids match organization_id attributes in infra/keycloak/flowcast-realm.json.
-- Excluded in production by setting FLYWAY_LOCATIONS=classpath:db/migration
INSERT INTO organization (id, name, timezone, currency) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Acme Retail', 'Europe/Paris', 'EUR'),
  ('22222222-2222-2222-2222-222222222222', 'Globex Stores', 'UTC', 'USD');
