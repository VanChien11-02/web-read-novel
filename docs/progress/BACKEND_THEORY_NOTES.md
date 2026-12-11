# Sổ tay lý thuyết Backend — Spring Boot & PostgreSQL

> Dự án web-read-novel · Bài 1.1–1.4 · Cập nhật 11/12/2026
> Mục đích: ôn tập, tra cứu nhanh khi code và giải thích được vì sao từng thành phần tồn tại.

Tài liệu tổng hợp và diễn giải kiến thức đã học trong bốn bài đầu, lấy mã nguồn thực tế của branch `codex/backend-spring-postgres` tại commit `d287624` làm ví dụ. Các mục về session/login chỉ là kiến thức định hướng, chưa phải tính năng đã hoàn thành. Các ví dụ rút gọn dùng để học, không phải bộ mã production độc lập.

## Mục lục

1. [Bức tranh tổng thể và MVC](#1-kien-truc)
2. [Spring, IoC, DI và Bean](#2-spring)
3. [Bảng tra cứu Annotation](#3-annotation)
4. [Java thực hành trong backend](#4-java)
5. [PostgreSQL và thiết kế dữ liệu](#5-database)
6. [JDBC, JdbcTemplate và Repository](#6-jdbc)
7. [Flyway Migration](#7-flyway)
8. [HTTP, REST API và DTO](#8-api)
9. [Authentication và bảo mật](#9-security)
10. [Exception Handling](#10-exception)
11. [Testing, TDD và transaction](#11-testing)
12. [Đọc hiểu luồng đăng ký của dự án](#12-register)
13. [Tra cứu lỗi và ôn tập](#13-review)
14. [Tài liệu tham khảo và cách học](#14-reference)

<a id="1-kien-truc"></a>
## 1. Kiến trúc: MVC và Layered Architecture

### 1.1. Frontend, Backend và Database

- **Frontend:** giao diện và tương tác người dùng. React/Vite của web novel thu thập dữ liệu, gửi HTTP request, nhận JSON và cập nhật UI.
- **Backend:** xử lý nghiệp vụ, xác thực, phân quyền, truy cập dữ liệu và trả response. Dự án dùng Spring Boot.
- **Database:** nơi lưu dữ liệu lâu dài, đảm bảo các ràng buộc và tính nhất quán. Dự án dùng PostgreSQL.

```mermaid
flowchart TD
    A[React / Vite] -->|HTTP JSON| B[Spring Security Filter Chain]
    B --> C[Spring MVC / Controller]
    C --> D[Service]
    D --> E[Repository]
    E --> F[JdbcTemplate / JDBC]
    F --> G[(PostgreSQL)]
```

Khi đọc dữ liệu, RowMapper chuyển từng hàng từ PostgreSQL thành Java Object; Service/Controller chọn DTO an toàn để trả về. Khi ghi, dữ liệu client được kiểm tra và chuyển thành tham số SQL.

### 1.2. MVC — Model, View, Controller

| Thành phần | Trách nhiệm | Trong dự án |
| --- | --- | --- |
| Model | Dữ liệu và logic nghiệp vụ | `User`, `AuthService`, `UserRepository` |
| View | Hiển thị và tương tác | React, các component/modal |
| Controller | Tiếp nhận yêu cầu, gọi xử lý phù hợp, trả kết quả | `AuthController` |

**Lưu ý:** Với Spring MVC truyền thống, server có thể render HTML bằng view template. Dự án này dùng `@RestController` để trả JSON; React là tầng giao diện tách riêng, không phải một Spring MVC View được server render.

### 1.3. Layered Architecture — kiến trúc phân tầng

MVC và kiến trúc phân tầng không hoàn toàn đồng nghĩa. MVC phân chia vai trò giao diện/điều khiển/model; kiến trúc phân tầng chia phần backend theo trách nhiệm kỹ thuật và nghiệp vụ.

| Tầng | Nên làm | Không nên làm |
| --- | --- | --- |
| Controller | Đọc request, kích hoạt validation, trả HTTP status/JSON | Viết SQL, tự băm mật khẩu |
| Service | Quy tắc nghiệp vụ, phối hợp repository, xử lý lỗi nghiệp vụ | Render giao diện, tự mở JDBC connection |
| Repository | SQL, truy vấn, ghi dữ liệu | Quyết định HTTP status hoặc quyền từ request |
| Entity | Biểu diễn thực thể có danh tính | Trực tiếp xử lý request |
| DTO | Giới hạn dữ liệu vào/ra API | Chứa logic nghiệp vụ phức tạp |
| Config/Security | Cấu hình Bean, filter, quyền truy cập | Thực hiện toàn bộ nghiệp vụ đăng ký |

**Separation of Concerns:** mỗi thành phần có trách nhiệm rõ ràng. Ví dụ, thay đổi thuật toán băm không nên yêu cầu sửa React hoặc câu INSERT.

**Quy tắc nhớ:** Controller hỏi Service *làm gì*; Service hỏi Repository *lấy/lưu dữ liệu thế nào*.

<a id="2-spring"></a>
## 2. Spring, IoC, DI và Bean

### 2.1. Spring Framework khác Spring Boot?

Spring Framework cung cấp nền tảng IoC, DI, MVC, JDBC, transaction... Spring Boot giúp khởi tạo ứng dụng nhanh hơn bằng starter dependencies, auto-configuration, cấu hình và embedded server. Spring Security là thư viện bảo mật tích hợp vào hệ sinh thái này.

`pom.xml` khai báo dependency, plugin, phiên bản Java. Maven tải dependency và thực hiện build/test. Maven Wrapper (`mvnw.cmd`) cho phép dự án dùng phiên bản Maven đã cấu hình mà không cần cài Maven toàn cục.

`application.yaml` chứa cấu hình ứng dụng. Biến môi trường cung cấp JDBC URL, username và password; không commit bí mật.

### 2.2. IoC — Inversion of Control

Thay vì mỗi class tự tạo mọi dependency bằng `new`, Spring Container (ApplicationContext) chịu trách nhiệm khởi tạo, kết nối và quản lý vòng đời các Bean.

### 2.3. DI — Dependency Injection

DI là cơ chế cung cấp dependency cho một object. Dự án ưu tiên constructor injection:

```java
@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }
}
```

Spring tìm Bean phù hợp theo kiểu và truyền vào constructor. Với một constructor duy nhất, không bắt buộc ghi `@Autowired` trên constructor.

Lợi ích: dependency rõ ràng, tránh trạng thái chưa được khởi tạo, dễ thay thế khi test, giảm phụ thuộc cứng.

### 2.4. Bean và Component Scanning

**Bean** là object được Spring Container quản lý, không phải mọi Java object đều là Bean. `@Service`, `@Repository`, `@RestController` được phát hiện qua component scanning. Class config cũng có thể khai báo object bằng `@Bean`:

```java
@Configuration
public class PasswordConfig {
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }
}
```

`PasswordEncoder` là interface, BCrypt là implementation. Service phụ thuộc vào interface thay vì tự tạo BCrypt mỗi lần.

Mặc định nhiều Bean có scope singleton (một instance trên container), không nên giữ thông tin của từng request trong field có thể thay đổi của Service/Controller.

**IoC là nguyên tắc; DI là cách thực hiện; Bean là object được quản lý.**

<a id="3-annotation"></a>
## 3. Bảng tra cứu Annotation

Annotation là metadata gắn vào class, method, field hoặc tham số. Bản thân annotation không tự chạy nghiệp vụ; trình biên dịch hoặc framework đọc nó và thực hiện hành vi tương ứng.

### 3.1. Spring Core và cấu hình

| Annotation | Vị trí | Ý nghĩa |
| --- | --- | --- |
| `@SpringBootApplication` | Class main | Kết hợp cấu hình Boot, auto-configuration và component scan |
| `@Configuration` | Class | Nguồn khai báo cấu hình Bean |
| `@Bean` | Method trong config | Đăng ký object trả về thành Bean |
| `@Component` | Class | Thành phần do Spring quản lý |
| `@Service` | Class | Bean thuộc tầng nghiệp vụ |
| `@Repository` | Class | Bean truy cập dữ liệu; thể hiện trách nhiệm repository |
| `@Autowired` | Constructor, field, method | Yêu cầu Spring inject dependency |
| `@Transactional` | Class/method | Xác định ranh giới transaction khi được Spring áp dụng; với test Spring mặc định rollback |

### 3.2. Spring MVC / REST

| Annotation | Ý nghĩa | Ví dụ |
| --- | --- | --- |
| `@RestController` | Controller có response body được serialize | `AuthController` |
| `@RequestMapping` | Đường dẫn chung hoặc mapping tổng quát | `/api/v1/auth` |
| `@GetMapping` | HTTP GET | `/ping`, sau này `/me` |
| `@PostMapping` | HTTP POST | `/register` |
| `@RequestBody` | Deserialize HTTP body thành object | `RegisterRequest request` |
| `@Valid` | Kích hoạt validation object đầu vào | `@Valid @RequestBody` |
| `@RestControllerAdvice` | Xử lý lỗi MVC tập trung, trả response body | `AuthExceptionHandler` |
| `@ExceptionHandler` | Chỉ định loại exception cần xử lý | `EmailAlreadyUsedException.class` |

Ví dụ dự án:

```java
@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    @PostMapping("/register")
    public ResponseEntity<?> register(
            @Valid @RequestBody RegisterRequest request) {
        // Gọi Service, trả 201 Created.
        // Ví dụ lược bỏ constructor và thân hàm.
        throw new UnsupportedOperationException();
    }
}
```

`@RequestMapping` + `@PostMapping` tạo đường dẫn `/api/v1/auth/register`. `@RestController` tương đương về vai trò với `@Controller` kết hợp `@ResponseBody`.

**Tra cứu mở rộng cho Task 2 (chưa thực hành):** `@PathVariable` đọc ID từ URL; `@RequestParam` đọc query parameter; `@PatchMapping`, `@DeleteMapping`, `@PutMapping` ánh xạ các HTTP method tương ứng.

### 3.3. Jakarta Bean Validation và Jackson

| Annotation | Điều kiện |
| --- | --- |
| `@NotNull` | Không null, vẫn có thể là chuỗi rỗng |
| `@NotEmpty` | Không null và không rỗng |
| `@NotBlank` | Chuỗi không null, không rỗng, không chỉ khoảng trắng |
| `@Size(min=..., max=...)` | Giới hạn độ dài/kích thước; null tự nó không vi phạm |
| `@Email` | Định dạng email hợp lệ theo validator; không chứng minh hộp thư tồn tại |
| `@AssertTrue` | Điều kiện boolean phải đúng (khi dùng với getter kiểm tra) |
| `@JsonIgnoreProperties(ignoreUnknown = true)` | Jackson bỏ qua thuộc tính JSON ngoài DTO |

Các constraint thường dùng kết hợp `@NotBlank` vì `@Size` hay `@Email` không thay thế kiểm tra bắt buộc. `@Valid` không tự kiểm tra quy tắc nghiệp vụ như trùng email trong DB.

### 3.4. Testing / Java

| Annotation | Ý nghĩa |
| --- | --- |
| `@Test` | JUnit nhận diện phương thức test |
| `@BeforeEach` | Chạy trước mỗi test |
| `@SpringBootTest` | Khởi tạo Spring Boot application context phục vụ integration test |
| `@ActiveProfiles("test")` | Kích hoạt profile test |
| `@DynamicPropertySource` | Đăng ký cấu hình động cho test context trước khi khởi tạo datasource |
| `@Transactional` | Test chạy trong transaction và mặc định rollback khi Spring Test quản lý |
| `@Override` | Java kiểm tra method đang override đúng chữ ký |

**Nhớ:** Annotation Spring (`@Service`) khác annotation Java (`@Override`), JUnit (`@Test`), Jakarta Validation (`@NotBlank`) và Jackson (`@JsonIgnoreProperties`). Chúng thuộc các thư viện khác nhau.

<a id="4-java"></a>
## 4. Java thực hành trong backend

### 4.1. POJO, Entity và Encapsulation

POJO (Plain Old Java Object) là class Java thông thường. Entity là object biểu diễn thực thể có danh tính, như `User` với `userId`. Dự án dùng JDBC nên không cần `@Entity`, `@Id`, `@Table` của JPA.

Encapsulation (đóng gói): dùng `private` để kiểm soát cách truy cập trạng thái. `User` hiện có các field `private final`, constructor và getter, không có setter. Với các kiểu dữ liệu bất biến hiện tại, object này là một snapshot bất biến của bản ghi. Muốn thay đổi tên, repository UPDATE DB rồi đọc lại object mới.

### 4.2. Enum và Type Safety

```java
package vn.audionovel.model.entity.enums;
public enum Role { USER, ADMIN }
```

Enum giới hạn tập giá trị, tránh lỗi gõ `ADMN`. `Role.valueOf("ADMIN")` chuyển String sang Enum; `Role.ADMIN.name()` chuyển ngược lại. `valueOf()` phân biệt hoa/thường và ném `IllegalArgumentException` nếu giá trị không tồn tại.

Enum giúp tính hợp lệ của kiểu, nhưng không tự quyết định user có quyền ADMIN. Database CHECK và nghiệp vụ server vẫn cần thiết.

### 4.3. Java Record và DTO

```java
public record UserResponse(Long id, String name, String email, Role role) {}
```

Record tự sinh constructor, accessor (`name()` thay vì `getName()`), `equals`, `hashCode`, `toString`. Các component không gán lại được; record không mặc nhiên đảm bảo bất biến sâu nếu chứa object mutable.

**Compact constructor:** xử lý dữ liệu trước khi gán vào record.

```java
public RegisterRequest {
    name = name == null ? null : name.strip();
    email = email == null ? null : email.strip();
}
```

Không trim/lowercase password. Không log toàn bộ record chứa password vì `toString()` có thể làm lộ dữ liệu nhạy cảm.

### 4.4. Optional và Generics

`Optional<User>` biểu diễn có thể có hoặc không có User. Đây là kiểu generic: `User` là tham số kiểu.

```java
Optional<User> result = userRepository.findByEmail(email);
result.isPresent();
result.isEmpty();
User user = result.orElseThrow();
result.ifPresent(u -> System.out.println(u.getUserId()));
```

Không gọi `get()` tùy tiện. Không tìm thấy email là tình huống bình thường của repository; Service quyết định nghiệp vụ tiếp theo.

`List<User>` chứa danh sách User, `Map<String, String>` chứa cặp key/value. `ResponseEntity<?>` dùng wildcard để biểu diễn kiểu body không chỉ định cụ thể; với API lớn có thể dùng generic response DTO để hợp đồng rõ hơn.

### 4.5. Các cú pháp hay gặp

| Cú pháp | Ý nghĩa | Ví dụ |
| --- | --- | --- |
| `final` | Không gán lại biến/field sau khởi tạo | Dependency của Service |
| `static final` | Hằng dùng chung ở cấp class | `USER_COLUMNS` |
| `static` factory | Method tạo object không cần instance | `UserResponse.from(user)` |
| `implements` | Thực hiện interface | `UserRowMapper implements RowMapper<User>` |
| `extends` | Kế thừa class | `AuthTest extends PostgresIntegrationTest` |
| Lambda `x -> ...` | Truyền hành vi ngắn gọn | `forEach(error -> ...)` |
| Method reference `::` | Tham chiếu method | `AbstractHttpConfigurer::disable` |
| Text block `"""` | Chuỗi nhiều dòng | SQL, JSON test |
| `try-with-resources` | Tự đóng resource AutoCloseable | JDBC Connection/ResultSet |

### 4.6. Thời gian và Unicode

`LocalDateTime` không chứa offset. `OffsetDateTime` chứa ngày giờ và offset UTC. Đọc `TIMESTAMPTZ` bằng `rs.getObject("created_at", OffsetDateTime.class)` để tránh gắn cứng offset +7 làm sai thời điểm. PostgreSQL lưu thời điểm, không giữ tên múi giờ ban đầu.

`Locale.ROOT` giúp lowercase email nhất quán, không phụ thuộc locale JVM. `String.length()` đếm UTF-16 code unit, không phải byte UTF-8 hay số ký tự hiển thị. Dùng `getBytes(StandardCharsets.UTF_8).length` khi giới hạn byte BCrypt.

<a id="5-database"></a>
## 5. PostgreSQL và thiết kế dữ liệu

### 5.1. Server, Database, Schema, Table

PostgreSQL server chứa database; mỗi database có schema; schema chứa table, index và các đối tượng khác. Dự án dùng `web_read_novel_dev` và `web_read_novel_test`, cùng schema ứng dụng nhưng dữ liệu độc lập. `public` là schema thường dùng mặc định.

### 5.2. Constraint, Key và Index

| Khái niệm | Ý nghĩa |
| --- | --- |
| PRIMARY KEY | Định danh duy nhất, không null |
| FOREIGN KEY | Đảm bảo quan hệ tới bản ghi hợp lệ ở bảng khác |
| IDENTITY | Database tự sinh giá trị ID |
| NOT NULL | Bắt buộc có giá trị |
| UNIQUE | Không trùng giá trị theo ràng buộc |
| DEFAULT | Giá trị dùng khi bỏ qua cột hoặc dùng DEFAULT |
| CHECK | Điều kiện dữ liệu phải thỏa mãn |
| Index | Cấu trúc hỗ trợ tìm kiếm; có chi phí lưu trữ và cập nhật |

PRIMARY KEY và UNIQUE của PostgreSQL tạo unique index tự động (thông thường B-tree), không cần tạo index email giống hệt.

Schema thực tế `V1__accounts.sql`:

```sql
CREATE TABLE users (
    user_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMPTZ,
    CONSTRAINT users_role_check CHECK (role IN ('USER', 'ADMIN')),
    CONSTRAINT users_email_normalized CHECK (email = LOWER(TRIM(email)))
);
```

Database không có `updated_at` ở V1. API DTO thực tế cho phép name 2–150, khác tài liệu đặc tả ban đầu 2–100; cần đồng bộ ở cuối task.

**Vì sao dùng ID thay email làm PK?** Email có thể thay đổi, ID giữ danh tính ổn định. Sau này `novels.owner_id` có thể tham chiếu `users.user_id` để biểu diễn quan hệ 1:N (một user sở hữu nhiều truyện).

### 5.3. CRUD và Soft Delete

| Thao tác | SQL | Repository hiện tại |
| --- | --- | --- |
| Create | INSERT | `insertUser()` |
| Read | SELECT | `findByEmail()`, `findById()` |
| Update | UPDATE | `updateName()` |
| Delete | DELETE hoặc UPDATE đánh dấu xóa | `deleteById()` |

Hard delete xóa bản ghi thật. Soft delete giữ hàng, gán `deleted_at = CURRENT_TIMESTAMP`; query tài khoản hoạt động lọc `deleted_at IS NULL`.

Soft delete không tự thu hồi session hoặc ẩn danh hóa dữ liệu. Không công khai `deleteById()` như một API xóa tài khoản hoàn chỉnh khi chưa xử lý các nghiệp vụ đó.

`UNIQUE(email)` hiện áp dụng cả bản ghi đã xóa mềm, nên `emailExists()` không lọc deleted_at, trong khi `findByEmail()` có lọc.

### 5.4. Race condition và transaction

Hai request có thể cùng kiểm tra `emailExists()` = false trước khi một request ghi. UNIQUE ở DB mới là lớp đảm bảo cuối cùng; Service bắt `DuplicateKeyException` để chuyển thành 409.

Transaction nhóm các thao tác thành một đơn vị: commit khi thành công, rollback khi thất bại. ACID là kiến thức mở rộng: Atomicity (toàn vẹn thao tác), Consistency (giữ quy tắc dữ liệu), Isolation (cô lập giữa transaction), Durability (dữ liệu commit bền vững). Isolation không có nghĩa mọi race condition tự biến mất; các task sau sẽ học locking và transaction cụ thể.

<a id="6-jdbc"></a>
## 6. JDBC, JdbcTemplate và Repository

### 6.1. JDBC thuần và HikariCP

JDBC (Java Database Connectivity) là API Java để giao tiếp database qua driver. JDBC thuần sử dụng Connection, PreparedStatement, ResultSet; cần đóng tài nguyên. DataSource cung cấp connection; HikariCP quản lý pool kết nối để tái sử dụng thay vì mở kết nối vật lý mới cho mọi request.

JdbcTemplate bọc phần lặp lại của JDBC: quản lý resource theo ngữ cảnh, bind tham số, xử lý result, dịch SQLException sang nhóm DataAccessException. SQL vẫn do bạn viết.

### 6.2. Phương thức cần nhớ

| Method | Kết quả | Khi dùng |
| --- | --- | --- |
| `query(sql, rowMapper, args...)` | List<T>, có thể rỗng | Tìm nhiều hàng hoặc 0–1 hàng |
| `queryForObject(sql, type/mapper, args...)` | Một kết quả, kỳ vọng đúng một hàng | SELECT scalar, INSERT RETURNING |
| `queryForList()` | List | Danh sách giá trị/map tùy overload |
| `queryForMap()` | Map | Một hàng |
| `update()` | int (số hàng bị ảnh hưởng) | INSERT/UPDATE/DELETE không trả ResultSet |
| `execute()` | Tùy overload | SQL/callback tổng quát |

`queryForObject()` ném exception nếu số hàng không đúng một. `DataAccessUtils.optionalResult(list)` trả empty khi 0, Optional khi 1, ném exception khi nhiều hơn một. Không dùng `queryForObject()` như thể luôn trả null khi không có hàng.

### 6.3. Parameter Binding và SQL Injection

```java
String sql = "UPDATE users SET full_name = ? WHERE user_id = ?";
return jdbcTemplate.update(sql, fullName, userId);
```

Dấu `?` nhận tham số theo đúng thứ tự. Không nối trực tiếp dữ liệu người dùng vào SQL. Tên cột/bảng không bind như giá trị; nếu cần lựa chọn động thì phải dùng danh sách cho phép. `USER_COLUMNS` là hằng SQL do lập trình viên định nghĩa, khác với input người dùng.

### 6.4. RowMapper — Data Mapping

```java
@Override
public User mapRow(ResultSet rs, int rowNum) throws SQLException {
    return new User(
        rs.getLong("user_id"), rs.getString("full_name"),
        rs.getString("email"), rs.getString("password_hash"),
        Role.valueOf(rs.getString("role")),
        rs.getObject("created_at", OffsetDateTime.class),
        rs.getObject("deleted_at", OffsetDateTime.class)
    );
}
```

JdbcTemplate/bộ xử lý ResultSet duyệt các hàng; RowMapper chỉ map hàng hiện tại. Không gọi `rs.next()` trong mapper. Cột SELECT hoặc RETURNING phải khớp với mapper.

### 6.5. INSERT RETURNING và SELECT EXISTS

```sql
INSERT INTO users(full_name, email, password_hash)
VALUES (?, ?, ?)
RETURNING user_id, full_name, email, password_hash, role, created_at, deleted_at;
```

`RETURNING` lấy hàng vừa INSERT, gồm ID và DEFAULT, không cần SELECT thứ hai. Vì trả ResultSet, dùng `queryForObject` với RowMapper. Không truyền role từ request.

```sql
SELECT EXISTS (SELECT 1 FROM users WHERE email = ?);
```

EXISTS trả boolean và có thể dừng khi tìm thấy hàng. COUNT dùng khi thật sự cần số lượng.

<a id="7-flyway"></a>
## 7. Flyway Migration

Flyway quản lý phiên bản schema bằng migration SQL lưu trong Git. `backend/src/main/resources/db/migration/V1__accounts.sql` là migration đầu tiên. Khi app/test khởi động, Flyway dùng datasource, tìm migration, kiểm tra lịch sử và chạy migration chưa áp dụng.

Tên file `V1__accounts.sql`: V + version + hai dấu gạch dưới + mô tả + `.sql`. `flyway_schema_history` lưu version, script, checksum, success, ... Checksum giúp phát hiện nội dung migration đã áp dụng bị thay đổi.

**Nguyên tắc:** không tự ý sửa migration đã áp dụng; tạo migration mới để ALTER TABLE. Có thể dùng V1.1/V1.2 cho các phần Task 1 bổ sung trước V2 của Task 2. Không bật baseline-on-migrate hoặc xóa schema chỉ để hết lỗi; cần hiểu dữ liệu hiện tại trước.

```sql
SELECT current_database(), current_user;
SELECT version, script, checksum, success FROM flyway_schema_history;
SELECT indexname, indexdef FROM pg_indexes WHERE tablename = 'users';
```

Flyway giống Git ở ý tưởng theo dõi phiên bản, nhưng không phải Git của dữ liệu; không tự rollback mọi migration khi bạn checkout commit cũ.

<a id="8-api"></a>
## 8. HTTP, REST API và DTO

### 8.1. Request / Response

HTTP request có method, URL, headers, có thể có body. Response có status, headers và có thể có body. `Content-Type: application/json` mô tả định dạng JSON. REST là phong cách kiến trúc; REST API thường tổ chức tài nguyên và thao tác qua HTTP.

| Method | Ý nghĩa thông thường |
| --- | --- |
| GET | Đọc, không chủ đích thay đổi dữ liệu |
| POST | Tạo tài nguyên hoặc thực hiện nghiệp vụ |
| PUT | Thay thế tài nguyên theo hợp đồng |
| PATCH | Cập nhật một phần |
| DELETE | Xóa theo ngữ nghĩa API (có thể soft delete) |

| Status | Ghi nhớ |
| --- | --- |
| 200 OK | Xử lý thành công |
| 201 Created | Đã tạo tài nguyên |
| 204 No Content | Thành công, không có body |
| 400 Bad Request | Request/validation không hợp lệ theo hợp đồng |
| 401 Unauthorized | Thiếu hoặc sai thông tin xác thực |
| 403 Forbidden | Không có quyền hoặc bị CSRF chặn |
| 404 Not Found | Không tìm thấy tài nguyên có thể truy cập |
| 409 Conflict | Xung đột với trạng thái hiện có (email trùng) |
| 422 Unprocessable Content | Dữ liệu có cú pháp hợp lệ nhưng không xử lý được (một số API sau dùng) |
| 429 Too Many Requests | Vượt giới hạn yêu cầu |
| 500 Internal Server Error | Lỗi phía server ngoài dự kiến |

Cấu hình Security hiện tại trả 403 với guest vào `/auth/me`; hợp đồng cuối yêu cầu guest nhận 200 với authenticated=false. Phân biệt trạng thái hiện tại với thiết kế mong muốn.

### 8.2. DTO, Serialization và Deserialization

DTO (Data Transfer Object) định nghĩa dữ liệu trao đổi giữa các tầng/client-server. Jackson deserialize JSON thành Java DTO; serialize Java DTO thành JSON. Tên cột, field Entity, tên JSON có thể khác nhau.

| RegisterRequest | User (nội bộ) | UserResponse |
| --- | --- | --- |
| name | fullName | name |
| email | email | email |
| password | passwordHash | Không có |
| Không có role | role | role |
| Không có ID | userId | id |

`UserResponse.from(user)` là static factory chuyển Entity thành DTO. Không trả Entity trực tiếp vì getter `getPasswordHash()` có thể bị serialize. `@JsonIgnoreProperties(ignoreUnknown=true)` bỏ qua role lạ; SQL INSERT không chứa role và DB mặc định USER. Đây là phòng chống mass assignment ở nhiều tầng.

### 8.3. ResponseEntity và API Contract

```java
return ResponseEntity.status(HttpStatus.CREATED)
    .body(Map.of("success", true,
                 "message", "Đăng ký tài khoản thành công!",
                 "data", Map.of("user", user)));
```

`ResponseEntity` kiểm soát HTTP status, header, body. Hợp đồng hiện tại sử dụng `success`, `message`, `data` khi thành công; lỗi có `error` để frontend xử lý ổn định.

Ví dụ response đăng ký:

```json
{
  "success": true,
  "message": "Đăng ký tài khoản thành công!",
  "data": {"user": {"id": 1, "name": "Test User", "email": "user@example.com", "role": "USER"}}
}
```

Ở bài 1.4 chưa tự cấp session; đây chỉ là kết quả tạo tài khoản.

<a id="9-security"></a>
## 9. Authentication và bảo mật

### 9.1. Authentication vs Authorization

- Authentication: xác minh bạn là ai (email/password).
- Authorization: bạn có quyền thực hiện hành động nào (USER/ADMIN, chủ truyện).
- RBAC: phân quyền theo vai trò. Sau này Spring Security dùng authority như `ROLE_ADMIN`; role phải lấy từ server/DB, không từ JSON client.

Guest vẫn được đọc nội dung public sau Task 2. User nhập truyện của mình; admin duyệt/đăng. Quyền còn phải kiểm tra theo chủ sở hữu tài nguyên, không chỉ role.

### 9.2. Hashing, Encryption, Encoding

Encryption (mã hóa) có thể giải mã bằng khóa phù hợp. Encoding (biểu diễn, ví dụ Base64) có thể đảo ngược, không phải bảo mật. Hashing tạo digest một chiều; password hashing phải cố tình tốn chi phí để làm chậm thử đoán mật khẩu.

Không lưu plaintext, không dùng MD5/SHA-256 trực tiếp để lưu password. BCrypt được chọn trong dự án vì có sẵn trong Spring Security và phù hợp đặc tả; Argon2id là lựa chọn khác có chi phí bộ nhớ.

### 9.3. BCrypt, Salt, Cost Factor

```java
PasswordEncoder encoder = new BCryptPasswordEncoder(12);
String hash = encoder.encode("Password123!");
boolean ok = encoder.matches("Password123!", hash);
```

Salt ngẫu nhiên được tích hợp trong chuỗi hash. Cùng password, encode hai lần thường cho hash khác nhau. Không tự encode lại rồi so sánh hai chuỗi. Cost 12 là tham số chi phí (tăng cost 1 thường tăng công việc khoảng gấp đôi), không phải số ký tự mật khẩu. Đo hiệu năng trước khi dùng production.

BCrypt giới hạn đầu vào 72 byte UTF-8; dự án kiểm tra giới hạn bằng `@AssertTrue`. Không log password, hash hay request DTO nhạy cảm. Hash bị lộ vẫn có nguy cơ bị thử đoán offline.

### 9.4. Security Filter Chain và CSRF

Spring Security kiểm tra request qua các filter trước khi tới Spring MVC. Cấu hình hiện tại chỉ public GET `/api/v1/db/ping` và POST `/api/v1/auth/register`; các route khác yêu cầu authenticated. Form login và HTTP Basic đã tắt vì dự án sẽ xây JSON auth.

**CSRF** (Cross-Site Request Forgery): website khác có thể tìm cách làm trình duyệt của người dùng đang có cookie gửi yêu cầu ngoài ý muốn. CSRF token bổ sung bằng chứng yêu cầu đến từ client hợp lệ. Các method thay đổi dữ liệu thường cần token; GET thông thường không cần.

`permitAll()` bỏ yêu cầu xác thực/quyền cho endpoint khớp, không vô hiệu CSRF. POST register thiếu token vẫn trả 403. Không dùng `csrf.disable()` để ép test pass. MockMvc `.with(csrf())` là test helper; frontend cần endpoint cấp token thật (bài 1.8).

### 9.5. Session, Cookie và SecurityContext — định hướng chưa triển khai

Session lưu trạng thái đăng nhập phía server; browser gửi cookie định danh session. Cookie HttpOnly hạn chế JavaScript đọc cookie, không ngăn mọi tác hại XSS. Secure yêu cầu HTTPS; SameSite=Lax giảm một số tình huống CSRF, không thay thế token. Logout cần thu hồi phiên phía server và xử lý cookie.

SecurityContext giữ thông tin Authentication của request đang xử lý. Xác thực đúng password không tự đảm bảo request tiếp theo còn đăng nhập nếu chưa lưu context vào cơ chế phiên phù hợp.

Đặc tả repo mô tả `sid` và bảng `user_sessions` lưu hash token. Spring có HttpSession tích hợp; hai phương án khác nhau, cần chốt trước bài 1.6. Không tự chuyển sang JWT.

### 9.6. Rate limiting — định hướng bài 1.9

Hạn chế số lần request theo IP/email và khoảng thời gian, trả 429 và Retry-After khi vượt ngưỡng. Plan yêu cầu register 5/IP/giờ; login 30/IP và 10/email chuẩn hóa/15 phút; bộ đếm PostgreSQL cập nhật nguyên tử. Chưa triển khai. Chưa mở API ra production khi thiếu các bảo vệ này.

<a id="10-exception"></a>
## 10. Exception Handling

### 10.1. Exception nghiệp vụ và kỹ thuật

`EmailAlreadyUsedException extends RuntimeException` biểu diễn lỗi nghiệp vụ email trùng. RuntimeException là unchecked exception. `DuplicateKeyException` là exception tầng dữ liệu do Spring dịch từ lỗi vi phạm unique/primary key.

Service kiểm tra email trước khi hash/insert và vẫn bắt DuplicateKeyException để xử lý race condition. Với schema hiện tại, email là unique key có thể xung đột trong đường đăng ký thông thường; khi thêm constraint cần phân biệt lỗi cụ thể.

### 10.2. REST Controller Advice

```java
@RestControllerAdvice(assignableTypes = AuthController.class)
public class AuthExceptionHandler {
    @ExceptionHandler(EmailAlreadyUsedException.class)
    public ResponseEntity<?> handleDuplicateEmail(EmailAlreadyUsedException e) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
            .body(Map.of("success", false,
                         "error", "EMAIL_ALREADY_EXISTS",
                         "message", e.getMessage()));
    }
}
```

`MethodArgumentNotValidException` được handler khác chuyển thành 400 `VALIDATION_ERROR`, gom `getFieldErrors()` vào `LinkedHashMap` để giữ thứ tự thêm. `putIfAbsent` giữ một thông báo đầu tiên theo field. Không trả stack trace, SQL hoặc dữ liệu nhạy cảm về client.

MVC advice không bắt mọi exception xảy ra trong security filters trước MVC. Lỗi 401/403 cần cấu hình cơ chế xử lý của Spring Security ở bài sau. JSON lỗi cú pháp cũng chưa được handler hiện tại chuẩn hóa theo một hợp đồng chung.

<a id="11-testing"></a>
## 11. Testing, TDD và transaction

### 11.1. Unit Test và Integration Test

Unit test kiểm tra một đơn vị logic độc lập (có thể dùng mock dependency). Integration test kiểm tra nhiều thành phần tương tác. `UserSchemaTest`, `UserRepositoryTest` và `AuthTest` dùng Spring Boot + PostgreSQL thật nên là integration tests. MockMvc giả lập HTTP request/response, không cần mở HTTP server thật; không đồng nghĩa với mock database.

### 11.2. TDD: RED → GREEN → REFACTOR

1. RED: viết test mô tả hành vi cần có, quan sát fail đúng nguyên nhân.
2. GREEN: triển khai đủ để test pass.
3. REFACTOR: cải thiện code, chạy lại test để bảo đảm hành vi giữ nguyên.

Không sửa assertion sai hợp đồng hoặc tắt Security để ép test pass. Lỗi khởi tạo context/DB không phải RED nghiệp vụ mong muốn.

### 11.3. Tách môi trường test

`PostgresIntegrationTest` đọc `TEST_DB_URL`, `TEST_DB_USERNAME`, `TEST_DB_PASSWORD`; kiểm tra JDBC URL đúng DB test; dùng `@DynamicPropertySource` đăng ký `spring.datasource.*`. Test cần kế thừa class này. Cấu hình đúng key quan trọng hơn việc chỉ đặt tên profile test.

```java
registry.add("spring.datasource.url", () -> url);
```

Không dùng DB dev hay superuser cho test. Kiểm tra `current_database()`/`current_user` khi cần xác nhận. Tất cả 4 class integration test đã kế thừa cấu hình theo code hiện tại; chưa có log mới của schema/repository suite sau sửa.

### 11.4. @Transactional trong test

Spring Test mặc định rollback transaction test khi kết thúc; giữ DB sạch khi chạy lại. Flyway migration chạy trước transaction từng test nên vẫn tồn tại. Sequence/identity có thể nhảy số sau rollback. PostgreSQL transaction gặp lỗi SQL thường bị đánh dấu aborted; không tiếp tục truy vấn trong transaction đó nếu chưa rollback về trạng thái phù hợp.

Rollback test không tự bao phủ request chạy trên server thread khác hay transaction độc lập. Các test concurrency/session/rate limit sau cần xem xét transaction và dọn dữ liệu riêng.

### 11.5. MockMvc và Assertion

```java
mockMvc.perform(post("/api/v1/auth/register")
        .with(csrf())
        .contentType("application/json")
        .content("""
            {"name":"Test User","email":"test@example.com","password":"Password123!"}
            """))
    .andExpect(status().isCreated())
    .andExpect(jsonPath("$.data.user.role").value("USER"))
    .andExpect(jsonPath("$.data.user.passwordHash").doesNotExist());
```

| Assertion | Kiểm tra |
| --- | --- |
| `assertEquals(expected, actual)` | Hai giá trị bằng nhau |
| `assertNotEquals(...)` | Hai giá trị khác nhau |
| `assertTrue/False(...)` | Điều kiện boolean |
| `assertNotNull(...)` | Không null |
| `assertThrows(Type.class, () -> ...)` | Có exception đúng loại (hoặc subtype) |
| `status().isCreated()` | HTTP 201 |
| `jsonPath(...)` | Kiểm tra đường dẫn trong JSON |

Test tốt theo Arrange (chuẩn bị), Act (thực hiện), Assert (kiểm tra). Test đăng ký cần kiểm tra cả response và dữ liệu lưu thực tế, role đúng, password hash khác plaintext và `matches()` đúng.

### 11.6. Lệnh Maven và đọc log

```powershell
# Chay tu thu muc backend, sau khi dat TEST_DB_*.
.\mvnw.cmd "-Dtest=UserSchemaTest,UserRepositoryTest" test
.\mvnw.cmd "-Dtest=AuthTest#register*+rolesComeFromServer" test
.\mvnw.cmd -Dtest=AuthTest test
```

| Kết quả báo cáo | Diễn giải |
| --- | --- |
| Schema Test: 6/6 | Các constraint/schema đã được kiểm thử |
| Repository Test: 10/10 | Các hành vi repository được kiểm thử; đã sửa kế thừa DB test sau lần log |
| AuthTest: 10/11 | Register pass; guest `/auth/me` fail dự kiến vì chưa triển khai |

Failures thường là assertion không đạt; Errors thường là exception ngoài dự kiến hoặc lỗi thiết lập. `BUILD FAILURE` do một test đỏ vẫn là kết quả hữu ích trong TDD. Không đồng nghĩa ứng dụng không chạy được; cũng không phải nghiệm thu Task 1.

<a id="12-register"></a>
## 12. Tổng hợp: Đọc hiểu luồng đăng ký của dự án

```mermaid
sequenceDiagram
    participant R as React / MockMvc
    participant F as Security Filter Chain
    participant C as AuthController
    participant S as AuthService
    participant P as PasswordEncoder
    participant D as UserRepository / PostgreSQL
    R->>F: POST /api/v1/auth/register + CSRF
    F->>C: Cho request hợp lệ đi qua
    Note over C: Jackson + @Valid xử lý DTO trước thân method
    C->>S: register(request)
    S->>D: emailExists(email chuẩn hóa)
    D-->>S: false
    S->>P: encode(password)
    P-->>S: BCrypt hash
    S->>D: INSERT ... RETURNING
    D-->>S: User (RowMapper)
    S-->>C: UserResponse.from(user)
    C-->>R: 201 Created + JSON an toàn
```

| File | Câu hỏi tự kiểm tra |
| --- | --- |
| `config/SecurityConfig.java` | Request nào được public? CSRF còn bật không? |
| `config/PasswordConfig.java` | PasswordEncoder Bean được khởi tạo ở đâu? |
| `dto/auth/RegisterRequest.java` | Input nào hợp lệ? Tại sao không có role? |
| `model/service/AuthService.java` | Tại sao chuẩn hóa email và bắt duplicate key? |
| `model/repository/UserRepository.java` | SQL nào được gọi, trả về kiểu gì? |
| `util/UserRowMapper.java` | SQL row được chuyển thành User thế nào? |
| `model/entity/User.java` | Dữ liệu nội bộ nào không được gửi ra? |
| `dto/auth/UserResponse.java` | API được phép trả trường nào? |
| `exception/AuthExceptionHandler.java` | Lỗi nghiệp vụ chuyển thành status nào? |
| `controller/AuthController.java` | URL, HTTP method, status và response body là gì? |
| `controller/AuthTest.java` (test) | Làm sao xác nhận từng hành vi? |

Các nhánh lỗi: thiếu CSRF → 403 trước Controller; dữ liệu không hợp lệ → 400; email trùng → 409; hợp lệ → 201. Hiện chưa tạo session, chưa cấp CSRF token cho client thật và chưa rate limit.

<a id="13-review"></a>
## 13. Tra cứu nhanh và tự ôn tập

### 13.1. Khi gặp lỗi, kiểm tra tầng nào?

| Triệu chứng | Hướng kiểm tra đầu tiên |
| --- | --- |
| `cannot find symbol` | Tên class, package, import, method signature |
| `NoSuchBeanDefinitionException` | Annotation/component scan, Bean config |
| Connection refused | PostgreSQL chạy chưa, host/port/JDBC URL |
| Missing test configuration | Biến TEST_DB_* và test base class |
| `column ... does not exist` | Schema migration so với SQL và RowMapper |
| Flyway checksum mismatch | Migration đã chạy bị sửa; xem lịch sử và phiên bản |
| `EmptyResultDataAccessException` | queryForObject kỳ vọng một hàng nhưng không có |
| `DuplicateKeyException` | UNIQUE/PK, email trùng |
| 400 | JSON, DTO, @Valid, constraint |
| 403 | CSRF hoặc SecurityFilterChain/authorization |
| 404 | Mapping URL và method; hoặc tài nguyên không tồn tại |
| 409 | Xung đột nghiệp vụ |
| 500 | Stack trace server, Service/Repository, lỗi chưa xử lý |

### 13.2. Flashcards (tự trả lời rồi mở đáp án)

<details><summary>1. MVC khác Layered Architecture thế nào?</summary>
MVC chia Model/View/Controller; phân tầng backend chia Controller/Service/Repository... Dự án React là View tách riêng, Spring MVC trả JSON.
</details>

<details><summary>2. IoC, DI, Bean có liên hệ gì?</summary>
IoC là nguyên tắc đảo quyền quản lý object, DI cung cấp dependency, Bean là object Spring quản lý.
</details>

<details><summary>3. @Service khác @Repository và @Bean?</summary>
@Service đánh dấu tầng nghiệp vụ; @Repository đánh dấu tầng truy cập dữ liệu; @Bean khai báo object từ một method cấu hình.
</details>

<details><summary>4. @RequestBody và @Valid làm gì?</summary>
@RequestBody chuyển JSON thành DTO; @Valid kích hoạt validation các constraint đã khai báo.
</details>

<details><summary>5. Tại sao dùng DTO thay vì trả Entity User?</summary>
Giới hạn hợp đồng đầu vào/đầu ra, tránh lộ passwordHash và tránh client tự gán role.
</details>

<details><summary>6. RowMapper có cần gọi rs.next() không?</summary>
Không. Framework duyệt ResultSet; mapper chỉ xử lý hàng hiện tại.
</details>

<details><summary>7. Khi nào dùng query và queryForObject?</summary>
query trả list có thể rỗng; queryForObject kỳ vọng đúng một hàng. Optional phù hợp khi tìm một User có thể không tồn tại.
</details>

<details><summary>8. Tại sao INSERT ... RETURNING?</summary>
Lấy ngay dữ liệu hàng vừa ghi, bao gồm ID và giá trị mặc định, trong một câu SQL.
</details>

<details><summary>9. UNIQUE còn cần khi đã có emailExists()?</summary>
Có. Hai request đồng thời có thể cùng thấy email chưa tồn tại. UNIQUE bảo vệ ở DB.
</details>

<details><summary>10. Vì sao không thêm role vào RegisterRequest?</summary>
Role do server cấp; DB default USER, DTO và INSERT không cho client điều khiển role.
</details>

<details><summary>11. BCrypt.encode và matches khác nhau?</summary>
encode tạo hash mới với salt; matches đối chiếu password với hash đã lưu. Không encode lại rồi equals.
</details>

<details><summary>12. Vì sao giới hạn BCrypt bằng byte UTF-8?</summary>
BCrypt giới hạn 72 byte; ký tự Unicode có thể nhiều byte, String.length() không tương đương byte count.
</details>

<details><summary>13. permitAll() có tắt CSRF?</summary>
Không. Quyền truy cập và bảo vệ CSRF là hai cơ chế độc lập.
</details>

<details><summary>14. 401 và 403 khác nhau?</summary>
401 thường là chưa/sai xác thực; 403 là bị từ chối quyền hoặc CSRF. Cấu hình hiện tại có thể trả 403 cho guest ở route chưa public.
</details>

<details><summary>15. @RestControllerAdvice có xử lý mọi lỗi Security?</summary>
Không. Filter chain chạy trước MVC; lỗi ở đó cần cơ chế handler riêng của Spring Security.
</details>

<details><summary>16. @Transactional trên integration test làm gì?</summary>
Spring quản lý transaction test và mặc định rollback sau test; không đảm bảo rollback tác vụ khác thread hoặc transaction riêng.
</details>

<details><summary>17. Khi Flyway V1 đã chạy, thêm cột thế nào?</summary>
Tạo migration mới chứa ALTER TABLE, không tùy tiện sửa V1 đã áp dụng.
</details>

<details><summary>18. Vì sao AuthTest có 1 failure mà vẫn chuyển bài?</summary>
Test /auth/me chưa được triển khai, RED đúng dự kiến; 10 test đăng ký đã pass. Không sửa assertion để che lỗi.
</details>

<details><summary>19. Soft delete có đồng nghĩa xóa tài khoản an toàn?</summary>
Không. Cần thu hồi session, vô hiệu hóa thông tin xác thực, xử lý nhận diện và các quan hệ lịch sử theo plan.
</details>

<details><summary>20. Đăng ký thành công 201 có nghĩa đã đăng nhập?</summary>
Chưa ở bài 1.4. Cần thiết lập Authentication và lưu phiên trong bài 1.6 để đáp ứng đặc tả cuối.
</details>

<a id="14-reference"></a>
## 14. Tài liệu tham khảo và cách học

Nguồn chính của sổ tay: nội dung các bài 1.1–1.4 trong cuộc trao đổi, implementation plan `2026-12-03-nhap-doc-va-duyet-tung-chuong.md`, tài liệu `docs/AUTH_SESSION_AND_SYNC.md` và mã nguồn [commit d287624](https://github.com/VanChien11-02/web-read-novel/commit/d287624479372862e2c450958d4a46b57360c633). Các mục mở rộng đã được ghi chú khi chưa thực hành. Không phải tài liệu kiểm toán bảo mật.

Tài liệu chính thức để đọc sâu (chọn phiên bản khớp dependency dự án):

- [Spring Core — IoC Container](https://docs.spring.io/spring-framework/reference/core/beans.html)
- [Spring MVC](https://docs.spring.io/spring-framework/reference/web/webmvc.html)
- [Spring JDBC](https://docs.spring.io/spring-framework/reference/data-access/jdbc.html)
- [Spring Boot Testing](https://docs.spring.io/spring-boot/reference/testing/index.html)
- [Spring Security](https://docs.spring.io/spring-security/reference/index.html)
- [PostgreSQL](https://www.postgresql.org/docs/current/)
- [Flyway](https://documentation.red-gate.com/flyway)
- [Java 21 API](https://docs.oracle.com/en/java/javase/21/docs/api/index.html)

### Cách dùng sổ tay

- Trước mỗi buổi code: đọc lại mục liên quan trong 5–10 phút.
- Khi gặp annotation lạ: tìm ở mục 3, xác định thư viện và tầng xử lý.
- Sau khi code: tự vẽ luồng request → filter → controller → service → repository → DB → response, sau đó giải thích không nhìn tài liệu.
- Ôn flashcards sau 1, 3, 7 ngày; ưu tiên câu trả lời sai hoặc chưa giải thích được.
- Sau mỗi bài mới: bổ sung một mục lý thuyết và một ví dụ thực tế, ghi rõ tính năng nào đã có, tính năng nào chưa làm.

**Bài kế tiếp:** 1.5 — Login, UserDetailsService, AuthenticationManager, DaoAuthenticationProvider, GrantedAuthority; sau đó 1.6 — SecurityContext và session/cookie. Chưa đánh dấu các phần này hoàn thành.
