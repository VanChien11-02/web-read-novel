# ĐẶC TẢ XÁC THỰC, SESSION/COOKIE, OTP & ĐỒNG BỘ TIẾN TRÌNH NGHE

Tài liệu này mô tả chi tiết kiến trúc **Authentication (Đăng ký / Đăng nhập / Quên mật khẩu qua OTP)**, cơ chế **Session/Cookie** và thuật toán **Đồng bộ tiến trình nghe (Sync `localStorage` $\leftrightarrow$ Database)** phục vụ triển khai Backend sau này.

---

## 1. Nguyên Tắc Thiết Kế (Guest-First / Optional Auth)

1. **Không bắt buộc đăng nhập**:
   - Người dùng khách (**Guest**) vẫn sử dụng được **100% tính năng** bình thường: duyệt kệ sách 3D, đọc thử, nghe Audiobook (tua 15s, tốc độ, hẹn giờ tắt), nghe Nhạc nền (Playlist, Repeat/Shuffle, Volume), gửi Góp ý, bật Dark Mode.
   - Khi là Guest, tiến trình nghe lưu cục bộ trên trình duyệt tại `localStorage` theo định dạng key `audiobook_progress_<bookId>`.
2. **Mục đích của Tài khoản**:
   - Đăng nhập **chỉ hỗ trợ lưu trữ lâu dài và đồng bộ tiến trình nghe** (và tùy chọn cá nhân) giữa nhiều thiết bị (ví dụ: nghe dở trên máy tính, tối mở điện thoại nghe tiếp đúng chương và giây đó).
3. **Thông tin tài khoản tối giản**:
   - Chỉ yêu cầu 3 trường cơ bản: `name` (Tên hiển thị), `email`, `password`.
   - Quên mật khẩu sử dụng **mã OTP 6 chữ số gửi qua Email** để đặt lại mật khẩu.

---

## 2. Cơ Chế Session & Cookie

Khuyến nghị sử dụng **Server-side Session kết hợp `HttpOnly Cookie`** (đơn giản, an toàn trước XSS, dễ thu hồi phiên khi đổi mật khẩu hoặc đăng xuất từ xa).

### 2.1. Cấu hình Cookie Phiên (`sid`)
Khi Đăng ký hoặc Đăng nhập thành công, Backend trả header `Set-Cookie`:

```http
Set-Cookie: sid=<crypto_random_token_64_hex>; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000
```

| Thuộc tính | Giá trị | Lý do |
| :--- | :--- | :--- |
| `HttpOnly` | Bắt buộc | JavaScript phía Frontend không đọc được cookie $\rightarrow$ chống đánh cắp phiên khi bị XSS |
| `Secure` | Bật ở Production (HTTPS) | Chỉ truyền cookie qua kết nối mã hóa HTTPS (tắt khi dev local `http://localhost`) |
| `SameSite` | `Lax` | Chống tấn công CSRF nhưng vẫn giữ đăng nhập khi người dùng mở link từ bên ngoài |
| `Max-Age` | `2592000` (30 ngày) | Duy trì đăng nhập lâu dài; có thể gia hạn trượt (sliding expiration) khi user hoạt động |
| `Path` | `/` | Áp dụng cho toàn bộ API trên domain |

### 2.2. Cấu hình CORS (Khi Frontend & Backend khác Port/Domain)
- **Backend**:
  - `Access-Control-Allow-Origin: https://your-frontend-domain.com` *(không dùng `*` khi gửi Cookie)*
  - `Access-Control-Allow-Credentials: true`
- **Frontend (`fetch` / `axios`)**:
  - Luôn truyền `credentials: 'include'` (với `fetch`) hoặc `withCredentials: true` (với `axios`).

---

## 3. Thiết Kế Database Schema Bổ Sung

