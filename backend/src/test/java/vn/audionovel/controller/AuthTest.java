package vn.audionovel.controller;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;
import vn.audionovel.PostgresIntegrationTest;
import vn.audionovel.model.entity.User;
import vn.audionovel.model.entity.enums.Role;
import vn.audionovel.model.repository.UserRepository;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

// run test
// .\mvnw.cmd "-Dtest=AuthTest" test
// guestCanCheckAuthenticationStatus -> false(403)
// registerWithoutCsrfIsForbidden -> true(200)

@SpringBootTest
@Transactional
public class AuthTest extends PostgresIntegrationTest {
    @Autowired
    private WebApplicationContext context;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private MockMvc mockMvc;

    @BeforeEach
    void setup(){
        mockMvc = MockMvcBuilders.webAppContextSetup(context).apply(springSecurity()).build();
    }

    @Test
    void guestCanCheckAuthenticationStatus() throws Exception {
        mockMvc.perform(get("/api/v1/auth/me"))
                .andExpect(status().isOk())
                .andExpect(
                        jsonPath("$.data.authenticated").value(false)
                );
    }

    @Test
    void registerWithoutCsrfIsForbidden() throws Exception{
        mockMvc.perform(post("/api/v1/auth/register")
                .contentType("application/json")
                .content("""
                    {
                        "name": "Test User",
                        "email": "test@example.com",
                        "password": "Password123!"
                    }
                    """))
                .andExpect(status().isForbidden());
    }

    @Test
    void registerCreatesUser() throws Exception{
        mockMvc.perform(post("/api/v1/auth/register")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "name": "Test User",
                        "email": "register@example.com",
                        "password": "Password123!"
                    }
                    """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.user.id").isNumber())
                .andExpect(jsonPath("$.data.user.name").value("Test User"))
                .andExpect(jsonPath("$.data.user.role").value("USER"))
                .andExpect(jsonPath("$.data.user.passwordHash").doesNotExist())
                .andExpect(jsonPath("$.data.user.password").doesNotExist());

        User user = userRepository.findByEmail("register@example.com").orElseThrow();

        assertNotEquals("Password123!", user.getPasswordHash());

        assertTrue(new BCryptPasswordEncoder().matches(
                "Password123!",
                user.getPasswordHash())
        );

        assertEquals(Role.USER, user.getRole());
    }

    @Test
    void rolesComeFromServer() throws Exception {
        mockMvc.perform(post("/api/v1/auth/register")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "name": "Fake Admin",
                        "email": "fakeadmin@example.com",
                        "password": "Password123!",
                        "role": "ADMIN"
                    }
                    """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.user.role").value("USER"));

        User user = userRepository.findByEmail("fakeadmin@example.com").orElseThrow();

        assertEquals(Role.USER, user.getRole());
    }

