package ai.flowcast.business;

import ai.flowcast.business.security.KeycloakRoleConverter;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.security.oauth2.jwt.Jwt;

import static org.assertj.core.api.Assertions.assertThat;

class KeycloakRoleConverterTest {
  private Jwt jwt(Map<String, Object> claims) {
    var b = Jwt.withTokenValue("t").header("alg", "none").issuedAt(Instant.now()).expiresAt(Instant.now().plusSeconds(60));
    claims.forEach(b::claim);
    return b.claim("sub", "s").build();
  }

  @Test
  void mapsKnownRealmRolesOnly() {
    var auth = new KeycloakRoleConverter().convert(jwt(Map.of("realm_access",
        Map.of("roles", List.of("ADMIN", "offline_access", "ANALYST")))));
    assertThat(auth).extracting(Object::toString).containsExactlyInAnyOrder("ROLE_ADMIN", "ROLE_ANALYST");
  }

  @Test
  void noRealmAccessMeansNoRoles() {
    assertThat(new KeycloakRoleConverter().convert(jwt(Map.of()))).isEmpty();
  }
}