### 3.1. Bảng `users` (Tài khoản người dùng)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | CHAR(36) / BIGINT | PRIMARY KEY | Mã định danh duy nhất của người dùng (UUID v4 hoặc Auto-increment) |
| `name` | VARCHAR(100) | NOT NULL | Tên hiển thị của người dùng |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | Email đăng nhập & nhận mã OTP (luôn chuẩn hóa chữ thường) |
| `password_hash` | VARCHAR(255) | NOT NULL | Mật khẩu đã băm bằng **Argon2id** hoặc **bcrypt** (cost $\ge 12$) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời điểm đăng ký |
| `updated_at` | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Thời điểm cập nhật gần nhất |

### 3.2. Bảng `user_sessions` (Lưu trữ Session — hoặc lưu trên Redis)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | CHAR(64) | PRIMARY KEY | Hash SHA-256 của token lưu trong cookie `sid` |
| `user_id` | CHAR(36) / BIGINT | FOREIGN KEY (`users.id`) | Chủ sở hữu phiên đăng nhập |
| `user_agent` | VARCHAR(255) | NULLABLE | Thiết bị / trình duyệt đăng nhập |
| `ip_address` | VARCHAR(45) | NULLABLE | Địa chỉ IP |
| `expires_at` | TIMESTAMP | NOT NULL | Thời điểm hết hạn phiên |
| `revoked_at` | TIMESTAMP | NULLABLE | Thời điểm bị thu hồi (khi đăng xuất / đổi mật khẩu) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời điểm tạo phiên |

### 3.3. Bảng `password_reset_otps` (Mã OTP Quên Mật Khẩu)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT AUTO_INCREMENT | PRIMARY KEY | Khóa chính |
| `user_id` | CHAR(36) / BIGINT | FOREIGN KEY (`users.id`) | Người dùng yêu cầu đặt lại mật khẩu |
| `email` | VARCHAR(255) | NOT NULL, INDEX | Email nhận OTP |
| `otp_hash` | VARCHAR(255) | NOT NULL | Hash của mã OTP 6 chữ số (không lưu plaintext trong DB) |
| `attempts` | TINYINT | DEFAULT 0 | Số lần nhập sai (khóa mã OTP nếu $\ge 5$ lần) |
| `expires_at` | TIMESTAMP | NOT NULL | Thời hạn hiệu lực (khuyến nghị **5–10 phút**) |
| `used_at` | TIMESTAMP | NULLABLE | Thời điểm đã sử dụng thành công (chống dùng lại 2 lần) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời điểm tạo mã |

### 3.4. Cập nhật Bảng `user_playback_progress` (Đồng bộ tiến trình nghe)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT AUTO_INCREMENT | PRIMARY KEY | Khóa chính |
| `user_id` | CHAR(36) / BIGINT | FOREIGN KEY (`users.id`) | Liên kết tài khoản người dùng |
| `book_id` | VARCHAR(100) | FOREIGN KEY (`books.id`) | Cuốn sách đang nghe |
| `chapter_index` | INT | DEFAULT 0 | Chỉ mục chương hiện tại (bắt đầu từ `0`) |
| `current_time` | INT | DEFAULT 0 | Mốc giây đang nghe dở |
| `client_updated_at` | TIMESTAMP | NOT NULL | Mốc thời gian cập nhật từ thiết bị (phục vụ merge xung đột) |
| `updated_at` | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Thời điểm ghi vào DB |
| *(Ràng buộc)* | `UNIQUE(user_id, book_id)` | UNIQUE KEY | Mỗi user chỉ giữ 1 bản ghi tiến trình mới nhất cho mỗi cuốn sách |

---

## 4. Đặc Tả RESTful API Authentication, OTP & Sync

### 4.1. Đăng ký tài khoản
- **Endpoint**: `POST /api/v1/auth/register`
- **Request Body**:
```json
{
  "name": "Minh Anh",
  "email": "minhanh@example.com",
  "password": "Password123!"
}
```
- **Validation Rules**:
  - `name`: Bắt buộc, từ 2 đến 100 ký tự.
  - `email`: Bắt buộc, đúng định dạng email, chưa tồn tại trong `users` (trả `409 Conflict` nếu trùng).
  - `password`: Bắt buộc, tối thiểu 8 ký tự.
