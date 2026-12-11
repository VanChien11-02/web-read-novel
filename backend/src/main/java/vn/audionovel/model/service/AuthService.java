package vn.audionovel.model.service;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import vn.audionovel.dto.auth.RegisterRequest;
import vn.audionovel.dto.auth.UserResponse;
import vn.audionovel.exception.EmailAlreadyUsedException;
import vn.audionovel.model.entity.User;
import vn.audionovel.model.repository.UserRepository;

import java.util.Locale;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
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
}
