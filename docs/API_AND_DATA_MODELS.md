# ĐẶC TẢ DỮ LIỆU & THIẾT KẾ API BACKEND (API & DATA MODELS)

Tài liệu này định nghĩa cấu trúc dữ liệu thực thể (Database Schema) và các điểm cuối API (RESTful API Contract) được cập nhật đồng bộ với các tính năng mới: **Audiobook Player đọc truyện**, **Bố cục chi tiết sách 2 cột**, **Số chương** và **Hệ thống Góp ý & Phản hồi**.

---

## 1. Thiết Kế Cơ Sở Dữ Liệu Khuyến Nghị (Database Schema)

### 1.1. Bảng `categories` (Danh mục sách)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | VARCHAR(50) | PRIMARY KEY | Slug danh mục (`nguyen-nhat-anh`, `van-hoc-viet-nam`,...) |
| `name` | VARCHAR(100) | NOT NULL | Tên hiển thị trên Tab ("NGUYỄN NHẬT ÁNH",...) |
| `order_index` | INT | DEFAULT 0 | Thứ tự sắp xếp các tab từ trái sang phải |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Ngày tạo |

### 1.2. Bảng `books` (Thông tin tác phẩm)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | VARCHAR(100) | PRIMARY KEY | Slug duy nhất của sách (vd: `cho-toi-xin-mot-ve-di-tuoi-tho`) |
| `title` | VARCHAR(255) | NOT NULL | Tên tác phẩm |
| `author` | VARCHAR(150) | NOT NULL | Tên tác giả |
| `category_id` | VARCHAR(50) | FOREIGN KEY | Liên kết đến bảng `categories.id` |
| `genre` | VARCHAR(100) | DEFAULT 'TUỔI THƠ' | Thể loại truyện hiển thị trên breadcrumb (`TUỔI THƠ`, `HỌC TRÒ`,...) |
| `book_type` | VARCHAR(100) | DEFAULT 'TRUYỆN DÀI' | Loại tác phẩm (`TRUYỆN DÀI`, `TIỂU THUYẾT`,...) |
| `year` | INT | NOT NULL | Năm xuất bản |
| `spine_color` | VARCHAR(20) | DEFAULT '#8a8d86' | Mã màu Hex của gáy sách |
| `spine_text_color` | VARCHAR(20) | DEFAULT '#1e293b' | Màu chữ trên gáy sách |
| `cover_bg` | VARCHAR(20) | DEFAULT '#fbf9f4' | Màu nền bìa sách |
| `cover_text_color` | VARCHAR(20) | DEFAULT '#1f2937' | Màu chữ tiêu đề bìa |
| `cover_url` | VARCHAR(500) | NULLABLE | Link ảnh bìa thực tế (nếu có, null sẽ dùng SVG vector) |
| `illustration_type`| VARCHAR(50) | DEFAULT 'default' | Loại hình minh họa vector (`tuoitho`, `hoavangcoxanh`,...) |
| `badge` | VARCHAR(150) | NULLABLE | Nhãn giải thưởng / ghi chú đặc biệt |
| `synopsis` | TEXT | NULLABLE | Tóm tắt cốt truyện |
| `excerpt` | TEXT | NULLABLE | Đoạn trích chọn lọc hiển thị trong Modal đọc thử |
| `pages` | INT | DEFAULT 200 | Số trang |
| `chapters_count` | INT | DEFAULT 12 | **Tổng số chương sách** (thay thế trường Đánh giá) |
| `publisher` | VARCHAR(150) | DEFAULT 'NXB Trẻ'| Nhà xuất bản |
| `is_active` | BOOLEAN | DEFAULT TRUE | Trạng thái hiển thị |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Ngày tạo |

### 1.3. Bảng `book_chapters` (Chương sách & File Audio Đọc Truyện)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT AUTO_INCREMENT | PRIMARY KEY | Khóa chính |
| `book_id` | VARCHAR(100) | FOREIGN KEY | Liên kết đến `books.id` |
| `chapter_index` | INT | NOT NULL | Số thứ tự chương (bắt đầu từ 1) |
| `title` | VARCHAR(255) | NOT NULL | Tiêu đề chương (vd: "Chương 1: Tóm lại là một ngày buồn bã") |
| `duration` | VARCHAR(10) | NOT NULL | Thời lượng hiển thị dạng chuỗi (vd: "14:25") |
| `duration_seconds` | INT | NOT NULL | Thời lượng tính bằng giây phục vụ tính toán thanh tua |
| `audio_url` | VARCHAR(500) | NULLABLE | Đường dẫn file MP3/M4A giọng đọc chương này |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Ngày tạo |

