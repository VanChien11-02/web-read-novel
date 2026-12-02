# ĐẶC TẢ GIAO DIỆN, FORMS, NÚT BẤM & TƯƠNG TÁC (FORMS & INTERACTIONS)

Tài liệu này tổng hợp toàn bộ các Form biểu mẫu, trường nhập liệu (Inputs), Nút bấm (Buttons) và các hành vi tương tác phía người dùng (User Interactions) trong toàn bộ ứng dụng.

---

## 1. Danh Sách Các Biểu Mẫu (Forms & Modals)

### 1.1. Form Góp Ý & Phản Hồi (`FeedbackModal.jsx`)
- **Vị trí**: Mở khi người dùng nhấn nút `Góp ý` trên thanh điều khiển Glassmorphism.
- **Mục đích**: Thu thập ý kiến đóng góp, phản hồi trải nghiệm hoặc đề xuất thêm tác phẩm mới từ bạn đọc.
- **Chi tiết các trường dữ liệu (Form Fields)**:

| Tên trường (Field) | Loại (Input Type) | Bắt buộc | Giá trị mặc định | Placeholder / Ghi chú |
| :--- | :--- | :--- | :--- | :--- |
| `type` | `button group` (Category selector) | **Có** | `'request-book'` | Gồm 4 chủ đề: Đề xuất thêm sách, Góp ý giao diện, Báo lỗi nội dung, Ý kiến khác |
| `name` | `text` | Không | `""` | `Bạn đọc...` (Nickname người gửi) |
| `title` | `text` | **Có** | `""` | `Bảy bước tới mùa hè` hoặc tiêu đề ý kiến |
| `content` | `textarea` | **Có** | `""` | `Chia sẻ cảm nghĩ, đề xuất tính năng...` |

- **Các Nút bấm trong Form**:
  1. **Nút "Hủy bỏ"**: Hủy form và đóng modal.
  2. **Nút "Gửi góp ý" (`type="submit"`)**:
     - Lưu vào `localStorage` (`retro_bookshelf_feedbacks`).
     - Hiển thị Toast thông báo: *"Cảm ơn bạn đã gửi góp ý: [Tiêu đề]!"*.
     - *(Khi tích hợp Backend)*: Gửi request `POST /api/v1/feedback`.

---

### 1.2. Màn Hình Đọc Thử & Chi Tiết Sách (`BookReaderModal.jsx`)
- **Vị trí**: Kích hoạt khi người dùng nhấp trực tiếp vào bìa cuốn sách đang mở ở trung tâm kệ sách hoặc nhấn phím `Enter`.
- **Bố cục giao diện chuẩn xác theo thiết kế**:
  1. **Thanh Header trên cùng**:
     - Góc trái: Nút `ĐÓNG` đóng khung viền mảnh (`border border-stone-800`), font chữ in hoa thanh mảnh.
     - Chính giữa: Tiêu đề tác giả bằng font Serif trang nhã (`Nguyễn Nhật Ánh`) kèm phụ đề `NHÀ VĂN` in hoa giãn chữ bên dưới.
  2. **Bìa sách trung tâm**:
     - Đặt thẳng đứng ở chính giữa màn hình (không xoay nghiêng), hiển thị đầy đủ bìa sách sắc nét kèm bóng đổ mềm 3D.
  3. **Cụm nội dung văn bản (Căn lề trái bên dưới bìa sách)**:
     - Dòng Breadcrumb màu xanh dương đậm: `[TÊN TÁC GIẢ] / [THỂ LOẠI]` (ví dụ: `NGUYỄN NHẬT ÁNH / TUỔI THƠ`).
     - Tên tác phẩm (`title`) bằng font Serif cổ điển cỡ lớn (`text-3xl md:text-4xl`).
     - Dòng thông số phụ: `[NĂM XUẤT BẢN] / [LOẠI TÁC PHẨM]` (ví dụ: `2008 / TRUYỆN DÀI`).
     - Đoạn văn tóm tắt nội dung tác phẩm (`synopsis`).
     - Khối trích đoạn văn học chọn lọc (`excerpt`) định dạng trích dẫn nghệ thuật.
     - Chân trang hiển thị: **Nhà xuất bản**, **Số trang** và **Số chương** (thay thế trường Đánh giá bằng Số chương).
