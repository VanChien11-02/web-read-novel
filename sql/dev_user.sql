CREATE table users (
	user_id BIGINT GENERATED ALWAYS AS IDENTITY Primary key,
	full_name VARCHAR(150) NOT NULL,
	email VARCHAR(255) NOT NULL unique,
	role VARCHAR(20) DEFAULT 'USER',
	password_hash VARCHAR(255),
	created_at TIMESTAMPTZ DEFAULT current_timestamp,
	deleted_at TIMESTAMPTZ
	-- is_delete BOOLEAN DEFAULT false chỉ xem được tk đã bị xóa hay chưa, còn đặt time thì biết tk bị xóa khi nào
);

ALTER TABLE users
add constraint users_role_check 
check ("role" in ('USER', 'ADMIN'));

ALTER TABLE users
add CONSTRAINT users_email_normalized
CHECK (email = LOWER(TRIM(email)))

INSERT INTO users(full_name,email,password_hash)
VALUES
	('chien', 'test@gmail.com', '123456')

SELECT * from users

SELECT EXISTS (
	Select * from users
	where email = 'test@gmail.com' AND deleted_at is null;
)

SELECT COUNT(*)
FROM users
WHERE email = 'test@gmail.com';

DROP TABLE users