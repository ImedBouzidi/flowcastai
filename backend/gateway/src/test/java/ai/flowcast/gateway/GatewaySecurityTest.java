package ai.flowcast.gateway;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.reactive.AutoConfigureWebTestClient;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.oauth2.jwt.ReactiveJwtDecoder;
import org.springframework.security.oauth2.jwt.BadJwtException;
import org.springframework.test.web.reactive.server.WebTestClient;
import reactor.core.publisher.Mono;

import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebTestClient
class GatewaySecurityTest {

  @Autowired WebTestClient client;
  @MockBean ReactiveJwtDecoder jwtDecoder;

  @Test
  void protectedRouteRejectsMissingToken() {
    client.get().uri("/api/me").exchange()
        .expectStatus().isUnauthorized()
        .expectHeader().exists("X-Request-Id")
        .expectBody().jsonPath("$.status").isEqualTo(401);
  }

  @Test
  void protectedRouteRejectsInvalidToken() {
    when(jwtDecoder.decode(anyString())).thenReturn(Mono.error(new BadJwtException("bad")));
    client.get().uri("/api/me").header("Authorization", "Bearer not-a-jwt").exchange()
        .expectStatus().isUnauthorized();
  }

  @Test
  void unknownPathsAreDenied() {
    client.get().uri("/internal/secret").exchange().expectStatus().isUnauthorized();
  }

  @Test
  void requestIdIsEchoed() {
    client.get().uri("/api/me").header("X-Request-Id", "abc12345-test").exchange()
        .expectHeader().valueEquals("X-Request-Id", "abc12345-test");
  }
}