- **Response (`201 Created`)** + gắn Header `Set-Cookie: sid=...`:
```json
{
  "success": true,
  "message": "Đăng ký tài khoản thành công!",
  "data": {
    "user": {
      "id": "usr_9f8a7b6c",
      "name": "Minh Anh",
      "email": "minhanh@example.com"
    }
  }
}
```

---

### 4.2. Đăng nhập
- **Endpoint**: `POST /api/v1/auth/login`
- **Request Body**:
```json
{
  "email": "minhanh@example.com",
  "password": "Password123!"
}
```
- **Response Thành công (`200 OK`)** + gắn Header `Set-Cookie: sid=...`:
```json
{
  "success": true,
  "message": "Đăng nhập thành công!",
  "data": {
    "user": {
      "id": "usr_9f8a7b6c",
      "name": "Minh Anh",
      "email": "minhanh@example.com"
    }
  }
}
```
- **Response Lỗi (`401 Unauthorized`)**:
```json
{
  "success": false,
  "error": "INVALID_CREDENTIALS",
  "message": "Email hoặc mật khẩu không chính xác."
}
```

---

### 4.3. Kiểm tra trạng thái phiên đăng nhập hiện tại
- **Endpoint**: `GET /api/v1/auth/me`
- **Mục đích**: Gọi 1 lần khi mở trang web để biết đang là **Guest** hay **User đã đăng nhập**.
- **Response khi đã đăng nhập (`200 OK`)**:
```json
{
  "success": true,
  "data": {
    "authenticated": true,
    "user": {
      "id": "usr_9f8a7b6c",
      "name": "Minh Anh",
      "email": "minhanh@example.com"
    }
  }
}
```
- **Response khi là Guest (`200 OK` hoặc `401 Unauthorized`)**:
  - Frontend xử lý êm ái: giữ trạng thái `user = null`, ứng dụng chạy hoàn toàn bằng `localStorage` như bình thường.

---

### 4.4. Đăng xuất
- **Endpoint**: `POST /api/v1/auth/logout`
- **Hành vi Backend**:
  - Đánh dấu `revoked_at = NOW()` trong `user_sessions` (hoặc xóa key trên Redis).
  - Trả Header xóa cookie: `Set-Cookie: sid=; Path=/; HttpOnly; Max-Age=0`.
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "Đã đăng xuất thành công."
}
```

---

### 4.5. Quên mật khẩu — Bước 1: Gửi OTP về Email
- **Endpoint**: `POST /api/v1/auth/forgot-password`
- **Request Body**:
```json
{
  "email": "minhanh@example.com"
}
```
- **Hành vi Backend**:
  1. Kiểm tra Rate-Limit (tối đa 1 yêu cầu / 60 giây cho mỗi email, tối đa 5 lần / giờ).
  2. Nếu `email` tồn tại trong `users`:
     - Vô hiệu hóa các mã OTP cũ chưa dùng của user này.
     - Sinh mã OTP ngẫu nhiên 6 chữ số (dùng CSPRNG, vd: `crypto.randomInt(100000, 999999)`).
     - Lưu `otp_hash`, `expires_at = NOW() + 10 phút` vào `password_reset_otps`.
     - Gửi email chứa mã OTP tới người dùng.
  3. **Bảo mật chống dò email (Anti User Enumeration)**: Dù email có tồn tại hay không vẫn trả cùng 1 thông báo thành công.
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "Nếu email hợp lệ và tồn tại trong hệ thống, mã OTP 6 chữ số đã được gửi tới hộp thư của bạn (hiệu lực 10 phút)."
}
```

---

