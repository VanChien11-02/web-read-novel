# KIẾN TRÚC HỆ THỐNG & LUỒNG HOẠT ĐỘNG (ARCHITECTURE & OPERATIONAL FLOW)

Tài liệu này cung cấp bức tranh toàn cảnh về kiến trúc Frontend của ứng dụng **Kệ Sách Tương Tác (Interactive Bookshelf Showcase)**, hệ thống **Trình phát Audio Đọc Truyện (Audiobook Player)**, các luồng tương tác của người dùng và định hướng tích hợp phía Backend.

---

## 1. Sơ đồ Kiến trúc Tổng thể (System Architecture)

```
+---------------------------------------------------------------------------------------------------+
|                                        TRÌNH DUYỆT CLIENT                                         |
|                                                                                                   |
|  +---------------------------------------------------------------------------------------------+  |
|  |                                  App Container (App.jsx)                                    |  |
|  |  - Nền mượt mà (AmbientAtmosphere.jsx) & Chân cỏ nghệ thuật (GrassLayer.jsx)                |  |
|  |  - Dark Mode State (lưu localStorage 'retro_bookshelf_dark_mode')                           |  |
|  +---------------------------------------------------------------------------------------------+  |
|          |                                              |                                         |
|          v                                              v                                         |
|  +---------------------------+              +--------------------------------------------------+  |
|  |   Header & CategoryTabs   |              |              Bookshelf 3D Area                   |  |
|  | - DonateButton (Modal)    |              | - Hàng Gáy Sách Trái (BookSpine)                 |  |
|  | - Tab "TẤT CẢ"            |              | - Sách Trung Tâm Mở Bìa (ActiveBookCover)        |  |
|  | - Tab "NGUYỄN NHẬT ÁNH"   |              | - Hàng Gáy Sách Phải (BookSpine)                 |  |
|  | - Tab "VĂN HỌC VIỆT NAM"  |              +--------------------------------------------------+  |
|  | - Tab "VĂN HỌC NƯỚC NGOÀI"|                                  |                                 |
|  | - Tab "SÁCH CỦA BẠN"      |                                  v                                 |
|  +---------------------------+              +--------------------------------------------------+  |
|                                             | 1. Thẻ chi tiết sách (BookDetailCard)           |  |
|                                             +--------------------------------------------------+  |
|                                                                 |                                 |
|                                                                 v                                 |
|                        +-----------------------------------------------------------------------+  |
|                        | 2, 3, 4. AUDIOBOOK PLAYER (CHỨC NĂNG ĐỌC TRUYỆN CHÍNH - useAudiobook) |  |
|                        | - 2. Thanh tiến trình audio (kéo tua, thời gian thực / tổng thời gian)|  |
|                        | - 3. Điều khiển: Phát/Tạm dừng, Lùi 15s (-15s), Tiến 15s (+15s)      |  |
|                        |      Chuyển chương trước/sau, menu Danh sách chương (ChapterList)     |  |
|                        | - 4. Tốc độ đọc (0.75x–2x), Âm lượng & Tắt tiếng, Hẹn giờ tắt (Sleep) |  |
|                        |      Tự động phát chương tiếp theo (Auto Next), Nút Thu gọn           |  |
|                        +-----------------------------------------------------------------------+  |
|                                                                 |                                 |
|                                                                 v                                 |
|                        +-----------------------------------------------------------------------+  |
|                        | 5. DẢI CÔNG CỤ & NHẠC NỀN THƯ GIÃN (AmbientMusicControl)               |  |
|                        | - Ô tìm kiếm thời gian thực ("Tìm truyện...")                         |  |
|                        | - Nút "Góp ý" (Mở FeedbackModal)                                      |  |
|                        | - Nút chuyển Dark/Light Mode                                          |  |
|                        | - Nhạc nền thư giãn phụ (Playlist, Repeat1/Shuffle/Tuần tự, Volume)   |  |
|                        +-----------------------------------------------------------------------+  |
|                                                                                                   |
|  +---------------------------------------------------------------------------------------------+  |
|  | [Trạng thái thu gọn]: MiniAudioBar cố định cạnh dưới màn hình khi thu gọn Audiobook Player  |  |
|  +---------------------------------------------------------------------------------------------+  |
|                                                                                                   |
|  +---------------------------------------------------------------------------------------------+  |
|  |                              Các Modal & Cửa sổ tương tác                                   |  |
|  | - BookReaderModal (Bố cục 2 cột, bìa đứng thẳng, "Số chương", nút "ĐỌC NGAY" mở trích đoạn)|  |
|  | - FeedbackModal (Góp ý & Phản hồi: Đề xuất sách, Góp ý UI, Báo lỗi nội dung)               |  |
|  | - DonationModal (Thông tin ủng hộ web phát triển)                                           |  |
|  +---------------------------------------------------------------------------------------------+  |
+---------------------------------------------------------------------------------------------------+
                                         │
                                         ▼ (Tương lai tích hợp API)
+---------------------------------------------------------------------------------------------------+
|                                       BACKEND DỊCH VỤ (API)                                       |
|  - GET  /api/v1/books?category=...&search=...                                                     |
|  - GET  /api/v1/books/:id/chapters                                                                |
|  - POST /api/v1/feedback                                                                          |
|  - GET  /api/v1/playback/progress/:bookId                                                         |
|  - POST /api/v1/playback/progress                                                                 |
|  - GET  /api/v1/playlists                                                                         |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Luồng Hoạt động Chi tiết (User Journey & Flowcharts)

### 2.1. Luồng Khởi động Ứng dụng (App Initialization Flow)
1. **Khởi tạo Theme**: Đọc trạng thái `retro_bookshelf_dark_mode` từ `localStorage`. Nếu là `true`, gắn class `dark` lên thẻ `<html>`.
2. **Khởi tạo Danh sách Sách**:
   - Tải danh sách sách từ `mockBooks.js` (hoặc API `GET /api/v1/books`).
   - Tải danh sách sách người dùng thêm từ `localStorage` (`retro_bookshelf_user_books`).
3. **Thiết lập Sách Active Ban đầu**: Cuốn sách mặc định là *"Cho tôi xin một vé đi tuổi thơ"* (hoặc cuốn sách đầu tiên của danh mục).
4. **Khôi phục Tiến trình Nghe (Resume Playback)**:
   - Hook `useAudiobook` tự động đọc `audiobook_progress_[bookId]` từ `localStorage`.
   - Nếu đã từng nghe cuốn sách này, tự động khôi phục đúng **Chương** và **Số giây** đã nghe trước đó.

---

### 2.2. Luồng Audiobook Đọc Truyện (Audiobook Playback & Control Flow)

`MainWorkspace` gọi `useAudiobook(selectedBook)` và chia sẻ trạng thái với `AudiobookPlayer` trong `BookDetailCard` và với `MiniAudioBar` khi trình phát thu gọn. `ChapterList` nằm trong `AudiobookPlayer` và quản lý trạng thái mở menu tại chỗ.

```
[Người dùng bấm nút Play trên AudiobookPlayer / MiniAudioBar]
                               │
                               ▼
        [Hook useAudiobook kích hoạt vòng lặp phát audio]
                               │
            ┌──────────────────┴──────────────────┐
            ▼                                     ▼