- **Tương tác**:
  - Nhấn nút `ĐÓNG` hoặc nhấn phím `Escape` trên bàn phím để quay trở lại giao diện kệ sách.

---

### 1.3. Modal Ủng Hộ Web Phát Triển (`DonationModal.jsx`)
- **Vị trí**: Mở khi nhấn nút pill `💛 ỦNG HỘ WEB PHÁT TRIỂN` ở góc trên bên trái Header.
- **Thành phần**:
  - Biểu tượng trái tim hồng có hiệu ứng đập nhẹ.
  - Thông điệp tri ân người yêu sách văn học Việt Nam.
  - Mã QR Code giả lập nghệ thuật ("Tặng 1 tách trà").
  - Khung thông tin tài khoản ngân hàng và nút chép số tài khoản nhanh.

---

## 2. Bố Cục Trang Chủ & Trình Phát Audiobook Chính

### 2.1. Bố cục trang chủ

`MainWorkspace` đặt kệ sách bên trái và thẻ chi tiết sách bên phải trên máy tính. Trên điện thoại, thẻ chi tiết xếp ngay dưới kệ. Nhạc nền nằm ở dải điều khiển bên dưới hai khu vực này.

1. **Kệ sách 3D và bìa sách trung tâm**.
2. **Thẻ chi tiết sách** (`BookDetailCard`) hiển thị tên, tác giả, năm xuất bản, số chương, trình phát sách nói và nút **Đọc thử & chi tiết sách**.
3. **Dải công cụ** đặt `AmbientMusicControl` bên dưới kệ và thẻ chi tiết. Trên máy tính, dải này còn có ô tìm kiếm, nút **Góp ý** và nút đổi giao diện.

### 2.2. Trình phát sách nói và danh sách chương

- `AudiobookPlayer` có thanh tua và hàng nút **Chương trước**, **Lùi 15 giây**, **Phát/Tạm dừng**, **Tiến 15 giây** và **Chương kế tiếp**. Trên điện thoại, thẻ dùng lề và khoảng cách dọc nhỏ hơn.
- Nút **Danh sách chương** mở `ChapterList` ngay phía trên nút. Danh sách cuộn được, hiển thị số thứ tự, tên, thời lượng và đánh dấu chương hiện tại.
- Chọn một chương để chuyển đến đầu chương, giữ trạng thái phát hoặc tạm dừng đang có và đóng danh sách. Bấm lại nút mở, bấm ra ngoài hoặc nhấn `Escape` khi tiêu điểm đang ở nút mở hay một mục trong menu để đóng. Khi chọn chương hoặc nhấn `Escape`, tiêu điểm trở về nút mở.
- Nút **Tự chuyển** quyết định có chuyển sang chương kế tiếp khi hết chương. Phần **Tùy chọn nghe** chứa tốc độ `0.75×`, `1×`, `1.25×`, `1.5×`, `2×`, hẹn giờ tắt sau 15, 30, 45 hoặc 60 phút, âm lượng và tắt tiếng.
- Tiến trình nghe được lưu theo từng cuốn vào `localStorage`. Nút **Thu gọn trình phát audio** đưa bộ điều khiển xuống `MiniAudioBar` ở đáy màn hình. Bấm **Mở trình phát** hoặc nút mở rộng trên thanh để quay lại thẻ đầy đủ.

### 2.3. Nhạc nền thư giãn

- Nút có biểu tượng danh sách và chỉ số bài hiện tại, ví dụ `1/10`, mở menu phía trên thẻ. Menu hiển thị tên bài, thể loại, thời lượng, chế độ phát và dấu tích ở bài đang chọn.
- Các nút phát, tạm dừng, chuyển bài, phát ngẫu nhiên, lặp lại và âm lượng điều khiển nhạc nền độc lập với sách nói. Khi cả lặp lại và ngẫu nhiên đều tắt, hệ thống chuyển bài tuần tự.
- Ở độ rộng 320 px và 390 px, cụm nút phát và âm lượng nằm cùng một hàng. Thanh tiến trình nằm ngay phía trên hàng nút.
