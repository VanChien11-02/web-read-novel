package vn.audionovel.security;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import vn.audionovel.model.entity.User;
import vn.audionovel.model.entity.enums.Role;

import java.util.List;

public class NovelPrincipal extends org.springframework.security.core.userdetails.User{
    private final Long userId;
    private final String fullName;
    private final Role role;

    public NovelPrincipal(User user){
        super(user.getEmail(), user.getPasswordHash(),
                List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name())
                )
        );

        this.userId = user.getUserId();
        this.fullName = user.getFullName();
        this.role = user.getRole();
    }

    public Long getUserId() {
        return userId;
    }

    public String getFullName() {
        return fullName;
    }

    public Role getRole() {
        return role;
    }
}