[Cập nhật currentTime mỗi giây]      [Đếm ngược Sleep Timer (nếu bật)]
            │                                     │
            ▼                                     ▼
[Lưu định kỳ vào localStorage]       [Hết giờ: Tự động Pause audio]
            │
            ▼
[Khi currentTime >= durationSeconds]
            │
     ┌──────┴───────────────────────────┐
     ▼                                  ▼
(Auto Next = Bật)               (Auto Next = Tắt)
     │                                  │
     ▼                                  ▼
[Tự động nhảy sang Chương tiếp theo] [Tạm dừng audio và giữ ở cuối]
```

- **Lùi / Tiến 15 giây (`seekRelative`)**: Bấm `-15s` hoặc `+15s`, audio lập tức nhảy mốc thời gian tương ứng và lưu tiến trình mới.
- Nút **Danh sách chương** mở menu cuộn ngay phía trên nút. Khi người dùng chọn một mục, `selectChapter` cập nhật chương, đưa thời gian về `0` và lưu vị trí theo ID sách. Menu đóng và trả tiêu điểm về nút mở.
- **Tốc độ đọc (`changeRate`)**: Người dùng chọn `0.75x`, `1x`, `1.25x`, `1.5x`, `2x`; tốc độ đếm thời gian và phát audio tự động nhân tỉ lệ.
- **Thu gọn / Mở rộng Player**:
  - Khi bấm nút mũi tên xuống `v`, `AudiobookPlayer` ẩn đi và `MiniAudioBar` xuất hiện cố định ở đáy màn hình.
  - Khi bấm vào `MiniAudioBar`, player bung trở lại giao diện đầy đủ.

---

### 2.3. Phân Cấp 2 Luồng Âm Thanh (Audiobook vs. Ambient Music)

| Đặc tính | Audio Đọc Truyện (Audiobook) | Nhạc Nền Thư Giãn (Ambient Music) |
| :--- | :--- | :--- |
| **Vai trò** | **Chức năng chính**, cốt lõi của website | **Chức năng phụ**, tăng trải nghiệm thư giãn |
| **Vị trí** | Nằm trong thẻ chi tiết. Thẻ ở bên phải kệ trên máy tính và dưới kệ trên điện thoại. | Nằm ở dải điều khiển dưới kệ và thẻ chi tiết, với các nút phát và chỉnh âm lượng cùng hàng trên điện thoại. |
| **Danh sách** | `ChapterList` mở phía trên nút **Danh sách chương**. | Nút danh sách nhạc nền mở menu phía trên thẻ. |
| **Điều khiển** | Tua tiến độ, Lùi/Tiến 15s, Tốc độ, Chương, Sleep Timer | Bật/Tắt, Chọn bài (Playlist), Trước/Sau, Lặp lại/Ngẫu nhiên/Tuần tự, Âm lượng |
| **Nội dung** | Tiến độ nghe được mô phỏng theo dữ liệu thời lượng từng chương. | Chuỗi hòa âm Piano / Hộp nhạc êm dịu (Web Audio API) |

---

### 2.4. Luồng Màn Hình Đọc Thử & Chi Tiết Sách (Book Detail & Reader Flow)

```
[Người dùng nhấp vào bìa sách ở giữa hoặc bấm Enter]
                         │
                         ▼
        [Mở BookReaderModal toàn màn hình]
                         │
      ┌──────────────────┴──────────────────┐
      ▼                                     ▼
