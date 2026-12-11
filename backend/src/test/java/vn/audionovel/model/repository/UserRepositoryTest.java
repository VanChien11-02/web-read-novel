package vn.audionovel.model.repository;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;
import vn.audionovel.PostgresIntegrationTest;
import vn.audionovel.model.entity.User;
import vn.audionovel.model.entity.enums.Role;

import static org.junit.jupiter.api.Assertions.*;

// .\mvnw.cmd "-Dtest=UserRepositoryTest" test

@SpringBootTest
@Transactional
public class UserRepositoryTest extends PostgresIntegrationTest {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    void insertUserReturnsCreatedUser(){
        User user = userRepository.insertUser(
                "test user",
                "repository@example.com",
                "test_hash"
        );

        assertNotNull(user.getUserId());
        assertEquals("test user", user.getFullName());
        assertEquals("repository@example.com", user.getEmail());
        assertEquals("test_hash", user.getPasswordHash());
        assertEquals(Role.USER, user.getRole());
        assertNotNull(user.getCreateAt());
        assertFalse(user.isDeleted());
    }

    @Test
    void findByEmailReturnsExistingUser(){
        User created = userRepository.insertUser(
                "Test User",
                "find@example.com",
                "test_hash"
        );

        User found = userRepository.findByEmail("find@example.com").orElseThrow();

        assertEquals(Role.USER, found.getRole());
    }

    @Test
    void findByEmailReturnsEmptyWhenNotFound(){
        assertTrue(userRepository.findByEmail("Unknow@gmail.com").isEmpty());
    }

    @Test
    void emailExistsReturnsCorrectResult(){
        assertFalse(userRepository.emailExists("exists@example.com"));

        userRepository.insertUser(
                "Test User",
                "exists@example.com",
                "test_hash"
        );

        assertTrue(userRepository.emailExists("exists@example.com"));
    }

    @Test
    void updateNameChangesStoredName() {
        User user = userRepository.insertUser(
                "Old Name",
                "update@example.com",
                "test_hash"
        );

        int affectedRows = userRepository.updateName(
                user.getUserId(),
                "New Name"
        );

        assertEquals(1, affectedRows);

        User updated = userRepository
                .findById(user.getUserId())
                .orElseThrow();

        assertEquals("New Name", updated.getFullName());
    }

    @Test
    void deletedUserCannotBeFound() {
        User user = userRepository.insertUser(
                "Deleted User",
                "deleted@example.com",
                "test_hash"
        );

        jdbcTemplate.update("""
                UPDATE users
                SET deleted_at = CURRENT_TIMESTAMP
                WHERE user_id = ?
                """, user.getUserId());

        assertTrue(userRepository.findByEmail(user.getEmail()).isEmpty());

        assertTrue(userRepository.findById(user.getUserId()).isEmpty());

        assertTrue(userRepository.emailExists(user.getEmail()));
    }

    @Test
    void findByIdWhenNotFound(){
        assertTrue(userRepository.findById(-1L).isEmpty());
    }

    @Test
    void adminRoleIsMappedCorrectly(){
        User user = userRepository.insertUser(
                "admin user",
                "repository_admin@example.com",
                "test_hash"
        );

        jdbcTemplate.update("""
                UPDATE users
                SET role = 'ADMIN'
                WHERE user_id = ?
                """, user.getUserId());

        User updatedUser = userRepository.findById(user.getUserId()).orElseThrow();
        assertEquals(Role.ADMIN, updatedUser.getRole());
    }

    @Test
    void cannotUpdateDeletedUser(){
        User user = userRepository.insertUser(
                "delete user",
                "repository_delete@example.com",
                "test_hash"
        );

        jdbcTemplate.update("""
                Update users
                set deleted_at = CURRENT_TIMESTAMP
                where user_id=?""", user.getUserId());

        int affect = userRepository.updateName(user.getUserId(),"hello");
        assertEquals(0,affect);
    }

    @Test
    void duplicateEmailIsRejectedByRepository(){
        User user = userRepository.insertUser(
                "same user",
                "repository_same@example.com",
                "test_hash"
        );

        assertThrows(DuplicateKeyException.class, () -> userRepository.insertUser(
                "same user",
                "repository_same@example.com",
                "test_hash"));
    }
}
