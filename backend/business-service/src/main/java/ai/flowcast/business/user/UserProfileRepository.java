package ai.flowcast.business.user;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

/** Tenant-aware: list queries always take organizationId. */
public interface UserProfileRepository extends JpaRepository<UserProfile, UUID> {
  Optional<UserProfile> findByKeycloakSubject(String subject);
  List<UserProfile> findAllByOrganizationIdOrderByEmailAsc(UUID organizationId);
}