### 4.6. Quên mật khẩu — Bước 2: Xác thực OTP & Đổi mật khẩu mới
- **Endpoint**: `POST /api/v1/auth/reset-password`
- **Request Body**:
```json
{
  "email": "minhanh@example.com",
  "otp": "482910",
  "newPassword": "NewPassword456!"
}
```
- **Hành vi Backend**:
  1. Tìm bản ghi OTP mới nhất của `email` có `used_at IS NULL` và `expires_at > NOW()`.
  2. Nếu `attempts >= 5` $\rightarrow$ trả `429 Too Many Requests` (yêu cầu gửi lại mã mới).
  3. So khớp `otp` với `otp_hash`:
     - Sai: tăng `attempts = attempts + 1`, trả `400 Bad Request` (`INVALID_OTP`).
     - Đúng:
       - Cập nhật `password_hash` mới cho user trong bảng `users`.
       - Đánh dấu `used_at = NOW()` cho bản ghi OTP.
       - **Thu hồi toàn bộ phiên đăng nhập cũ** (`revoked_at = NOW()` trong `user_sessions`) để bảo vệ tài khoản.
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "Đổi mật khẩu thành công! Bạn có thể đăng nhập bằng mật khẩu mới."
}
```

---

### 4.7. Đồng bộ hàng loạt tiến trình từ `localStorage` lên Database (Bulk Sync)
- **Endpoint**: `POST /api/v1/playback/sync`
- **Yêu cầu**: Đã đăng nhập (có Cookie `sid` hợp lệ).
- **Thời điểm Frontend gọi**: Ngay sau khi `POST /api/v1/auth/login` hoặc `POST /api/v1/auth/register` thành công.
- **Request Body** *(Frontend quét tất cả key `audiobook_progress_*` trong `localStorage` để gửi lên)*:
```json
{
  "items": [
    {
      "bookId": "cho-toi-xin-mot-ve-di-tuoi-tho",
      "chapterIndex": 2,
      "currentTime": 415,
      "clientUpdatedAt": "2026-11-24T04:30:00Z"
    },
    {
      "bookId": "toi-thay-hoa-vang-tren-co-xanh",
      "chapterIndex": 0,
      "currentTime": 120,
      "clientUpdatedAt": "2026-11-23T15:10:00Z"
    }
  ]
}
```

- **Quy tắc Hợp nhất Xung đột (Merge Strategy ở Backend)**:
  Với từng `bookId` trong tập hợp `localItems` $\cup$ `dbItems`:
  1. **Chỉ có ở `localStorage` (Guest mới nghe trên máy này)**: `INSERT` vào `user_playback_progress`.
  2. **Chỉ có trong DB (Đã nghe trên điện thoại/máy khác)**: Giữ nguyên trong DB và trả về cho Frontend.
  3. **Có ở cả 2 nơi (Xung đột)**:
     - So sánh `clientUpdatedAt` với `db.client_updated_at` (ưu tiên mốc thời gian mới hơn — **Last-Write-Wins**).
     - Nếu `localStorage` cũ chưa có `clientUpdatedAt` (dữ liệu từ phiên bản trước): ưu tiên tiến độ xa hơn (`chapterIndex` lớn hơn; nếu cùng chương thì chọn `currentTime` lớn hơn).

- **Response (`200 OK`)** *(Trả về toàn bộ tiến trình đã hợp nhất để Frontend ghi đè lại `localStorage`)*:
```json
{
  "success": true,
  "data": {
    "merged": [
      {
        "bookId": "cho-toi-xin-mot-ve-di-tuoi-tho",
        "chapterIndex": 2,
        "currentTime": 415,
        "updatedAt": "2026-11-24T04:30:00Z"
      },
      {
        "bookId": "co-gai-den-tu-hom-qua",
        "chapterIndex": 4,
        "currentTime": 260,
        "updatedAt": "2026-11-22T11:00:00Z"
      }
    ]
  }
}
```

---

## 5. Luồng Hoạt Động Chi Tiết (Sequence & Flowcharts)

### 5.1. Luồng Khách (Guest) $\rightarrow$ Đăng nhập $\rightarrow$ Đồng bộ đa thiết bị

```
[Người dùng mở Web lần đầu (Chưa đăng nhập)]
                   │
                   ▼
