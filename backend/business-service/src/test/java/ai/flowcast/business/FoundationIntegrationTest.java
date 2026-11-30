package ai.flowcast.business;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.web.servlet.MockMvc;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class FoundationIntegrationTest extends AbstractIntegrationTest {

  @Autowired MockMvc mvc;
  @Autowired JdbcTemplate jdbc;

  @Test
  void healthIsPublic() throws Exception {
    mvc.perform(get("/actuator/health")).andExpect(status().isOk()).andExpect(jsonPath("$.status").value("UP"));
  }

  @Test
  void migrationsCreateBusinessSchema() {
    Integer tables = jdbc.queryForObject(
        "select count(*) from information_schema.tables where table_schema='business' and table_name in "
            + "('organization','user_profile','audit_event','product','supplier','sales_record',"
            + "'inventory_snapshot','customer_order','order_item','delivery','import_job')", Integer.class);
    assertThat(tables).isEqualTo(11);
  }

  @Test
  void protectedEndpointRequiresToken() throws Exception {
    mvc.perform(get("/api/me")).andExpect(status().isUnauthorized());
  }

  @Test
  void meCreatesProfileAndReturnsRequestId() throws Exception {
    mvc.perform(get("/api/me").header("X-Request-Id", "test-req-0001")
            .with(user("sub-analyst-acme", "analyst@acme.test", ACME, "ANALYST")))
        .andExpect(status().isOk())
        .andExpect(header().string("X-Request-Id", "test-req-0001"))
        .andExpect(jsonPath("$.organizationId").value(ACME))
        .andExpect(jsonPath("$.role").value("ANALYST"));
  }

  @Test
  void tokenWithoutOrganizationIsForbidden() throws Exception {
    mvc.perform(get("/api/me").with(user("sub-x", "x@test", "", "ANALYST")))
        .andExpect(status().isForbidden())
        .andExpect(jsonPath("$.requestId").exists());
  }

  @Test
  void unknownOrganizationIsForbidden() throws Exception {
    mvc.perform(get("/api/me").with(user("sub-y", "y@test", "33333333-3333-3333-3333-333333333333", "ADMIN")))
        .andExpect(status().isForbidden());
  }

  @Test
  void adminEndpointEnforcesRole() throws Exception {
    mvc.perform(get("/api/admin/users").with(user("sub-m", "m@acme.test", ACME, "MANAGER")))
        .andExpect(status().isForbidden());
    mvc.perform(get("/api/admin/users").with(user("sub-a", "a@acme.test", ACME, "ADMIN")))
        .andExpect(status().isOk());
  }

  @Test
  void adminSeesOnlyOwnOrganizationUsers() throws Exception {
    mvc.perform(get("/api/me").with(user("sub-globex-1", "analyst@globex.test", GLOBEX, "ANALYST")))
        .andExpect(status().isOk());
    mvc.perform(get("/api/me").with(user("sub-acme-admin", "admin@acme.test", ACME, "ADMIN")))
        .andExpect(status().isOk());
    mvc.perform(get("/api/admin/users").with(user("sub-acme-admin", "admin@acme.test", ACME, "ADMIN")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$[?(@.email == 'analyst@globex.test')]", hasSize(0)));
  }

  @Test
  void organizationEndpointReturnsCallersTenantOnly() throws Exception {
    mvc.perform(get("/api/organization").with(user("sub-g", "g@globex.test", GLOBEX, "ANALYST")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.name").value("Globex Stores"));
  }

  @Test
  void auditTrailRestrictedToAdminAndManager() throws Exception {
    mvc.perform(get("/api/audit-events").with(user("sub-n", "n@acme.test", ACME, "ANALYST")))
        .andExpect(status().isForbidden());
    mvc.perform(get("/api/audit-events").with(user("sub-mm", "mm@acme.test", ACME, "MANAGER")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.items").isArray());
  }
}
