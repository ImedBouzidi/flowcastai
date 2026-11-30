package ai.flowcast.business.common;

import jakarta.persistence.Column;
import jakarta.persistence.MappedSuperclass;
import java.util.UUID;

/** Every tenant-owned row carries organization_id; it is set from the token, never from input. */
@MappedSuperclass
public abstract class TenantOwnedEntity extends BaseEntity {
  @Column(name = "organization_id", nullable = false, updatable = false)
  private UUID organizationId;

  protected TenantOwnedEntity() {}
  protected TenantOwnedEntity(UUID organizationId) { this.organizationId = organizationId; }

  public UUID getOrganizationId() { return organizationId; }
}
