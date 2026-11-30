package ai.flowcast.gateway;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import org.springframework.core.io.buffer.DataBuffer;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.server.ServerAuthenticationEntryPoint;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

/** Consistent RFC 7807 body for missing / invalid tokens. */
@Component
public class ProblemAuthEntryPoint implements ServerAuthenticationEntryPoint {
  @Override
  public Mono<Void> commence(ServerWebExchange exchange, AuthenticationException ex) {
    var response = exchange.getResponse();
    response.setStatusCode(HttpStatus.UNAUTHORIZED);
    response.getHeaders().setContentType(MediaType.APPLICATION_PROBLEM_JSON);
    String requestId = exchange.getRequest().getHeaders().getFirst(RequestIdFilter.HEADER);
    String body = """
        {"type":"about:blank","title":"Unauthorized","status":401,\
        "detail":"A valid bearer token is required","instance":"%s","requestId":"%s","timestamp":"%s"}"""
        .formatted(exchange.getRequest().getPath().value(), requestId == null ? "" : requestId, Instant.now());
    DataBuffer buf = response.bufferFactory().wrap(body.getBytes(StandardCharsets.UTF_8));
    return response.writeWith(Mono.just(buf));
  }
}
