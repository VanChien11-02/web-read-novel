package vn.audionovel.model.service;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import vn.audionovel.model.entity.User;
import vn.audionovel.model.repository.UserRepository;
import vn.audionovel.security.NovelPrincipal;

import java.util.Locale;

@Service
public class NovelUserDetailsService implements UserDetailsService {
    private final UserRepository userRepository;

    public NovelUserDetailsService(UserRepository userRepository){
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        String email = username.strip().toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmail(email).orElseThrow(() ->
                new UsernameNotFoundException("User not found")
        );

        return new NovelPrincipal(user);
    }
}
