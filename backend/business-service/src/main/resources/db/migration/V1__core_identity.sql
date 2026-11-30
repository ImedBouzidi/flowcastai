-- Core tenant + identity + audit tables
CREATE TABLE organization (
  id          uuid PRIMARY KEY,
  name        varchar(200) NOT NULL,
  timezone    varchar(64)  NOT NULL DEFAULT 'UTC',
  currency    char(3)      NOT NULL DEFAULT 'EUR',
  created_at  timestamptz  NOT NULL DEFAULT now(),
  updated_at  timestamptz  NOT NULL DEFAULT now()
);

CREATE TABLE user_profile (
  id               uuid PRIMARY KEY,
  organization_id  uuid NOT NULL REFERENCES organization(id),
  keycloak_subject varchar(255) NOT NULL UNIQUE,
  email            varchar(320),
  display_name     varchar(200),
  role             varchar(32) NOT NULL,
  last_login_at    timestamptz,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_user_profile_org ON user_profile(organization_id);

CREATE TABLE audit_event (
  id              uuid PRIMARY KEY,
  organization_id uuid NOT NULL REFERENCES organization(id),
  actor_subject   varchar(255) NOT NULL,
  actor_email     varchar(320),
  action          varchar(64) NOT NULL,
  aggregate_type  varchar(64),
  aggregate_id    uuid,
  reason          varchar(1000),
  request_id      varchar(64),
  occurred_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_audit_event_org_time ON audit_event(organization_id, occurred_at DESC);
