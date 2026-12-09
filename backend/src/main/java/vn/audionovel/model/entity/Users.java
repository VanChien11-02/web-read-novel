package vn.audionovel.model.entity;


import java.time.LocalDateTime;

public class Users {
    private Long userId;
    private String fullName;
    private String email;
    private LocalDateTime createAt;

    public Users(){}

    public Users(Long userId, String fullName, String email, LocalDateTime createAt){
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

    public LocalDateTime getCreateAt() {
        return createAt;
    }

    public void setCreateAt(LocalDateTime createAt) {
        this.createAt = createAt;
    }
}
