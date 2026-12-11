package vn.audionovel.dto.auth;

import vn.audionovel.model.entity.User;
import vn.audionovel.model.entity.enums.Role;

public record UserResponse (Long id, String name, String email, Role role){
    // Static Factory Method
    public static UserResponse from(User user){
        return new UserResponse(
                user.getUserId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole()
        );
    }
}
