# KỆ SÁCH TƯƠNG TÁC TUỔI THƠ (INTERACTIVE BOOKSHELF & AUDIOBOOK SHOWCASE)

> Không gian trưng bày sách trực quan, giàu tính thẩm mỹ hoài niệm, tái hiện trọn vẹn cảm xúc trong trẻo của các tác phẩm văn học học trò — đặc biệt là kho tàng truyện dài của nhà văn **Nguyễn Nhật Ánh**, tích hợp **Trình phát Audio Đọc Truyện (Audiobook Player)** chuyên nghiệp và **Nhạc nền thư giãn Web Audio**.

---

## 📖 Giới Thiệu Dự Án

Ứng dụng được thiết kế theo phong cách **Full-viewport Aesthetic & Editorial Layout**:

1. **Kệ sách 3D/2.5D chân thực**:
   - Dãy gáy sách đứng kề nhau với hiệu ứng trụ cong đa chiều, tên sách in dọc (`writing-mode: vertical-rl`), khung viền năm xuất bản và ô thumbnail minh họa nghệ thuật.
   - Cuốn sách đang chọn vươn ra trung tâm, mở to, xoay nghiêng `-4°` với bóng đổ hai tầng mềm mại.
   - Bìa & Gáy sách tự sinh bằng CSS/SVG sắc nét, không lo vỡ ảnh, đồng thời hỗ trợ sẵn trường `coverUrl` để thay thế bằng ảnh bìa thật.

2. **Trình phát Audio Đọc Truyện (Audiobook Player - Chức năng chính)**:
   - Bố trí trực tiếp dưới tên truyện và năm xuất bản.
   - **Thanh tiến trình kéo tua**: Hiển thị thời gian thực và tổng thời lượng chương (`00:xx / 14:25`).
   - **Cụm nút điều khiển**: Phát/Tạm dừng, **Lùi 15 giây (`-15s`)**, **Tiến 15 giây (`+15s`)**, Chuyển chương trước/sau (`|◀`, `▶|`).
   - Nút **Danh sách chương** mở menu cuộn ngay phía trên nút. Menu hiển thị số thứ tự, tên, thời lượng và đánh dấu chương hiện tại. Chọn một chương để chuyển sang chương đó và đóng menu.
   - Trên điện thoại, thẻ phát dùng khoảng cách và lề nhỏ hơn, với các nút nghe và thanh tiến trình ngay trong thẻ.
   - **Tùy chọn nâng cao**: Tốc độ đọc (`0.75x`, `1x`, `1.25x`, `1.5x`, `2x`), Âm lượng & Tắt tiếng, **Hẹn giờ tắt (Sleep Timer: 15, 30, 45, 60 phút)**, Tự động phát chương tiếp theo (**Auto Next**).
   - **Lưu vị trí nghe lần cuối (Resume Playback)**: Tự động ghi nhớ chương và giây đang nghe dở của từng cuốn sách vào `localStorage`.
   - **Trạng thái thu gọn (Mini Audio Bar)**: Khi thu gọn player, xuất hiện thanh mini audio bar đính cố định ở cạnh dưới màn hình giúp người dùng thoải mái tìm kiếm hay đọc truyện khác mà không bị gián đoạn.

3. **Màn hình Đọc thử & Chi tiết sách 2 Cột (Book Detail Reader)**:
   - **Cột trái**: Breadcrumb màu xanh (`NGUYỄN NHẬT ÁNH / TUỔI THƠ`), Tiêu đề font Serif cực lớn xuống dòng tự nhiên, Năm xuất bản & Thể loại (`2008 / TRUYỆN DÀI`), Tóm tắt cốt truyện, Tác giả in nghiêng, Nút viền xanh `[ ĐỌC NGAY ]` mở trích đoạn tác phẩm.
   - **Cột phải**: Bìa sách đứng thẳng khổ lớn với bóng đổ mềm 3D.
   - **Chân trang**: Nhà xuất bản, Số trang, **Số chương** (đã thay thế trường Đánh giá).
   - Nút `[ ĐÓNG ]` đóng khung viền mảnh góc trên bên trái.

4. **Nhạc nền thư giãn độc lập (Ambient Music Player)**:
   - Phân cấp rõ ràng là chức năng phụ, không bị nhầm lẫn nút Play với giọng đọc audio.
   - Tích hợp bộ tổng hợp âm thanh **Web Audio API** (Piano, Acoustic, Hộp nhạc du dương không cần file MP3 tĩnh).
   - Nút danh sách nhạc nền, có số thứ tự bài hiện tại trên tổng số bài, mở menu chọn nhạc ngay phía trên thẻ phát.
   - **Chế độ phát linh hoạt**: Hỗ trợ **Chạy lại bài hiện tại (`Repeat1`)**, **Chuyển bài ngẫu nhiên (`Shuffle`)**, hoặc **Tuần tự** (mặc định khi không chọn cả 2).
   - **Thanh điều chỉnh âm lượng & Tắt tiếng** độc lập với giọng đọc Audiobook.
   - Trên điện thoại, cụm phát, chuyển bài và chỉnh âm lượng nằm cùng một hàng ở độ rộng 320 px và 390 px.

5. **Hệ thống Góp ý & Phản hồi (`FeedbackModal`)**:
   - Nút `Góp ý` trên thanh công cụ đáy.
   - 4 chủ đề phân loại: *Đề xuất thêm sách*, *Góp ý giao diện*, *Báo lỗi nội dung*, *Ý kiến khác*.

