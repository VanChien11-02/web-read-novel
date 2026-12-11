package vn.audionovel.controller;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import vn.audionovel.PostgresIntegrationTest;

import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

// run test
// .\mvnw.cmd -Dtest=AuthTest test
// guestCanCheckAuthenticationStatus -> false(403)
// registerWithoutCsrfIsForbidden -> true(200)

@SpringBootTest
public class AuthTest extends PostgresIntegrationTest {
    @Autowired
    private WebApplicationContext context;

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


}
