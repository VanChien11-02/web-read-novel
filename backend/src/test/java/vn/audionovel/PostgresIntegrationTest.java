package vn.audionovel;

import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

@ActiveProfiles("test")
public abstract class PostgresIntegrationTest {

    @DynamicPropertySource
    static void configureDatabase(DynamicPropertyRegistry registry){
        String url = requiredEnv("TEST_DB_URL");
        String username = requiredEnv("TEST_DB_USERNAME");
        String password = requiredEnv("TEST_DB_PASSWORD");

        if(!url.equals("jdbc:postgresql://localhost:5432/web_read_novel_test")) {
            throw new IllegalStateException("Integration tests must use the test database");
        }

        registry.add("spring.datasource.url", () -> url);
        registry.add("spring.datasource.username", () -> username);
        registry.add("spring.datasource.password", () -> password);
    }

    private static String requiredEnv(String name) {
        String value = System.getenv(name);

        if (value == null || value.isBlank()) {
            throw new IllegalStateException(
                    "Missing test configuration: " + name);
        }

        return value;
    }
}
