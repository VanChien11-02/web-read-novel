package vn.audionovel.model.repository;

import org.springframework.dao.support.DataAccessUtils;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import vn.audionovel.model.entity.Users;
import vn.audionovel.ulti.UserRowMapper;

import java.util.List;
import java.util.Optional;

@Repository
public class UserRepository {
    private final JdbcTemplate jdbcTemplate;

    public UserRepository(JdbcTemplate jdbcTemplate){
        this.jdbcTemplate = jdbcTemplate;
    }

    // read all users
//    public List<Map<String, Object>> getAllUsers(){
//        String sql = """
//                Select user_id, full_name, email, create_at, is_delete
//                from table_user
//                order by create_at desc
//                """;
//        return jdbcTemplate.queryForList(sql);
//    }

    public List<Users> getAllUser(){
        String sql = """
                Select user_id, full_name, email, create_at
                from table_user
                where is_delete = False
                order by create_at desc
                """;
        return jdbcTemplate.query(sql, new UserRowMapper());
    }

    // read user by email
//    public Map<String, Object> getUserByEmail(String email){
//        String sql = """
//                Select user_id, full_name, email, create_at, is_delete
//                from table_user
//                where email = ?
//                """;
//        return jdbcTemplate.queryForMap(sql, email);
//    }

    public Optional<Users> getUserByEmail(String email){
        String sql = """
                Select user_id, full_name, email, create_at
                from table_user
                where email = ? and is_delete = False
                """;
        List<Users> users = jdbcTemplate.query(sql, new UserRowMapper(), email);
        return DataAccessUtils.optionalResult(users);
    }

    public boolean emailExists(String email){
        String sql = """
                Select exists(
                    select * 
                    from table_user
                    where email = ? AND is_delete = False
                )""";
        Boolean exists = jdbcTemplate.queryForObject(sql, Boolean.class, email);
        return Boolean.TRUE.equals(exists);
    }

    // insert new user
    public int insertUser(String fullName, String email, String passwordHash){
        String sql = """
                Insert into table_user(full_name, email, password_hash)
                values
                (?,?,?)
                """;
        return jdbcTemplate.update(sql, fullName, email, passwordHash);
    }

    //update name
    public int updateName(Long userId, String fullName){
        String sql = """
                Update table_user
                set full_name = ?
                where user_id = ? AND is_delete = false
                """;
        return jdbcTemplate.update(sql, fullName, userId);
    }

    //delete user
    public int deleteById(Long userId){
        String sql = """
                UPDATE table_user
                set is_delete = True
                where user_id = ? AND is_delete = false
                """;
        return jdbcTemplate.update(sql, userId);
    }
}
