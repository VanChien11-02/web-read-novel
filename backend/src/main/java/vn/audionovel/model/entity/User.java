package vn.audionovel.model.entity;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;

public class User {
    private Long userId;
    private String fullName;
    private String email;
    private OffsetDateTime createAt;

    public User(){}

    public User(Long userId, String fullName, String email, OffsetDateTime createAt){
        this.userId = userId;
        this.fullName = fullName;
        this.email = email;
        this.createAt = createAt;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public OffsetDateTime getCreateAt() {
        return createAt;
    }

    public void setCreateAt(OffsetDateTime createAt) {
        this.createAt = createAt;
    }
}
