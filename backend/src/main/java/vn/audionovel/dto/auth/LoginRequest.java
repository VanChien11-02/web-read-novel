package vn.audionovel.dto.auth;

import jakarta.validation.constraints.*;

import java.nio.charset.StandardCharsets;

public record LoginRequest(
        @NotBlank(message = "email không được để trống")
        @Email(message = "email không hợp lệ")
        @Size(max = 255) String email,

        @NotBlank(message = "Mật khẩu không được để trống")
        String password
) {
    public LoginRequest {
        email = email == null ? null : email.strip();
    }

    @AssertTrue(message = "Mật khẩu không được vượt quá 72 byte UTF-8")
    public boolean isPasswordWithinBcryptLimit() {
        return password == null ||
                password.getBytes(StandardCharsets.UTF_8).length <= 72;
    }
}
