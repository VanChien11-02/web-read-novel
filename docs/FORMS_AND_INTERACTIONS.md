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

### 2.1. Cấu Trúc Bố Trí Dọc Tại Trang Chủ
Giao diện chính được sắp xếp theo đúng thứ tự ưu tiên:
1. **Kệ sách 3D và bìa sách trung tâm**.
2. **Tên truyện và năm xuất bản** (`BookTitleDisplay`).
3. **Trình phát Audio Đọc Truyện chính** (`AudiobookPlayer`):
   - **Thanh tiến trình audio**: Hiển thị thời gian hiện tại / tổng thời lượng, có thể kéo tua linh hoạt.
   - **Hàng nút điều khiển**: Chuyển chương trước, Lùi 15s (`-15s`), Play/Pause, Tiến 15s (`+15s`), Chuyển chương sau.
   - **Tốc độ đọc**: Lựa chọn nhanh `0.75x`, `1x`, `1.25x`, `1.5x`, `2x`.
   - **Âm lượng**: Icon loa và thanh trượt âm lượng 0–100% kèm chế độ tắt tiếng.
   - **Hẹn giờ tắt (Sleep Timer)**: Tùy chọn 15, 30, 45, 60 phút kèm đồng hồ đếm ngược.
   - **Tự động chuyển chương (Auto Next)**: Tự động phát tiếp khi hết chương.
   - **Lưu vị trí nghe lần cuối (Resume Playback)**: Tự động lưu tiến trình theo từng cuốn sách vào `localStorage`.
4. **Trạng thái thu gọn (Mini Audio Bar)**:
   - Khi bấm nút thu gọn, audio player chính ẩn đi và xuất hiện thanh mini audio bar nhỏ gọn cố định ở đáy màn hình.
   - Bấm vào thanh mini bar sẽ mở rộng lại trình phát đầy đủ.
5. **Thanh tìm kiếm, Góp ý và các chức năng phụ** (`GlassControls`):
   - Ô tìm kiếm thời gian thực ("Tìm truyện...").
   - Nút `Góp ý` mở `FeedbackModal`.
   - Nút chuyển Dark/Light Mode.
   - Cụm **Nhạc nền thư giãn phụ (Ambient Sound)**:
     - Hiển thị tên bài đang chọn kèm số thứ tự (vd: `Nắng qua ô cửa (1/10)`).
     - **Menu Danh sách bài hát (Playlist Dropdown)**: Nhấp vào tên bài để mở danh sách 10 bản nhạc nền (Piano, Acoustic, Ambient) có số thứ tự, thể loại, thời lượng, nhãn chế độ phát hiện tại và dấu tích chọn bài đang phát.
     - Nút lùi bài (`SkipBack`) và tiến bài (`SkipForward`).
     - **Chế độ chuyển bài**:
       - Nút **Chạy lại bài hiện tại (`Repeat1`)**: Lặp lại bài đang chọn khi kết thúc.
       - Nút **Phát ngẫu nhiên (`Shuffle`)**: Tự động chuyển sang bài ngẫu nhiên khác khi kết thúc hoặc bấm Next.
       - *Mặc định (không chọn cả 2)*: Chuyển bài **tuần tự** từ bài 1 đến bài 10 rồi quay vòng.
     - **Thanh điều chỉnh âm lượng & Tắt tiếng (`Volume2`/`VolumeX` + Slider)**: Điều chỉnh trực tiếp độ lớn nhạc nền qua Web Audio Master GainNode, độc lập với âm lượng giọng đọc Audiobook.
     - Công tắc gạt Bật/Tắt riêng biệt, độc lập hoàn toàn với Audio đọc truyện.