[Gọi GET /api/v1/auth/me (kèm cookie nếu có)]
                   │
        ┌──────────┴──────────┐
        ▼                     ▼
  (Guest: user=null)    (Đã đăng nhập: user != null)
        │                     │
        ▼                     ▼
[Nghe sách bình thường] [Tải tiến trình từ DB (GET /api/v1/playback/progress)]
[Lưu vào localStorage]  [Ghi cache vào localStorage & Resume ngay đúng giây]
        │
        ▼ (Người dùng bấm Đăng nhập / Đăng ký để lưu tiến trình)
[POST /api/v1/auth/login hoặc /register -> Nhận HttpOnly Cookie `sid`]
        │
        ▼
[Frontend gom toàn bộ key `audiobook_progress_*` từ localStorage]
        │
        ▼
[Gọi POST /api/v1/playback/sync đẩy tiến trình Guest lên Backend]
        │
        ▼
[Backend Merge (Local + DB) theo mốc mới nhất -> Trả mảng `merged`]
        │
        ▼
[Frontend cập nhật lại localStorage & State Audiobook hiện tại]
        │
        ▼ (Khi đang nghe sách ở trạng thái đã đăng nhập)
[Mỗi 5–10 giây hoặc khi Pause / Đổi chương / Chuyển sách]:
  1. Cập nhật ngay `localStorage` (nhanh, offline-friendly)
  2. Gửi `POST /api/v1/playback/progress` (debounce) để đồng bộ lên DB
```

---

### 5.2. Luồng Quên Mật Khẩu Bằng Email OTP

```
[Bấm "Quên mật khẩu?"]
          │
          ▼
[Nhập Email -> Bấm "Gửi mã OTP" -> POST /api/v1/auth/forgot-password]
          │
          ▼
[Backend sinh OTP 6 số, hash lưu DB (hạn 10p), gửi Email]
          │
          ▼
[Người dùng nhập mã OTP 6 số + Mật khẩu mới -> POST /api/v1/auth/reset-password]
          │
     ┌────┴──────────────────────┐
     ▼                           ▼
(OTP sai / Hết hạn / Quá 5 lần) (OTP hợp lệ)
     │                           │
     ▼                           ▼
[Báo lỗi, cho phép gửi lại OTP] [Cập nhật password_hash, đánh dấu OTP đã dùng,
                                 thu hồi toàn bộ Session cũ -> Chuyển về màn Đăng nhập]
```

---

### 5.3. Lưu Ý Xử Lý Khi Đăng Xuất (Logout)
- Khi user bấm **Đăng xuất** (`POST /api/v1/auth/logout`):
  - **Không làm hỏng trải nghiệm**: Web chuyển về chế độ Guest ngay lập tức.
  - **Khuyến nghị bảo mật cho máy dùng chung**: Xóa các key `audiobook_progress_*` của tài khoản vừa đăng xuất khỏi `localStorage` (để người dùng sau đăng nhập tài khoản khác trên cùng máy không bị trộn tiến trình vào tài khoản của họ), chỉ giữ lại `retro_bookshelf_dark_mode`.

---

## 6. Nâng Cấp Nhỏ Phía Frontend Khi Bắt Đầu Ghép Auth

Khi sau này bạn bật tích hợp Auth trên Frontend, chỉ cần thêm 2 điểm nhỏ ở `useAudiobook.js`:
1. Lưu thêm trường `updatedAt: new Date().toISOString()` vào object trong `localStorage`:
   ```json
   { "chapterIndex": 2, "currentTime": 415, "updatedAt": "2026-11-24T04:45:00Z" }
   ```
2. Thêm một nút gọn ở góc phải Header (vd: icon `User` hoặc `"Đăng nhập để lưu tiến trình"`) mở Modal Đăng nhập / Đăng ký / Quên mật khẩu OTP mà không cản trở người dùng Guest.
