package vn.audionovel.model.service;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import vn.audionovel.dto.auth.LoginRequest;
import vn.audionovel.dto.auth.RegisterRequest;
import vn.audionovel.dto.auth.UserResponse;
import vn.audionovel.exception.EmailAlreadyUsedException;
import vn.audionovel.model.entity.User;
import vn.audionovel.model.repository.UserRepository;
import vn.audionovel.security.NovelPrincipal;

import java.util.Locale;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
    }

    public UserResponse register(RegisterRequest request){
        String email = request.email().strip().toLowerCase(Locale.ROOT);

        // check email exists
        if(userRepository.emailExists(email)){
            throw new EmailAlreadyUsedException();
        }

        // hash password
        String passwordHash = passwordEncoder.encode(request.password());

        // create account
        try {
            User user = userRepository.insertUser(request.name(), email, passwordHash);

            return UserResponse.from(user);
        } catch (DuplicateKeyException e){
            throw new EmailAlreadyUsedException();
        }
    }

    public UserResponse login(LoginRequest request){
        String email = request.email().strip().toLowerCase(Locale.ROOT);

        // tạo yêu cầu xác thực
        Authentication authenticationRequest = UsernamePasswordAuthenticationToken.unauthenticated(email, request.password());

        // send request to AuthenticationManager
        Authentication authenticationResult = authenticationManager.authenticate(authenticationRequest);

        // lấy thông tin của user đã được xác thực
        NovelPrincipal principal = (NovelPrincipal) authenticationResult.getPrincipal();

        // chuyển Principal to DTO
        return new UserResponse(
                principal.getUserId(),
                principal.getFullName(),
                principal.getUsername(),
                principal.getRole()
        );
    }
}
