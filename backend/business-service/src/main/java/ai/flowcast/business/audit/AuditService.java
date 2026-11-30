package ai.flowcast.business.audit;

import ai.flowcast.business.common.RequestIdFilter;
import ai.flowcast.business.security.CurrentUser;
import java.util.UUID;
import org.slf4j.MDC;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuditService {
  private final AuditEventRepository repository;

  public AuditService(AuditEventRepository repository) { this.repository = repository; }

  @Transactional
  public void record(CurrentUser actor, String action, String aggregateType, UUID aggregateId, String reason) {
    repository.save(new AuditEvent(actor.organizationId(), actor.subject(), actor.email(), action,
        aggregateType, aggregateId, reason, MDC.get(RequestIdFilter.MDC_KEY)));
  }

  @Transactional(readOnly = true)
  public Page<AuditEvent> list(UUID organizationId, Pageable pageable) {
    return repository.findByOrganizationIdOrderByOccurredAtDesc(organizationId, pageable);
  }
}
