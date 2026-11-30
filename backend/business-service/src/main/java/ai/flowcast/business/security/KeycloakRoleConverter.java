package ai.flowcast.business.security;

import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.core.convert.converter.Converter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;

/** Maps Keycloak realm_access.roles to ROLE_* authorities, keeping only known application roles. */
public class KeycloakRoleConverter implements Converter<Jwt, Collection<GrantedAuthority>> {
  private static final Set<String> KNOWN = Set.of(Roles.ADMIN, Roles.MANAGER, Roles.ANALYST, Roles.ML_PIPELINE);

  @Override
  public Collection<GrantedAuthority> convert(Jwt jwt) {
    Object realmAccess = jwt.getClaims().get("realm_access");
    if (!(realmAccess instanceof Map<?, ?> map) || !(map.get("roles") instanceof List<?> roles)) {
      return List.of();
    }
    return roles.stream()
        .map(String::valueOf)
        .filter(KNOWN::contains)
        .map(r -> (GrantedAuthority) new SimpleGrantedAuthority("ROLE_" + r))
        .toList();
  }
}
