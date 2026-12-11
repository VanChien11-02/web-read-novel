# Task 1 — Tiến trình triển khai Authentication

> Cập nhật: 11/12/2026 · Dự án web-read-novel

## 1. Thông tin và phạm vi

- Repository: [VanChien11-02/web-read-novel](https://github.com/VanChien11-02/web-read-novel)
- Branch: [`codex/backend-spring-postgres`](https://github.com/VanChien11-02/web-read-novel/tree/codex/backend-spring-postgres)
- Commit đối chiếu gần nhất: [`dfa8210`](https://github.com/VanChien11-02/web-read-novel/commit/dfa82105004944b5684f14fd267e8f626324a55a) — `feat: implement user entity and JDBC repository`.
- Plan gốc: `2026-12-03-nhap-doc-va-duyet-tung-chuong.md`, Việc 1.
- Đặc tả API: `docs/AUTH_SESSION_AND_SYNC.md`.
- Stack thực tế: Java 21, Spring Boot 4.2.0 (theo pom.xml), Spring MVC, Spring Security, JdbcTemplate, PostgreSQL, Flyway, Maven Wrapper; frontend React/Vite.
- Mục tiêu: người dùng đăng ký/đăng nhập bằng session cookie; quyền USER/ADMIN do server quyết định; guest có thể kiểm tra trạng thái phiên và đọc nội dung công khai khi Task 2 hoàn thành.

**Trạng thái:** hoàn thành nội dung học 1.1–1.3 (3/10 bài); chuẩn bị Bài 1.4. Task 1 chưa hoàn tất. Có hai lỗi nhỏ cần xử lý trước khi tiếp tục (mục 5). Tỉ lệ 3/10 chỉ là tiến độ bài học, không phải mức hoàn thiện nghiệp vụ hay bảo mật.

## 2. Roadmap bài học

| Bài | Nội dung | Trạng thái |
| --- | --- | --- |
| 1.1 | Database test, Spring test context, MockMvc, TDD | Đã học; test RED như dự kiến |
| 1.2 | Database schema, Flyway, constraint, index | Đã học; 6 test pass theo log đã gửi |
| 1.3 | Entity, Enum, RowMapper, JdbcTemplate Repository | Đã học; 10 test pass theo log đã gửi; cần xác nhận DB test |
| 1.4 | Register API, DTO, Validation, BCrypt, Service, Controller | Tiếp theo — chưa triển khai |
| 1.5 | Login, AuthenticationManager, kiểm tra mật khẩu | Chưa làm |
| 1.6 | SecurityContext, session/cookie, tự đăng nhập sau đăng ký | Chưa làm |
| 1.7 | GET /auth/me, logout, vòng đời phiên | Chưa làm |
| 1.8 | RBAC, CSRF endpoint, bảo vệ API và HTTP status | Chưa làm |
| 1.9 | Rate limit PostgreSQL, atomic SQL, Retry-After | Chưa làm |
| 1.10 | Integration test toàn Task 1, Vite proxy, README | Chưa làm |

## 3. Nhật ký triển khai

### Bài 1.1 — Thiết lập kiểm thử

- [x] Tạo nền tảng Spring Boot, JDBC, Maven Wrapper và SecurityFilterChain.
- [x] Sửa thứ tự tham số SQL trong `updateName()`.
- [x] Đồng bộ `DatabaseController` với `/api/v1/db/ping`.
- [x] Tạo `PostgresIntegrationTest` để yêu cầu `TEST_DB_URL`, `TEST_DB_USERNAME`, `TEST_DB_PASSWORD`, kiểm tra URL test và đăng ký datasource động.
- [x] Tạo hai test MockMvc đầu tiên trong `AuthTest`.
- [x] Quan sát RED: `guestCanCheckAuthenticationStatus` mong đợi 200 nhưng nhận 403; `registerWithoutCsrfIsForbidden` pass.
- [ ] Xác nhận tất cả integration test kế thừa cấu hình riêng; hiện còn `UserRepositoryTest` chưa kế thừa tại commit đối chiếu.

Kiến thức: DI, IoC, JDBC, Spring Security filter chain, MockMvc, TDD, profile test, cách tách database dev và test.

### Bài 1.2 — Database Design & Flyway

- [x] Tạo `backend/src/main/resources/db/migration/V1__accounts.sql`.
- [x] Tạo bảng `users`, PRIMARY KEY/IDENTITY, UNIQUE(email), role mặc định USER, CHECK role/email, TIMESTAMPTZ và soft delete.
- [x] Viết 6 schema test: default role, duplicate email, invalid role, email chưa chuẩn hóa, thời gian mặc định, soft delete.
- [x] Quan sát Flyway history: version `1`, description `accounts`, script `V1__accounts.sql`, checksum `924251561`, success `true` (ảnh pgAdmin do người dùng gửi).
- [x] Kết quả báo cáo: 6 tests, 0 failures, 0 errors, 0 skipped, BUILD SUCCESS.
- [ ] Chạy lại schema test sau sửa cấu hình test và bổ sung test `current_database()` / `current_user` nếu chưa làm; log cũ không xác nhận môi trường DB.

Commit: [`602995f`](https://github.com/VanChien11-02/web-read-novel/commit/602995f3d6a90ce334d92e3591a23735c8b80d74) — `feat: initialize account schema with Flyway`.

### Bài 1.3 — Entity, RowMapper, Repository

- [x] Đổi `Users` thành `User`, package `ulti` thành `util`.
- [x] User dùng các trường final và constructor; thêm passwordHash, role, deletedAt, `isDeleted()`.
- [x] Tạo `model/entity/enums/Role.java` với USER và ADMIN.
- [x] RowMapper đọc `created_at`, `deleted_at` trực tiếp bằng `OffsetDateTime.class`.
- [x] Repository dùng `INSERT ... RETURNING`, `Optional<User>`, `SELECT EXISTS`, điều kiện `deleted_at IS NULL` khi tìm/cập nhật tài khoản hoạt động.
- [x] `emailExists()` kiểm tra cả bản ghi xóa mềm, phù hợp UNIQUE(email) hiện tại.
- [x] Viết 10 repository test, gồm 6 test chính và 4 bài tập bổ sung.
- [x] Kết quả báo cáo: 10 tests, 0 failures, 0 errors, 0 skipped, BUILD SUCCESS.
- [ ] Sửa `getAllUser()` còn dùng `ORDER BY create_at` và bổ sung test nếu giữ phương thức này.
- [ ] Cho `UserRepositoryTest` kế thừa `PostgresIntegrationTest` rồi chạy lại.

Kiến thức: POJO, Enum, immutable fields, Repository Pattern, RowMapper, Optional, parameter binding, UNIQUE và race condition, `query()` / `queryForObject()` / `update()`.

## 4. Schema và cấu trúc hiện tại

Schema thực tế của V1 (không đổi lại tên cột theo ví dụ trước đây):

| Cột | Kiểu/ràng buộc |
| --- | --- |
| user_id | BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY |
| full_name | VARCHAR(150) NOT NULL |
| email | VARCHAR(255) NOT NULL UNIQUE; CHECK email = LOWER(TRIM(email)) |
| password_hash | VARCHAR(255) NOT NULL |
| role | VARCHAR(20) NOT NULL DEFAULT 'USER'; CHECK USER/ADMIN |
| created_at | TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP |
| deleted_at | TIMESTAMPTZ nullable |

Không có `updated_at` trong V1. Không chỉnh sửa migration đã áp dụng tùy tiện. Các migration bổ sung dành cho rate limit/session cần chọn phiên bản không xung đột V2 của Task 2 (ví dụ V1.1, V1.2).

```text
backend/src/
├── main/
│   ├── java/vn/audionovel/
│   │   ├── config/SecurityConfig.java
│   │   ├── controller/DatabaseController.java
│   │   ├── model/
│   │   │   ├── entity/User.java
│   │   │   ├── entity/enums/Role.java
│   │   │   ├── repository/DatabaseRepository.java
│   │   │   ├── repository/UserRepository.java
│   │   │   └── service/DatabaseService.java
│   │   └── util/UserRowMapper.java
│   └── resources/
│       ├── application.yaml
│       └── db/migration/V1__accounts.sql
└── test/java/vn/audionovel/
    ├── PostgresIntegrationTest.java
    ├── NovelApplicationTests.java
    ├── controller/AuthTest.java
    └── model/repository/
        ├── UserSchemaTest.java
        └── UserRepositoryTest.java
```

`User` hiện dùng getter `getCreateAt()` (không phải `getCreatedAt()`); enum nằm tại `vn.audionovel.model.entity.enums.Role`. `insertUser(fullName, email, passwordHash)` trả về User và không nhận role từ client.

## 5. Việc cần sửa / kiểm chứng

- [ ] Trong `UserRepositoryTest`, import `vn.audionovel.PostgresIntegrationTest` và thêm `extends PostgresIntegrationTest`.
- [ ] Sửa `getAllUser()` từ `ORDER BY create_at DESC` thành `ORDER BY created_at DESC`.
- [ ] Kiểm tra tên DB và role thực tế bằng `SELECT current_database(), current_user;` trong test. `PostgresIntegrationTest` đã sửa đúng key `spring.datasource.url` ở commit dfa8210.
- [ ] Chạy lại cả `UserSchemaTest,UserRepositoryTest` trên database test. Kỳ vọng 16 test pass (17 nếu bổ sung một test xác nhận DB, chưa tính test mới khác).
- [ ] Xác nhận database role test không có quyền truy cập dữ liệu dev. Không commit mật khẩu hoặc dùng tài khoản superuser cho test.
- [ ] Xóa import không dùng nếu muốn; không trả trực tiếp Entity chứa `passwordHash` qua REST API.
- [ ] `deleteById()` hiện chỉ soft delete; chưa phải nghiệp vụ vô hiệu hóa tài khoản hoàn chỉnh (thu hồi session, vô hiệu thông tin xác thực và ẩn danh hóa).

## 6. Bài 1.4 — Kế hoạch triển khai tiếp

- [ ] Viết thêm test đăng ký vào `AuthTest`: 201, role do server cấp, hash không phải plaintext và `matches()` đúng, không lộ hash/password trong JSON, trùng email 409, dữ liệu sai 400, giới hạn byte BCrypt, giữ test thiếu CSRF 403.
- [ ] Tạo DTO `RegisterRequest` (`name`, `email`, `password`), `UserResponse` (`id`, `name`, `email`, `role`) và response có `success`, `message`, `data`.
- [ ] Bean Validation: name 2–100 ký tự theo đặc tả API dù DB cho phép 150; email hợp lệ, tối đa 255; password tối thiểu 8 ký tự và tối đa 72 byte UTF-8 khi dùng BCrypt.
- [ ] Chuẩn hóa email bằng trim/strip và lowercase với Locale.ROOT; không sửa đổi mật khẩu người dùng.
- [ ] Khai báo `PasswordEncoder` dùng BCrypt cost 12 theo đặc tả; không lưu plaintext, không log mật khẩu/hash.
- [ ] Tạo `AuthService`: kiểm tra email đã dùng, encode, insert, chuyển DuplicateKeyException thành lỗi email trùng để xử lý cả race condition.
- [ ] Tạo `AuthController`: POST `/api/v1/auth/register` trả 201, response DTO an toàn; xử lý lỗi 400/409.
- [ ] Cho guest gọi POST register bằng permitAll; giữ CSRF, test hợp lệ sử dụng `.with(csrf())`.
- [ ] Chạy nhóm test register đến GREEN; test `/auth/me` vẫn RED đến Bài 1.7.

Phạm vi tạm thời: Bài 1.4 mới tạo tài khoản, chưa tự đăng nhập hoặc cấp cookie xác thực. Hợp đồng cuối Task 1 yêu cầu đăng ký thành công tạo phiên; bổ sung ở Bài 1.6. Không mở chức năng cho người dùng thật khi session, CSRF flow và rate limiting chưa hoàn tất.

Commit đề xuất: `feat: implement user registration with BCrypt and validation`.

## 7. Checklist nghiệm thu Task 1 theo plan gốc

- [ ] Test rolesComeFromServer: request gửi role=ADMIN không nhận quyền ADMIN.
- [ ] Đăng ký và đăng nhập cấp session cookie; HttpOnly, Secure ở production; SameSite và thời hạn theo thiết kế đã thống nhất.
- [ ] GET `/api/v1/auth/me` trả 200 cho guest và dữ liệu user/role cho phiên hợp lệ.
- [ ] GET `/api/v1/auth/csrf` cấp token trước request ghi, kể cả đăng nhập; refresh token khi cần.
- [ ] Logout thu hồi phiên; POST thiếu CSRF trả 403; phân biệt 401/403 theo quyền truy cập.
- [ ] Chốt phương án lưu phiên: đặc tả cũ dùng sid + hash token trong user_sessions, không mặc nhiên coi HttpSession là tương đương.
- [ ] Rate limit register: 5 request/IP/giờ; login: 30 request/IP và 10 request/email chuẩn hóa mỗi 15 phút.
- [ ] Rate limit PostgreSQL cập nhật nguyên tử, 429 + Retry-After, cửa sổ mới cho phép thử lại; email chưa đăng ký theo cùng quy tắc; dọn cửa sổ hết hạn, xử lý IP proxy tin cậy.
- [ ] Admin cấp quyền qua thao tác quản trị PostgreSQL có hướng dẫn README; không có role tùy chọn trong đăng ký.
- [ ] Vite proxy `/api` sang backend; cập nhật README cách thiết lập DB dev/test và cấu hình an toàn.
- [ ] Toàn bộ AuthTest pass trên PostgreSQL test; commit cuối task `feat: authenticate chapter contributors and reviewers`.

OTP, xác minh email, đồng bộ giữa thiết bị, audio/TTS: ngoài phạm vi mốc hiện tại.

## 8. Lệnh kiểm thử (PowerShell, từ thư mục backend)

```powershell
# Điền thông tin local, không commit giá trị thật.
$env:TEST_DB_URL="jdbc:postgresql://localhost:5432/web_read_novel_test"
$env:TEST_DB_USERNAME="novel_test"
$env:TEST_DB_PASSWORD="<local-test-password>"

.\mvnw.cmd "-Dtest=UserSchemaTest,UserRepositoryTest" test
.\mvnw.cmd "-Dtest=AuthTest#register*+rolesComeFromServer" test
.\mvnw.cmd -Dtest=AuthTest test
```

Lệnh thứ hai dùng sau khi thêm test đăng ký. Lệnh cuối vẫn có thể fail trước khi hoàn thành các phần Auth còn lại.

## 9. Nguồn và giới hạn kiểm chứng

- Plan gốc và đặc tả Authentication trong repo xác định phạm vi chức năng.
- GitHub branch/commit nêu trên được đọc trực tiếp để đối chiếu mã nguồn.
- Kết quả 2 test (1 fail dự kiến), 6 schema test pass, 10 repository test pass và ảnh Flyway là báo cáo của người dùng, không phải kết quả chạy lại độc lập.
- Tài liệu này không xác nhận đã kiểm tra PostgreSQL trên máy người dùng, không xác nhận test đã chạy đúng DB cho các lần chưa kế thừa cấu hình riêng, và không đánh dấu Task 1 hoàn thành trước nghiệm thu.
