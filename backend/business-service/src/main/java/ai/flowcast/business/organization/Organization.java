package ai.flowcast.business.organization;

import ai.flowcast.business.common.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "organization")
public class Organization extends BaseEntity {
  @Column(nullable = false, length = 200)
  private String name;

  @Column(nullable = false, length = 64)
  private String timezone = "UTC";

  @Column(nullable = false, length = 3)
  private String currency = "EUR";

  protected Organization() {}

  public String getName() { return name; }
  public String getTimezone() { return timezone; }
  public String getCurrency() { return currency; }
}
