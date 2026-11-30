package ai.flowcast.business.audit;

import ai.flowcast.business.security.CurrentUserProvider;
import java.time.Instant;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuditController {
  private final AuditService service;
  private final CurrentUserProvider currentUser;

  public AuditController(AuditService service, CurrentUserProvider currentUser) {
    this.service = service;
    this.currentUser = currentUser;
  }

  public record AuditEventDto(UUID id, String actorEmail, String action, String aggregateType,
                              UUID aggregateId, String reason, String requestId, Instant occurredAt) {}
  public record PageDto<T>(List<T> items, int page, int size, long total) {}

  @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
  @GetMapping("/api/audit-events")
  public PageDto<AuditEventDto> list(@RequestParam(defaultValue = "0") int page,
                                     @RequestParam(defaultValue = "20") int size) {
    var result = service.list(currentUser.get().organizationId(),
        PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 100)));
    return new PageDto<>(result.map(e -> new AuditEventDto(e.getId(), e.getActorEmail(), e.getAction(),
        e.getAggregateType(), e.getAggregateId(), e.getReason(), e.getRequestId(), e.getOccurredAt())).getContent(),
        result.getNumber(), result.getSize(), result.getTotalElements());
  }
}
