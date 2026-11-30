package ai.flowcast.business.organization;

import ai.flowcast.business.common.NotFoundException;
import ai.flowcast.business.security.CurrentUserProvider;
import java.util.UUID;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/organization")
public class OrganizationController {
  private final OrganizationRepository repository;
  private final CurrentUserProvider currentUser;

  public OrganizationController(OrganizationRepository repository, CurrentUserProvider currentUser) {
    this.repository = repository;
    this.currentUser = currentUser;
  }

  public record OrganizationDto(UUID id, String name, String timezone, String currency) {}

  /** Returns only the caller's own organization; there is no way to address another tenant. */
  @GetMapping
  public OrganizationDto mine() {
    UUID orgId = currentUser.get().organizationId();
    Organization o = repository.findById(orgId).orElseThrow(() -> new NotFoundException("Organization not found"));
    return new OrganizationDto(o.getId(), o.getName(), o.getTimezone(), o.getCurrency());
  }
}
