package vn.audionovel.controller;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.audionovel.dto.auth.LoginRequest;
import vn.audionovel.dto.auth.RegisterRequest;
import vn.audionovel.dto.auth.UserResponse;
import vn.audionovel.model.service.AuthService;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService){
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request){
        UserResponse user = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of(
                        "success", true,
                        "message", "Đăng ký tài khoản thành công!",
                        "data", Map.of("user", user))
                );
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        UserResponse user = authService.login(request);

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "message", "Đăng nhập thành công!",
                        "data", Map.of("user", user)
                )
        );
    }
}
