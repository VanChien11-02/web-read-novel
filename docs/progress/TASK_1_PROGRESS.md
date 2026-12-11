# Task 1 — Tiến trình triển khai Authentication

> Cập nhật: 11/12/2026 · Dự án web-read-novel

## 1. Thông tin và phạm vi

- Repository: [VanChien11-02/web-read-novel](https://github.com/VanChien11-02/web-read-novel)
- Branch: [`codex/backend-spring-postgres`](https://github.com/VanChien11-02/web-read-novel/tree/codex/backend-spring-postgres)
- Commit đối chiếu gần nhất: [`d287624`](https://github.com/VanChien11-02/web-read-novel/commit/d287624479372862e2c450958d4a46b57360c633) — `feat: implement user registration with BCrypt and validation`.
- Plan gốc: `2026-12-03-nhap-doc-va-duyet-tung-chuong.md`, Việc 1.
- Đặc tả API: `docs/AUTH_SESSION_AND_SYNC.md`.
- Stack thực tế: Java 21, Spring Boot 4.2.0 (theo pom.xml), Spring MVC, Spring Security, JdbcTemplate, PostgreSQL, Flyway, Maven Wrapper; frontend React/Vite.
- Mục tiêu: người dùng đăng ký/đăng nhập bằng session cookie; quyền USER/ADMIN do server quyết định; guest có thể kiểm tra trạng thái phiên và đọc nội dung công khai khi Task 2 hoàn thành.

**Trạng thái:** hoàn thành nội dung học 1.1–1.4 (4/10 bài); tiếp theo Bài 1.5. Task 1 chưa hoàn tất. AuthTest: 10/11 pass, một test RED dự kiến vì chưa có `/auth/me`. Tỉ lệ 4/10 chỉ là tiến độ bài học, không phải mức hoàn thiện nghiệp vụ hay bảo mật.

Sổ tay kiến thức đi kèm: [BACKEND_THEORY_NOTES.md](./BACKEND_THEORY_NOTES.md) (nếu đặt hai file cùng thư mục).

## 2. Roadmap bài học

| Bài | Nội dung | Trạng thái |
| --- | --- | --- |
| 1.1 | Database test, Spring test context, MockMvc, TDD | Đã học; test RED như dự kiến |
| 1.2 | Database schema, Flyway, constraint, index | Đã học; 6 test pass theo log đã gửi |
| 1.3 | Entity, Enum, RowMapper, JdbcTemplate Repository | Đã học; 10 test pass theo log đã gửi; đã sửa cấu hình test, cần xác nhận chạy lại |
| 1.4 | Register API, DTO, Validation, BCrypt, Service, Controller | Đã học; 10/11 AuthTest pass, một RED dự kiến |
| 1.5 | Login, AuthenticationManager, kiểm tra mật khẩu | Tiếp theo |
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
- [x] Bốn class integration test đã kế thừa cấu hình riêng ở commit d287624 (đối chiếu mã nguồn các commit; chưa chạy lại độc lập).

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
- [x] Sửa `getAllUser()` dùng `ORDER BY created_at` (d287624).
- [ ] Bổ sung test cho `getAllUser()` nếu giữ phương thức này.
- [x] Cho `UserRepositoryTest` kế thừa `PostgresIntegrationTest` (d287624).
- [ ] Xác nhận chạy lại schema/repository tests trên DB test sau khi sửa.

Kiến thức: POJO, Enum, immutable fields, Repository Pattern, RowMapper, Optional, parameter binding, UNIQUE và race condition, `query()` / `queryForObject()` / `update()`.

Commit Bài 1.3: [`dfa8210`](https://github.com/VanChien11-02/web-read-novel/commit/dfa82105004944b5684f14fd267e8f626324a55a) — `feat: implement user entity and JDBC repository`.

### Bài 1.4 — Register API

- [x] Tạo `RegisterRequest`, `UserResponse` bằng Java record; DTO trả về chỉ có id, name, email, role.
- [x] Validation bằng `@Valid`, `@NotBlank`, `@Size`, `@Email`, `@AssertTrue`; compact constructor strip name/email; password không bị trim.
- [x] `PasswordConfig`: Bean `PasswordEncoder` dùng `BCryptPasswordEncoder(12)`; giới hạn 72 byte UTF-8 cho password.
- [x] `AuthService.register()`: chuẩn hóa email bằng `Locale.ROOT`, kiểm tra trùng, encode, insert, map DTO; bắt `DuplicateKeyException`.
- [x] `AuthController`: POST `/api/v1/auth/register`, trả 201 với `success`, `message`, `data.user`.
- [x] `EmailAlreadyUsedException` và `AuthExceptionHandler`: trả 409 `EMAIL_ALREADY_EXISTS` và 400 `VALIDATION_ERROR`.
- [x] `SecurityConfig`: permitAll riêng POST register, giữ CSRF; form login và HTTP Basic tắt.
- [x] `AuthTest` có 11 test, bao gồm 6 bài tập bổ sung; kế thừa cấu hình test và dùng `@Transactional`.
- [x] Log người dùng: 11 tests, 1 failure, 0 errors, 0 skipped; 10 test pass, riêng `guestCanCheckAuthenticationStatus` nhận 403 thay vì 200. Maven BUILD FAILURE là RED dự kiến.
- [x] Quiz Bài 1.4: 8/8 theo trạng thái trả lời.
- [ ] Bổ sung session tự đăng nhập sau register (1.6), `/auth/me` (1.7), endpoint cấp CSRF (1.8), rate limit (1.9).

**Khác biệt đặc tả:** DTO thực tế cho phép name 2–150 ký tự (khớp VARCHAR(150)), tài liệu AUTH_SESSION_AND_SYNC.md ghi 2–100. Cần chốt và đồng bộ tài liệu; không tự sửa V1. Đây là chức năng đăng ký từng phần, chưa đạt hợp đồng đầy đủ về session cookie.

Commit: [`d287624`](https://github.com/VanChien11-02/web-read-novel/commit/d287624479372862e2c450958d4a46b57360c633) — `feat: implement user registration with BCrypt and validation`.

Kiến thức: DTO, record, compact constructor, static factory method, JSON serialization/deserialization, Bean Validation, BCrypt/salt/cost, Service Layer, REST Controller, exception handling, HTTP status, mass assignment, CSRF và permitAll.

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
│   │   ├── config/
│   │   │   ├── SecurityConfig.java
│   │   │   └── PasswordConfig.java
│   │   ├── controller/
│   │   │   ├── DatabaseController.java
│   │   │   └── AuthController.java
│   │   ├── dto/auth/
│   │   │   ├── RegisterRequest.java
│   │   │   └── UserResponse.java
│   │   ├── exception/
│   │   │   ├── EmailAlreadyUsedException.java
│   │   │   └── AuthExceptionHandler.java
│   │   ├── model/
│   │   │   ├── entity/User.java
│   │   │   ├── entity/enums/Role.java
│   │   │   ├── repository/DatabaseRepository.java
│   │   │   ├── repository/UserRepository.java
│   │   │   ├── service/DatabaseService.java
│   │   │   └── service/AuthService.java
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

- [x] `UserRepositoryTest` đã import và extends `PostgresIntegrationTest`.
- [x] `getAllUser()` đã sửa sang `ORDER BY created_at DESC`.
- [ ] Kiểm tra tên DB và role thực tế bằng `SELECT current_database(), current_user;` trong test. `PostgresIntegrationTest` đã sửa đúng key `spring.datasource.url` ở commit dfa8210.
- [ ] Chạy lại cả `UserSchemaTest,UserRepositoryTest` trên database test. Kỳ vọng 16 test pass (17 nếu bổ sung một test xác nhận DB, chưa tính test mới khác).
- [ ] Xác nhận database role test không có quyền truy cập dữ liệu dev. Không commit mật khẩu hoặc dùng tài khoản superuser cho test.
- [ ] Xóa import không dùng nếu muốn; không trả trực tiếp Entity chứa `passwordHash` qua REST API.
- [ ] `deleteById()` hiện chỉ soft delete; chưa phải nghiệp vụ vô hiệu hóa tài khoản hoàn chỉnh (thu hồi session, vô hiệu thông tin xác thực và ẩn danh hóa).

## 6. Bài 1.5 — Kế hoạch triển khai tiếp (chưa làm)

- [ ] Viết test login thành công, sai mật khẩu, email chưa đăng ký, tài khoản xóa mềm, CSRF thiếu và email chuẩn hóa.
- [ ] Tạo LoginRequest DTO và kiểm tra đầu vào; lưu ý giới hạn BCrypt và không biến đổi password.
- [ ] Tìm hiểu `UserDetails`, `UserDetailsService`, `GrantedAuthority`, `AuthenticationProvider`, `DaoAuthenticationProvider`, `AuthenticationManager`.
- [ ] Kết nối cơ chế xác thực Spring Security với `UserRepository.findByEmail()` và `PasswordEncoder`; vai trò lấy từ DB.
- [ ] Trả 200 khi thông tin xác thực hợp lệ, 401 với thông báo chung khi sai email/password hoặc tài khoản không hoạt động; tránh làm lộ tài khoản tồn tại qua thông báo.
- [ ] Cho phép POST `/api/v1/auth/login` cho guest, vẫn yêu cầu CSRF.
- [ ] Chốt cơ chế lưu phiên trước khi triển khai Bài 1.6. Xác thực thông tin đăng nhập không đồng nghĩa đã lưu SecurityContext/session cho request sau.
- [ ] Viết test vòng đời login/me/logout và tự đăng nhập sau register khi triển khai các bài 1.6–1.7.

Không công khai API cho người dùng thật trước khi hoàn thành session, CSRF flow, rate limit và nghiệm thu Task 1.

## 7. Checklist nghiệm thu Task 1 theo plan gốc

- [x] Test rolesComeFromServer: request gửi role=ADMIN không nhận quyền ADMIN (theo code và log Bài 1.4).
- [ ] Đăng ký và đăng nhập cấp session cookie; HttpOnly, Secure ở production; SameSite và thời hạn theo thiết kế đã thống nhất.
- [ ] GET `/api/v1/auth/me` trả 200 cho guest và dữ liệu user/role cho phiên hợp lệ.
- [ ] GET `/api/v1/auth/csrf` cấp token trước request ghi, kể cả đăng nhập; refresh token khi cần.
- [x] Test POST register thiếu CSRF trả 403.
- [ ] Logout thu hồi phiên; phân biệt 401/403 theo quyền truy cập; kiểm thử CSRF cho các endpoint ghi còn lại.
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

Lệnh thứ hai dự kiến 10/10 pass. Lệnh cuối hiện có 11 test, một failure dự kiến ở `/auth/me`. Sau khi thêm test login, cập nhật bộ lọc và số lượng kỳ vọng.

## 9. Nguồn và giới hạn kiểm chứng

- Plan gốc và đặc tả Authentication trong repo xác định phạm vi chức năng.
- GitHub branch/commit nêu trên được đọc trực tiếp để đối chiếu mã nguồn.
- Kết quả 2 test (1 fail dự kiến), 6 schema test pass, 10 repository test pass, 11 AuthTest (10 pass, 1 fail dự kiến) và ảnh Flyway là báo cáo của người dùng, không phải kết quả chạy lại độc lập.
- Tài liệu này không xác nhận đã kiểm tra PostgreSQL trên máy người dùng, không xác nhận test đã chạy đúng DB cho các lần chưa kế thừa cấu hình riêng, và không đánh dấu Task 1 hoàn thành trước nghiệm thu.