[Cột Trái: Thông tin tác phẩm]      [Cột Phải: Bìa sách đứng thẳng]
- Breadcrumb màu xanh               - Hiển thị bìa sách khổ lớn
- Tiêu đề Serif cực lớn             - Bóng đổ 3D mềm mại
- Năm XB / Thể loại
- Tóm tắt cốt truyện
- Tác giả in nghiêng
- Nút viền xanh: [ ĐỌC NGAY ]
                         │
                         ▼ (Bấm "ĐỌC NGAY")
[Bung mở phần Trích đoạn tác phẩm]
- Nội dung trích đoạn văn học chọn lọc
- Chân trang: Nhà xuất bản · Số trang · Số chương (thay thế Đánh giá)
                         │
                         ▼ (Bấm "ĐÓNG" hoặc phím Esc)
[Đóng màn hình đọc, trở về kệ sách 3D ban đầu]
```

---

### 2.5. Luồng Gửi Góp Ý & Phản Hồi (Feedback Flow)

```
[Người dùng bấm nút "Góp ý" trên thanh công cụ]
                         │
                         ▼
             [Mở Modal: FeedbackModal]
                         │
[Chọn Chủ đề: Đề xuất sách / Góp ý UI / Báo lỗi / Khác]
[Nhập Tên (tùy chọn), Tiêu đề*, Nội dung chi tiết*]
                         │
                         ▼
                [Bấm "Gửi góp ý"]
                         │
         ┌───────────────┴───────────────┐
         ▼                               ▼
[Lưu tạm localStorage]         [Gửi POST /api/v1/feedback]
         │                               │
         ▼                               ▼
[Đóng Modal và hiển thị Toast: "Cảm ơn bạn đã gửi góp ý!"]
```

---

### 2.6. Kiến Trúc Phiên Đăng Nhập (Session/Cookie) & Đồng Bộ Đa Thiết Bị (Tùy chọn)
- Ứng dụng hoạt động theo nguyên tắc **Guest-First**: người dùng không cần đăng nhập vẫn dùng trọn vẹn mọi tính năng; tiến trình nghe lưu cục bộ trên `localStorage`.
- Khi cần đồng bộ tiến trình nghe giữa máy tính và điện thoại, xem đặc tả chi tiết cơ chế **HttpOnly Cookie Session**, đăng ký/đăng nhập (`name`, `email`, `password`), quên mật khẩu **OTP qua Email** và thuật toán **Bulk Sync `localStorage` $\leftrightarrow$ Database** tại **[AUTH_SESSION_AND_SYNC.md](./AUTH_SESSION_AND_SYNC.md)**.
