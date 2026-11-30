package ai.flowcast.business.security;

import java.util.UUID;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;

/** Single place that turns the security context into a tenant-aware CurrentUser. */
@Component
public class CurrentUserProvider {

  public CurrentUser get() {
    if (!(SecurityContextHolder.getContext().getAuthentication() instanceof JwtAuthenticationToken auth)) {
      throw new AccessDeniedException("Not authenticated");
    }
    var jwt = auth.getToken();
    String org = jwt.getClaimAsString("organization_id");
    if (org == null || org.isBlank()) {
      throw new AccessDeniedException("Token has no organization");
    }
    UUID organizationId;
    try {
      organizationId = UUID.fromString(org);
    } catch (IllegalArgumentException e) {
      throw new AccessDeniedException("Invalid organization claim");
    }
    String name = jwt.getClaimAsString("name");
    var roles = auth.getAuthorities().stream()
        .map(a -> a.getAuthority().replaceFirst("^ROLE_", ""))
        .toList();
    return new CurrentUser(jwt.getSubject(), jwt.getClaimAsString("email"),
        name != null ? name : jwt.getClaimAsString("preferred_username"), organizationId, roles);
  }
}
