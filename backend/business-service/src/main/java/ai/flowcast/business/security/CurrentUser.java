package ai.flowcast.business.security;

import java.util.List;
import java.util.UUID;

/** Identity resolved from a validated token. organizationId is the tenant boundary. */
public record CurrentUser(String subject, String email, String displayName, UUID organizationId, List<String> roles) {
  public boolean hasRole(String role) { return roles.contains(role); }
}