### 1.4. Bảng `user_playback_progress` (Lưu vị trí nghe - Resume Playback)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT AUTO_INCREMENT | PRIMARY KEY | Khóa chính |
| `user_id` | VARCHAR(100) | NOT NULL | ID người dùng hoặc session ID vô danh |
| `book_id` | VARCHAR(100) | FOREIGN KEY | Cuốn sách đang nghe |
| `chapter_index` | INT | DEFAULT 0 | Chỉ mục chương đang nghe dở |
| `current_time` | INT | DEFAULT 0 | Mốc giây đang nghe dở (giây) |
| `updated_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Lần nghe cuối |

### 1.5. Bảng `feedbacks` (Góp ý & Đóng góp từ bạn đọc)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT AUTO_INCREMENT | PRIMARY KEY | Khóa chính |
| `name` | VARCHAR(100) | NULLABLE | Tên / Nickname người gửi |
| `type` | VARCHAR(50) | NOT NULL | Chủ đề: `request-book`, `ui-ux`, `report-error`, `other` |
| `title` | VARCHAR(255) | NOT NULL | Tiêu đề ý kiến hoặc Tên sách muốn đề xuất |
| `content` | TEXT | NOT NULL | Nội dung góp ý chi tiết |
| `status` | ENUM | DEFAULT 'PENDING' | Trạng thái: `PENDING`, `REVIEWED`, `RESOLVED` |
| `client_ip` | VARCHAR(45) | NULLABLE | Địa chỉ IP người gửi |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời gian gửi form |

### 1.6. Bảng `playlists` (Danh sách nhạc nền thư giãn)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | INT AUTO_INCREMENT | PRIMARY KEY | Khóa chính |
| `title` | VARCHAR(150) | NOT NULL | Tên bản nhạc nền (vd: "Nắng qua ô cửa") |
| `genre` | VARCHAR(100) | NOT NULL | Thể loại (vd: "PIANO KHÔNG LỜI") |
| `notes_json` | JSON | NOT NULL | Mảng tần số âm thanh (Hz) dùng cho Web Audio Synth |

---

## 2. Đặc Tả RESTful API Endpoints

### 2.1. Lấy danh sách sách (kèm chương và audio)
- **Endpoint**: `GET /api/v1/books`
- **Query Parameters**:
  - `category` *(tùy chọn)*: `all`, `nguyen-nhat-anh`, `van-hoc-viet-nam`,...
  - `search` *(tùy chọn)*: Từ khóa tìm kiếm tên sách hoặc tác giả.

- **Ví dụ Phản hồi Thành công (200 OK)**:
```json
{
  "success": true,
  "data": [
    {
      "id": "cho-toi-xin-mot-ve-di-tuoi-tho",
      "title": "Cho tôi xin một vé đi tuổi thơ",
      "author": "Nguyễn Nhật Ánh",
      "category": "nguyen-nhat-anh",
      "genre": "TUỔI THƠ",
      "bookType": "TRUYỆN DÀI",
      "year": 2008,
      "spineColor": "#e9ece5",
      "spineTextColor": "#1f2937",
      "coverBg": "#fbf9f4",
      "coverTextColor": "#24452a",
      "coverUrl": null,
      "illustrationType": "tuoitho",
      "badge": "Giải thưởng Văn học ASEAN 2010",
      "synopsis": "Cậu bé Mùi cùng nhóm bạn thân trong thế giới tuổi nhỏ hồn nhiên và nghịch ngợm...",
      "excerpt": "“Tôi viết cuốn sách này không dành cho trẻ em. Tôi viết cho những ai từng là trẻ em.”...",
      "pages": 212,
      "chaptersCount": 12,
      "publisher": "NXB Trẻ",
      "chapters": [
        {
          "id": 1,
          "title": "Chương 1: Tóm lại là một ngày buồn bã",
          "duration": "14:25",
          "durationSeconds": 865,
          "audioUrl": "https://api.example.com/audio/cho-toi-xin-mot-ve/chap-1.mp3"
        },
        {
          "id": 2,
          "title": "Chương 2: Bố mẹ đã sai rồi",
          "duration": "18:40",
          "durationSeconds": 1120,
          "audioUrl": "https://api.example.com/audio/cho-toi-xin-mot-ve/chap-2.mp3"
        }
      ]
    }
  ]
}
```

---

### 2.2. Gửi Góp Ý & Phản Hồi (Từ FeedbackModal)
- **Endpoint**: `POST /api/v1/feedback`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "name": "Hoàng Nam",
  "type": "request-book",
  "title": "Bảy bước tới mùa hè",
  "content": "Mong ban quản trị bổ sung tác phẩm Bảy bước tới mùa hè của bác Ánh."
}
```

- **Ví dụ Phản hồi Thành công (201 Created)**:
```json
{
  "success": true,
  "message": "Cảm ơn bạn đã gửi góp ý!",
  "data": {
    "id": 102,
    "status": "PENDING",
    "createdAt": "2026-11-20T10:45:00Z"
  }
}
```

---

### 2.3. Lưu & Phục Hồi Tiến Trình Nghe (Resume Playback API)
- **Lấy tiến trình nghe**: `GET /api/v1/playback/progress/:bookId`
  - **Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "bookId": "cho-toi-xin-mot-ve-di-tuoi-tho",
      "chapterIndex": 0,
      "currentTime": 215,
      "updatedAt": "2026-11-20T10:40:00Z"
    }
  }
  ```

- **Cập nhật tiến trình nghe**: `POST /api/v1/playback/progress`
  - **Request Body**:
  ```json
  {
    "bookId": "cho-toi-xin-mot-ve-di-tuoi-tho",
    "chapterIndex": 1,
    "currentTime": 340,
    "clientUpdatedAt": "2026-11-24T04:40:00Z"
  }
  ```

---

### 2.4. Tài khoản, Session/Cookie, OTP Quên Mật Khẩu & Đồng Bộ Hàng Loạt (Sync)
> Xem đặc tả chi tiết đầy đủ (Bảng `users`, `user_sessions`, `password_reset_otps`, cấu hình `HttpOnly Cookie`, luồng OTP email và thuật toán merge `POST /api/v1/playback/sync` từ `localStorage` lên Database) tại file **[AUTH_SESSION_AND_SYNC.md](./AUTH_SESSION_AND_SYNC.md)**.
