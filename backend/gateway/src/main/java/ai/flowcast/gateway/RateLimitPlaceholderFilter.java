package ai.flowcast.gateway;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

/**
 * Placeholder for rate limiting. Phase 6 replaces this with RequestRateLimiter + Redis
 * keyed by organization_id. For now it only advertises the policy header.
 */
@Component
public class RateLimitPlaceholderFilter implements GlobalFilter {
  @Override
  public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
    exchange.getResponse().getHeaders().set("X-RateLimit-Policy", "placeholder");
    return chain.filter(exchange);
  }
}
