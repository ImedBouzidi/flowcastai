package ai.flowcast.business.user;

import ai.flowcast.business.security.CurrentUserProvider;
import io.swagger.v3.oas.annotations.Operation;
import java.time.Instant;
import java.util.List;
import java.util.UUID;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UserController {
  private final UserProfileService service;
  private final CurrentUserProvider currentUser;

  public UserController(UserProfileService service, CurrentUserProvider currentUser) {
    this.service = service;
    this.currentUser = currentUser;
  }

  public record MeDto(UUID id, UUID organizationId, String email, String displayName, String role, List<String> roles) {}
  public record UserDto(UUID id, String email, String displayName, String role, Instant lastLoginAt) {}

  @Operation(summary = "Current user profile (created on first call)")
  @GetMapping("/api/me")
  public MeDto me() {
    var user = currentUser.get();
    UserProfile p = service.syncCurrent(user);
    return new MeDto(p.getId(), p.getOrganizationId(), p.getEmail(), p.getDisplayName(), p.getRole(), user.roles());
  }

  @Operation(summary = "Users of the caller's organization (ADMIN)")
  @PreAuthorize("hasRole('ADMIN')")
  @GetMapping("/api/admin/users")
  public List<UserDto> users() {
    return service.listForOrganization(currentUser.get().organizationId()).stream()
        .map(p -> new UserDto(p.getId(), p.getEmail(), p.getDisplayName(), p.getRole(), p.getLastLoginAt()))
        .toList();
  }
}
