package vn.audionovel.model.repository;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class DatabaseRepository {
    private final JdbcTemplate jdbcTemplate;

    // Spring tự cung cấp JdbcTemplate thông qua Dependency Injection
    public DatabaseRepository(JdbcTemplate jdbcTemplate){
        this.jdbcTemplate = jdbcTemplate;
    }

    // query db
    public String getCurrentDBName(){
        String sql = "Select current_database()";

        return jdbcTemplate.queryForObject(sql, String.class);
    }
}
