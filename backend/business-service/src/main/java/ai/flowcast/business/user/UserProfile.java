package ai.flowcast.business.user;

import ai.flowcast.business.common.TenantOwnedEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "user_profile")
public class UserProfile extends TenantOwnedEntity {
  @Column(name = "keycloak_subject", nullable = false, unique = true, updatable = false)
  private String keycloakSubject;

  @Column(length = 320)
  private String email;

  @Column(name = "display_name", length = 200)
  private String displayName;

  @Column(nullable = false, length = 32)
  private String role;

  @Column(name = "last_login_at")
  private Instant lastLoginAt;

  protected UserProfile() {}

  public UserProfile(UUID organizationId, String keycloakSubject, String email, String displayName, String role) {
    super(organizationId);
    this.keycloakSubject = keycloakSubject;
    this.email = email;
    this.displayName = displayName;
    this.role = role;
  }

  /** Keeps the profile in sync with the identity provider, which remains the source of truth for roles. */
  public void syncFromToken(String email, String displayName, String role) {
    this.email = email;
    this.displayName = displayName;
    this.role = role;
    this.lastLoginAt = Instant.now();
  }

  public String getKeycloakSubject() { return keycloakSubject; }
  public String getEmail() { return email; }
  public String getDisplayName() { return displayName; }
  public String getRole() { return role; }
  public Instant getLastLoginAt() { return lastLoginAt; }
}
