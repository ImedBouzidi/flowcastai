package ai.flowcast.business.user;

import ai.flowcast.business.audit.AuditService;
import ai.flowcast.business.organization.OrganizationRepository;
import ai.flowcast.business.security.CurrentUser;
import ai.flowcast.business.security.Roles;
import java.util.List;
import java.util.UUID;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserProfileService {
  private static final List<String> PRIORITY = List.of(Roles.ADMIN, Roles.MANAGER, Roles.ANALYST);

  private final UserProfileRepository profiles;
  private final OrganizationRepository organizations;
  private final AuditService audit;

  public UserProfileService(UserProfileRepository profiles, OrganizationRepository organizations, AuditService audit) {
    this.profiles = profiles;
    this.organizations = organizations;
    this.audit = audit;
  }

  /** Creates the profile on first login, then keeps it synced. Rejects tokens for unknown organizations. */
  @Transactional
  public UserProfile syncCurrent(CurrentUser user) {
    if (!organizations.existsById(user.organizationId())) {
      throw new AccessDeniedException("Unknown organization");
    }
    String role = primaryRole(user.roles());
    return profiles.findByKeycloakSubject(user.subject())
        .map(p -> {
          if (!p.getOrganizationId().equals(user.organizationId())) {
            throw new AccessDeniedException("Organization mismatch");
          }
          p.syncFromToken(user.email(), user.displayName(), role);
          return p;
        })
        .orElseGet(() -> {
          UserProfile p = new UserProfile(user.organizationId(), user.subject(), user.email(), user.displayName(), role);
          p.syncFromToken(user.email(), user.displayName(), role);
          profiles.save(p);
          audit.record(user, "USER_PROFILE_CREATED", "UserProfile", p.getId(), null);
          return p;
        });
  }

  @Transactional(readOnly = true)
  public List<UserProfile> listForOrganization(UUID organizationId) {
    return profiles.findAllByOrganizationIdOrderByEmailAsc(organizationId);
  }

  static String primaryRole(List<String> roles) {
    return PRIORITY.stream().filter(roles::contains).findFirst().orElse("NONE");
  }
}