---

## 🛠 Công Nghệ Sử Dụng

- **Core**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Custom 3D Cylindrical Sheen, Writing Mode, Glassmorphism tối ưu GPU)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animation**: CSS GPU-accelerated Transitions & Keyframes (`transform`, `opacity`) — nhẹ hơn ~136KB JS so với dùng thư viện animation rời
- **Typography**: Google Fonts tiếng Việt ([Lora](https://fonts.google.com/specimen/Lora) Serif, [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) & [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro))
- **Sound**: Web Audio API Sound Synthesis

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Local

### 1. Yêu cầu hệ thống
- Đã cài đặt [Node.js](https://nodejs.org/) 20.19 trở lên trong nhánh 20.x, hoặc từ 22.12 trở lên, theo yêu cầu của Vite 8.

### 2. Cài đặt các thư viện phụ thuộc
Mở terminal tại thư mục gốc của dự án (`web_read_novel`):
```bash
npm install
```

### 3. Khởi chạy Development Server
```bash
npm run dev
```
Sau khi lệnh chạy thành công, mở trình duyệt và truy cập:
👉 **`http://localhost:5173/`**

Nếu Windows báo `EPERM` khi Vite xóa file trong `node_modules\.vite`, hãy dừng các phiên Vite của dự án rồi chạy `npm run dev -- --force`. Nếu cache cũ thiếu quyền xóa, hãy dùng tài khoản có quyền đổi tên thư mục `node_modules\.vite` thành một tên dự phòng chưa tồn tại. Sau đó chạy lại `npm run dev` bằng tài khoản dùng để phát triển để Vite tạo cache mới.

### 4. Đóng gói cho Production
```bash
npm run build
```
Để xem trước bản build production tại máy:
```bash
npm run preview
```

---

## ⌨️ Phím Tắt Điều Khiển (Keyboard Navigation)

| Phím bấm | Chức năng |
| :--- | :--- |
| `←` (Mũi tên Trái) | Chuyển sang cuốn sách liền trước trên kệ |
| `→` (Mũi tên Phải) | Chuyển sang cuốn sách kế tiếp trên kệ |
| `Enter` | Mở màn hình đọc thử chi tiết của cuốn sách đang mở ở giữa |
| `Escape` | Đóng màn hình đọc hoặc cửa sổ đang mở. Đóng menu chương hoặc nhạc nền khi tiêu điểm ở trong nút mở hoặc menu tương ứng. |

---

## 📂 Cấu Trúc Dự Án & Tài Liệu Dành Cho Backend

Toàn bộ tài liệu đặc tả luồng hoạt động, cấu trúc database và RESTful API cho đội ngũ Backend được lưu trữ đầy đủ trong thư mục `docs/`:

```text
web_read_novel/
├── docs/                                  # TÀI LIỆU CHI TIẾT DÀNH CHO BACKEND
│   ├── ARCHITECTURE_AND_FLOW.md           # Sơ đồ kiến trúc, luồng Audiobook & Resume Playback
│   ├── API_AND_DATA_MODELS.md             # Thiết kế DB Schema (books, book_chapters, feedbacks) & API
│   ├── FORMS_AND_INTERACTIONS.md          # Chi tiết các Form, Playlist Dropdown, nút bấm & tương tác
│   └── AUTH_SESSION_AND_SYNC.md           # Đặc tả Session/Cookie, Login/Register, OTP & Sync tiến trình nghe
│
├── src/
│   ├── assets/                            # Họa tiết và vector minh họa
│   ├── components/
│   │   ├── background/                    # Nền bầu trời, bụi nắng bokeh & chân cỏ nghệ thuật
│   │   ├── bookshelf/                     # Kệ sách 3D, gáy sách trụ tròn & bìa sách trung tâm
│   │   ├── book-details/                  # Tiêu đề sách lớn, năm xuất bản & mũi tên điều hướng
│   │   ├── audiobook/                     # AudiobookPlayer, menu ChapterList và MiniAudioBar thu gọn
│   │   ├── controls/                      # Thanh điều khiển kính mờ (Tìm kiếm, Góp ý, Dark Mode, Nhạc nền)
│   │   ├── header/                        # Header tiêu đề nhà văn & Nút ủng hộ web
│   │   ├── modals/                        # Màn hình đọc thử 2 cột, Form Góp ý & Modal Ủng hộ
│   │   └── common/                        # Toast thông báo
│   ├── data/
│   │   ├── mockBooks.js                   # 15 cuốn sách với danh sách chương, số trang, trích đoạn
│   │   └── mockPlaylist.js                # 10 bản nhạc không lời acoustic/piano êm dịu
│   ├── hooks/
│   │   ├── useBookshelf.js                # Quản lý lọc danh mục, tìm kiếm và chọn sách
│   │   ├── useAudiobook.js                # Quản lý Audiobook Player: Tua 15s, Tốc độ, Sleep, Resume
│   │   └── useAmbientAudio.js             # Quản lý Nhạc nền Web Audio (Repeat/Shuffle/Tuần tự, Volume)
│   ├── App.jsx                            # Bố cục giao diện trang chủ
│   └── index.css                          # CSS hiệu ứng 3D gáy sách & xoay chữ dọc
└── package.json
```

---

## 📜 Giấy Phép & Tuyên Bố Miễn Trừ Trách Nhiệm
Trang web được xây dựng với mục đích minh họa giao diện nghệ thuật, phi lợi nhuận và tôn vinh văn hóa đọc sách văn học Việt Nam.
