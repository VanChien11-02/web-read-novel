package vn.audionovel.util;

import org.springframework.jdbc.core.RowMapper;
import vn.audionovel.model.entity.User;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.time.ZoneOffset;

public class UserRowMapper implements RowMapper<User> {

    @Override
    public User mapRow(ResultSet rs, int rowNum) throws SQLException {
        Timestamp createdAt = rs.getTimestamp("create_at");

        return new User(
                rs.getLong("user_id"),
                rs.getString("full_name"),
                rs.getString("email"),
                createdAt == null ? null : createdAt.toLocalDateTime().atOffset(ZoneOffset.ofHours(7))
        );
    }
}
