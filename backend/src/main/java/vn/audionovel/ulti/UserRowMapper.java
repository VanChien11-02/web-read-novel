package vn.audionovel.ulti;

import org.springframework.jdbc.core.RowMapper;
import vn.audionovel.model.entity.Users;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;

public class UserRowMapper implements RowMapper<Users> {

    @Override
    public Users mapRow(ResultSet rs, int rowNum) throws SQLException {
        Timestamp createdAt = rs.getTimestamp("create_at");

        return new Users(
                rs.getLong("user_id"),
                rs.getString("full_name"),
                rs.getString("email"),
                createdAt == null ? null : createdAt.toLocalDateTime()
        );
    }
}
