package ai.flowcast.business;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class BusinessServiceApplication {
  public static void main(String[] args) {
    SpringApplication.run(BusinessServiceApplication.class, args);
  }
}
