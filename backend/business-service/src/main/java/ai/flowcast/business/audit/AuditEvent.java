package ai.flowcast.business.audit;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

/** Append-only. No updated_at by design. */
@Entity
@Table(name = "audit_event")
public class AuditEvent {
  @Id private UUID id = UUID.randomUUID();
  @Column(name = "organization_id", nullable = false) private UUID organizationId;
  @Column(name = "actor_subject", nullable = false) private String actorSubject;
  @Column(name = "actor_email") private String actorEmail;
  @Column(nullable = false, length = 64) private String action;
  @Column(name = "aggregate_type", length = 64) private String aggregateType;
  @Column(name = "aggregate_id") private UUID aggregateId;
  @Column(length = 1000) private String reason;
  @Column(name = "request_id", length = 64) private String requestId;
  @Column(name = "occurred_at", nullable = false) private Instant occurredAt = Instant.now();

  protected AuditEvent() {}

  public AuditEvent(UUID organizationId, String actorSubject, String actorEmail, String action,
                    String aggregateType, UUID aggregateId, String reason, String requestId) {
    this.organizationId = organizationId;
    this.actorSubject = actorSubject;
    this.actorEmail = actorEmail;
    this.action = action;
    this.aggregateType = aggregateType;
    this.aggregateId = aggregateId;
    this.reason = reason;
    this.requestId = requestId;
  }

  public UUID getId() { return id; }
  public UUID getOrganizationId() { return organizationId; }
  public String getActorEmail() { return actorEmail; }
  public String getAction() { return action; }
  public String getAggregateType() { return aggregateType; }
  public UUID getAggregateId() { return aggregateId; }
  public String getReason() { return reason; }
  public String getRequestId() { return requestId; }
  public Instant getOccurredAt() { return occurredAt; }
}
