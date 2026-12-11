package vn.audionovel.model.repository;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;
import vn.audionovel.PostgresIntegrationTest;

import java.time.OffsetDateTime;

import static org.junit.jupiter.api.Assertions.*;

//.\mvnw.cmd "-Dtest=UserSchemaTest" test

@SpringBootTest
@Transactional
public class UserSchemaTest extends PostgresIntegrationTest {
    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    void newUserHasDefaultRole(){
        String sql = """
                Insert into users(full_name, email, password_hash)
                values (?,?,?)
                returning role""";

        String role = jdbcTemplate.queryForObject(
                sql,
                String.class,
                "Test user",
                "user@example.com",
                "test_hash"
        );

        assertEquals("USER",role);
    }

    @Test
    void duplicateEmailIsRejected() {
        String sql = """
                insert into users(full_name, email, password_hash)
                values(?,?,?)""";

        jdbcTemplate.update(
                sql,
                "User A",
                "duplicate@example.com",
                "test_hash");

        assertThrows(
                DuplicateKeyException.class,
                () -> jdbcTemplate.update(
                        sql,
                        "User B",
                        "duplicate@example.com",
                        "test_hash"
                )
        );
    }

    @Test
    void invalidRoleIsRejected(){
        String sql = """
                insert into users(full_name, email, role, password_hash)
                values(?,?,?,?)""";
        assertThrows(
                DataIntegrityViolationException.class,
                () -> jdbcTemplate.update(
                        sql,
                        "test admin",
                        "admin@test.com",
                        "SUPER_ADMIN",
                        "12345"
                )
        );
    }

    @Test
    void insertEmailNotNormalization(){
        String sql = """
                insert into users(full_name, email, password_hash)
                values(?,?,?)""";
        assertThrows(
                DataIntegrityViolationException.class,
                () -> jdbcTemplate.update(
                        sql,
                        "test admin",
                        "TEST@test.com ",
                        "12345"
                )
        );
    }

    @Test
    void checkCreateAtDefault(){
        String sql = """
                Insert into users(full_name, email, password_hash)
                values (?,?,?)
                returning created_at""";

        OffsetDateTime createdAt = jdbcTemplate.queryForObject(
                sql,
                OffsetDateTime.class,
                "test2",
                "test2@gmail.com",
                "1234");
        assertNotNull(createdAt);
    }


    @Test
    void checkSoftDelete() {

        // 1. Insert tài khoản và lấy user_id
        String insertSql = """
            INSERT INTO users(full_name, email, password_hash)
            VALUES (?, ?, ?)
            RETURNING user_id
            """;

        Long userId = jdbcTemplate.queryForObject(
                insertSql,
                Long.class,
                "Soft Delete User",
                "softdelete@example.com",
                "test_hash"
        );

        assertNotNull(userId);

        // 2. Kiểm tra tài khoản đang hoạt động
        String activeSql = """
            SELECT COUNT(*)
            FROM users
            WHERE user_id = ?
              AND deleted_at IS NULL
            """;

        Long activeBefore = jdbcTemplate.queryForObject(
                activeSql,
                Long.class,
                userId
        );

        assertEquals(1L, activeBefore);

        // 3. Thực hiện Soft Delete
        String deleteSql = """
            UPDATE users
            SET deleted_at = CURRENT_TIMESTAMP
            WHERE user_id = ?
            """;

        int affectedRows = jdbcTemplate.update(
                deleteSql,
                userId
        );

        assertEquals(1, affectedRows);

        // 4. Kiểm tra tài khoản vẫn tồn tại trong DB
        String countSql = """
            SELECT COUNT(*)
            FROM users
            WHERE user_id = ?
            """;

        Long totalCount = jdbcTemplate.queryForObject(
                countSql,
                Long.class,
                userId
        );

        assertEquals(1L, totalCount);

        // 5. Kiểm tra tài khoản không còn hoạt động
        Long activeCount = jdbcTemplate.queryForObject(
                activeSql,
                Long.class,
                userId
        );

        assertEquals(0L, activeCount);
    }

}
