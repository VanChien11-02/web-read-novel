package vn.audionovel.model.entity;

import vn.audionovel.model.entity.enums.Role;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;

public class User {
    private final Long userId;
    private final String fullName;
    private final String email;
    private final String passwordHash;
    private final Role role;
    private final OffsetDateTime createAt;
    private final OffsetDateTime deletedAt;

    public User(Long userId, String fullName, String email, String passwordHash, Role role, OffsetDateTime createAt, OffsetDateTime deletedAt) {
        this.userId = userId;
        this.fullName = fullName;
        this.email = email;
        this.passwordHash = passwordHash;
        this.role = role;
        this.createAt = createAt;
        this.deletedAt = deletedAt;
    }

    public Long getUserId() {
        return userId;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public Role getRole() {
        return role;
    }

    public OffsetDateTime getCreateAt() {
        return createAt;
    }

    public OffsetDateTime getDeletedAt() {
        return deletedAt;
    }

    public boolean isDeleted() {
        return deletedAt != null;
    }
}