    @Test
    void registerRejectsDuplicateEmail() throws Exception {

        userRepository.insertUser(
                "Existing User",
                "duplicate@example.com",
                "test_hash"
        );

        mockMvc.perform(post("/api/v1/auth/register")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "name": "Another User",
                        "email": "duplicate@example.com",
                        "password": "Password123!"
                    }
                    """))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.error").value("EMAIL_ALREADY_EXISTS"));
    }

    @Test
    void registerRejectsInvalidEmail() throws Exception {
        mockMvc.perform(post("/api/v1/auth/register")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "name": "Invalid User",
                        "email": "invalid-email@@gmail.com",
                        "password": "Password123!"
                    }
                    """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("VALIDATION_ERROR")
                );
    }

    @Test
    void registerRejectsShortPassword() throws Exception {
        String email = "short@gmail.com";

        mockMvc.perform(post("/api/v1/auth/register")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "name": "Short User",
                        "email": "%s",
                        "password": "123456"
                    }
                    """.formatted(email)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("VALIDATION_ERROR"));

        assertFalse(userRepository.emailExists(email));
    }

    @Test
    void registerNormalizesEmail() throws Exception {
        String email = "  USER@Example.com  ";
        mockMvc.perform(post("/api/v1/auth/register")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "name": "Test User",
                        "email": "%s",
                        "password": "Password123!"
                    }
                    """.formatted(email)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.user.email").value("user@example.com"));

        assertTrue(userRepository.findByEmail("user@example.com").isPresent());
    }

    @Test
    void registerRejectsBlankName() throws Exception{
        mockMvc.perform(post("/api/v1/auth/register")
                        .with(csrf())
                        .contentType("application/json")
                        .content("""
                    {
                        "name": "      ",
                        "email": "blank@gmail.com",
                        "password": "123456"
                    }
                    """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("VALIDATION_ERROR"));
    }

    @Test
    void registerRejectsCaseInsensitiveDuplicate() throws Exception{
        User user = userRepository.insertUser(
                "Test User",
                "user@example.com",
                "Password123!");

        mockMvc.perform(post("/api/v1/auth/register")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "name": "Test User",
                        "email": "USER@EXAMPLE.COM",
                        "password": "Password123!"
                    }
                    """))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.error").value("EMAIL_ALREADY_EXISTS"));
    }

    @Test
    void registerRejectsPasswordOverBcryptLimit() throws Exception{
        String password = "a".repeat(73);
        mockMvc.perform(post("/api/v1/auth/register")
                        .with(csrf())
                        .contentType("application/json")
                        .content("""
                    {
                        "name": "test pass",
                        "email": "blank@gmail.com",
                        "password": "%s"
                    }
                    """.formatted(password)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("VALIDATION_ERROR"));
    }

    @Test
    void loginWithCorrectCredentials() throws Exception{
        User user = userRepository.insertUser(
                "login user",
                "login@gmail.com",
                passwordEncoder.encode("pass12345678")
        );

        mockMvc.perform(post("/api/v1/auth/login")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "email" : "login@gmail.com",
                        "password" : "pass12345678"
                    }
                    """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.user.id")
                        .value(user.getUserId().intValue()))
                .andExpect(jsonPath("$.data.user.name")
                        .value("login user"))
                .andExpect(jsonPath("$.data.user.email")
                        .value("login@gmail.com"))
                .andExpect(jsonPath("$.data.user.role")
                        .value("USER"))
                .andExpect(jsonPath("$.data.user.passwordHash")
                        .doesNotExist())
                .andExpect(jsonPath("$.data.user.password")
                        .doesNotExist());
    }

    @Test
    void loginWithWrongPassword() throws Exception{
        User user = userRepository.insertUser(
                "Login User",
                "wrongpassword@example.com",
                passwordEncoder.encode("Password123!")
        );

        mockMvc.perform(post("/api/v1/auth/login")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "email" : "wrongpassword@example.com",
                        "password" : "WrongPass123"
                    }
                    """))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.error")
                        .value("INVALID_CREDENTIALS"))
                .andExpect(jsonPath("$.message")
                        .value("Email hoặc mật khẩu không chính xác."));
    }

    @Test
    void loginWithUnknownEmail() throws Exception {
        mockMvc.perform(post("/api/v1/auth/login")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "email": "unknown-login@example.com",
                        "password": "Password123!"
                    }
                    """))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.error")
                        .value("INVALID_CREDENTIALS"))
                .andExpect(jsonPath("$.message")
                        .value("Email hoặc mật khẩu không chính xác."));
    }

    @Test
    void loginWithoutCsrfIsForbidden() throws Exception{
        mockMvc.perform(post("/api/v1/auth/login")
                .contentType("application/json")
                .content("""
                    {
                        "email": "login@example.com",
                        "password": "Password123!"
                    }
                    """))
                .andExpect(status().isForbidden());
    }

    @Test
    void loginNormalizesEmail() throws Exception{
        User user = userRepository.insertUser(
                "login user",
                "login@example.com",
                passwordEncoder.encode("password123")
        );

        mockMvc.perform(post("/api/v1/auth/login")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "email" : " LOGIN@Example.com ",
                        "password" : "password123"
                    }
                    """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.user.email")
                        .value("login@example.com"));
    }

    @Test
    void loginRejectsDeletedUser() throws Exception{
        User user = userRepository.insertUser(
                "delete user",
                "delete@example.com",
                passwordEncoder.encode("password123")
        );

        userRepository.deleteById(user.getUserId());

        mockMvc.perform(post("/api/v1/auth/login")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "email" : "delete@example.com",
                        "password" : "password123"
                    }
                    """))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.error")
                        .value("INVALID_CREDENTIALS"))
                .andExpect(jsonPath("$.message")
                        .value("Email hoặc mật khẩu không chính xác."));
    }

    @Test
    void loginReturnsAdminRole() throws Exception{
        User user = userRepository.insertUser(
                "admin user",
                "admin@example.com",
                passwordEncoder.encode("password123")
        );

        String sql = """
                update users
                set role = 'ADMIN'
                where email = ?""";

        jdbcTemplate.update(sql, user.getEmail());

        mockMvc.perform(post("/api/v1/auth/login")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "email" : "admin@example.com",
                        "password" : "password123"
                    }
                    """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.user.role")
                        .value("ADMIN"));
    }

    @Test
    void loginRejectsInvalidEmail() throws Exception{
        mockMvc.perform(post("/api/v1/auth/login")
                .with(csrf())
                .contentType("application/json")
                .content("""
                    {
                        "email" : "invalid-email",
                        "password" : "password123"
                    }
                    """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.error")
                        .value("VALIDATION_ERROR"));
    }
}
