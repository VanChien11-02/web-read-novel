
package vn.audionovel;

import java.sql.*;

public class JdbcPractice {

    public static void main(String[] args) {

        String url = System.getenv("DB_TEST_URL");
        String username = System.getenv("DB_TEST_USERNAME");
        String password = System.getenv("DB_TEST_PASSWORD");

        String sql = """
                SELECT user_id, full_name, email, create_at
                FROM table_user
                WHERE email = ?
                """;

        // try-with-resources tự động đóng Connection,
        // PreparedStatement và ResultSet.
        try (
                Connection connection =
                        DriverManager.getConnection(url, username, password);

                PreparedStatement statement =
                        connection.prepareStatement(sql)
        ) {

            statement.setString(1, "chiendev2006@gmail.com");

            try (ResultSet resultSet = statement.executeQuery()) {

                while (resultSet.next()) {


                    long id = resultSet.getLong("user_id");
                    String fullName = resultSet.getString("full_name");
                    String email = resultSet.getString("email");
                    Timestamp createAt = resultSet.getTimestamp("create_at");

                    System.out.println("ID: " + id);
                    System.out.println("Name: " + fullName);
                    System.out.println("Email: " + email);
                    System.out.println("Create At: " + createAt);
                }
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}
