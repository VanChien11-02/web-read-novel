package vn.audionovel.model.repository;

import org.springframework.dao.support.DataAccessUtils;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import vn.audionovel.model.entity.User;
import vn.audionovel.util.UserRowMapper;

import java.util.List;
import java.util.Optional;

@Repository
public class UserRepository {
    private final JdbcTemplate jdbcTemplate;

    private final UserRowMapper rowMapper = new UserRowMapper();

    private static final String USER_COLUMNS = "user_id, full_name, email, password_hash, role, created_at, deleted_at";

    public UserRepository(JdbcTemplate jdbcTemplate){
        this.jdbcTemplate = jdbcTemplate;
    }

    // read all users
//    public List<Map<String, Object>> getAllUsers(){
//        String sql = """
//                Select user_id, full_name, email, created_at, deleted_at
//                from users
//                order by created_at desc
//                """;
//        return jdbcTemplate.queryForList(sql);
//    }

    public List<User> getAllUser(){
        String sql = "Select " + USER_COLUMNS + """ 
                 from users
                where deleted_at is null
                order by created_at desc
                """;
        return jdbcTemplate.query(sql, new UserRowMapper());
    }

    public Optional<User> findByEmail(String email){
        String sql = "SELECT " + USER_COLUMNS + """
                 FROM users
                WHERE email = ? AND deleted_at IS NULL
                """;
        List<User> users = jdbcTemplate.query(sql, rowMapper, email);
        return DataAccessUtils.optionalResult(users);
    }

    public Optional<User> findById(Long userId){
        String sql = "SELECT " + USER_COLUMNS + """ 
                 FROM users
                WHERE user_id = ? AND deleted_at IS NULL
                """;
        List<User> users = jdbcTemplate.query(sql, rowMapper, userId);
        return DataAccessUtils.optionalResult(users);
    }

    public boolean emailExists(String email){
        String sql = """
                Select exists(
                    select 1
                    from users
                    where email = ?
                )""";
        Boolean exists = jdbcTemplate.queryForObject(sql, Boolean.class, email);
        return Boolean.TRUE.equals(exists);
    }

    // insert new user
    public User insertUser(String fullName, String email, String passwordHash){
        String sql = """
                Insert into users(full_name, email, password_hash)
                values
                (?,?,?)
                RETURNING
                """ + USER_COLUMNS;
        return jdbcTemplate.queryForObject(sql, rowMapper, fullName, email, passwordHash);
    }

    //update name
    public int updateName(Long userId, String fullName){
        String sql = """
                Update users
                set full_name = ?
                where user_id = ? AND deleted_at is null
                """;
        return jdbcTemplate.update(sql, fullName, userId);
    }

    //delete user
    public int deleteById(Long userId){
        String sql = """
                UPDATE users
                set deleted_at = CURRENT_TIMESTAMP
                where user_id = ? AND deleted_at is null
                """;
        return jdbcTemplate.update(sql, userId);
    }
}
