# Tinh chỉnh UX/UI Phòng Đọc: Chiều sâu thị giác, Bố cục & 4 Form dạng Side Sheet

## 1. Mục tiêu & Lý do
Nhánh `feat/ui-redesign-window-shelf` đã thiết lập tốt định hướng phòng đọc bên cửa sổ vòm và bìa giấy ngà (Mẫu A), nhưng giao diện thực tế vẫn còn hai điểm chưa đạt:
1. **Cảm giác "AI làm sẵn" ở toàn bộ các form/modal** (`AuthModal`, `FeedbackModal`, `RequestBookModal`, `DonationModal`): màu xanh dương / xanh lá / hồng lạc tông với bảng màu phòng đọc, icon trang trí thừa (`Sparkles`, trái tim `animate-pulse`), header modal xám lặp lại và thiếu phím `Esc` đồng nhất.
2. **Bố cục trang chính còn đơn giản và thiếu mạch rõ ràng**: trên máy tính, ô tìm kiếm, nút Góp ý và Đổi sáng/tối bị đẩy xuống đứng chung hàng với thanh nhạc nền dưới kệ sách khiến header trên bị trống còn dải dưới bị lẫn chức năng; chiều sâu kiến trúc giữa tường phòng, cửa sổ vòm, kệ gỗ và thẻ chi tiết chưa đủ rõ lớp vật liệu.

### Mục tiêu (Goals)
- Sắp lại bố cục trang chính theo **Hướng A (Phòng Đọc Bàn Gỗ & Sổ Biên Tập)** ở cả Desktop và Mobile, giữ trọn trải nghiệm 1 khung phòng đọc ấm áp, tinh gọn nhưng giàu chiều sâu.
- Đồng bộ 100% cả 4 form sang **Kiểu 2 (Side Sheet trượt cạnh phải trên desktop / Bottom Sheet trượt từ dưới lên trên mobile)** dùng chung một component khung chuẩn và chung bảng màu phòng đọc.
- Giữ nguyên toàn bộ luồng dữ liệu, hook (`useBookshelf`, `useAudiobook`, `useAmbientAudio`), phím tắt kệ sách (`ArrowLeft`, `ArrowRight`, `Enter`), đọc thử (`BookReaderModal`) và các ràng buộc responsive 320px/390px đã xác lập.

### Không nằm trong phạm vi (Non-goals)
- Không kết nối Backend API thực hay đổi cấu trúc dữ liệu `mockBooks.js` / `localStorage` keys (`retro_bookshelf_*`).
- Không thay đổi cấu trúc bìa 3D Mẫu A (`ActiveBookCover`, `BookCoverArt`, `BookSpine`) hay màn hình đọc toàn trang `BookReaderModal`.
- Không thêm thư viện UI ngoài mới (chỉ dùng React, Tailwind CSS, `lucide-react` sẵn có).

### Điều cần tránh (Anti-goals)
- Không dùng lại các màu Tailwind mặc định lệch tông (`blue-600`, `emerald-700`, `rose-100`) hay hiệu ứng nhấp nháy trang trí (`animate-pulse`, icon `Sparkles`) trong bất kỳ form nào.
- Không để thanh điều khiển nhạc nền bị tràn 2 hàng trên màn hình 320px–390px hoặc làm khuất nút mở Tài khoản / Góp ý / Ủng hộ trên điện thoại.
- Không để người dùng mở form mà phím tắt mũi tên / `Enter` của kệ sách vẫn chạy ngầm phía sau.

## 2. Ràng buộc kỹ thuật & môi trường
- **Nhánh đích:** `feat/ui-redesign-window-shelf` (lưu ý: cần giữ an toàn các thư mục untracked như `backend/`, `docs/HUONG_DI_VA_QUYET_DINH.md`, `graphify-out/`, `images/`, `.superpowers/` khi chuyển nhánh).
- **Hệ màu chuẩn:**
  - Bản Sáng: nền tường kem `#fcf1e0` → `#f5e8d1`, thẻ giấy `#faf6ee`, ô nhập liệu `#f3ecdf`, viền ấm `rgba(120, 92, 56, 0.2)`, nhấn đất nung `#b94a24` (hover `#a23e1c`).
  - Bản Tối: nền tường xanh đêm `#101a2c` → `#122135`, thẻ `#132034`, ô nhập liệu `#0e192b`, viền `rgba(255, 255, 255, 0.1)`, nhấn vàng chanh `#d9ef68` (chữ trên nút `#0b1526`).
- **Trợ năng & chuyển động:** Tôn trọng `prefers-reduced-motion: reduce`; mọi sheet có `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, đóng bằng `Esc` và click nền ngoài, khóa cuộn `document.body` khi mở.
- **Công cụ kiểm tra sẵn có:** `npm run lint` (`oxlint`), `npm run build` (`vite build`), và `node --test` cho helper thuần.

## 3. Các hướng đã cân nhắc & Quyết định của người dùng

### Bố cục & Chiều sâu thị giác
| Hướng | Đặc điểm | Đánh đổi | Trạng thái |
| --- | --- | --- | --- |
| **A · Phòng Đọc Bàn Gỗ & Sổ Biên Tập** | Đưa Tìm kiếm, Góp ý, Sáng/Tối về lại thanh đầu trang; tăng chiều sâu tường vân giấy, cửa sổ vòm thụt sâu, kệ gỗ dày có giá đỡ corbel + bóng đổ; thẻ sách bên phải kiểu sổ biên tập nhấn rõ nút `Đọc thử`; dưới kệ chỉ còn thanh nhạc nền. | Giữ nhịp 2 cột quen tay nhưng tinh tế, mạch lạc và có chiều sâu hơn hẳn. | **Đã chọn** |
| B · Cửa Sổ Toàn Cảnh & Dock Nổi | Kệ cửa sổ trải trọn ngang trung tâm; chi tiết sách + player thành dải 2 cột dưới kệ; dock tối màu nổi ở đáy. | Sân khấu rộng nhưng mắt phải di chuyển xuống dưới mỗi khi đổi sách. | Bỏ qua |
| C · Phân Tầng Vật Liệu | Giữ 2 cột, thêm dải trích dẫn dưới kệ, tách cột phải thành thẻ giấy trên + khối máy nghe tối màu dưới. | Giàu lớp vật liệu nhưng mật độ cao trên màn 13 inch. | Bỏ qua |

### Kiểu dáng 4 Form & Modal
| Kiểu | Đặc điểm | Đánh đổi | Trạng thái |
| --- | --- | --- | --- |
| Kiểu 1 · Thẻ Giấy Thư Viện (Dialog giữa) | Hộp thoại giữa màn hình cùng bảng màu phòng đọc. | Gọn nhưng vẫn giữ dạng popup giữa quen thuộc. | Bỏ qua |
| **Kiểu 2 · Tấm Sổ Trượt (Side Sheet / Bottom Sheet)** | Desktop trượt từ cạnh phải (`max-w-md`, cao toàn khung); Mobile trượt từ đáy lên có tay kéo (`rounded-t-2xl`), giữ ngữ cảnh kệ sách bên trái. | Thoát hẳn kiểu popup AI mặc định, nhiều chiều cao thoáng cho form Góp ý & Thêm sách. | **Đã chọn** |

## 4. Chi tiết thiết kế đã chốt

### 4.1. Chiều sâu thị giác phòng đọc
- **Tường phòng đọc (`index.css`, `AmbientAtmosphere.jsx`):** thêm lớp hạt giấy mịn siêu nhẹ (`radial-gradient` lặp nhẹ, không ảnh hưởng GPU) và ánh sáng ấm dịu quanh khung cửa sổ.
- **Cửa sổ vòm & Kệ gỗ (`ArchedWindowBackdrop.jsx`, `Bookshelf.jsx`):** tăng chiều sâu bóng hắt trong lòng khung cửa sổ, tia sáng dịu hơn; nâng cấp thanh kệ gỗ 3D với mép trên bắt sáng, hai giá đỡ (corbel) cân đối bên dưới và bóng tiếp xúc mềm dưới chân dãy sách.

### 4.2. Bố cục Desktop & Mobile (Hướng A)
- **Desktop (`>= lg`):**
  - `Header`: Trái là logo + `Nguyễn Nhật Ánh` / `MỘT GÓC NHỎ CHO NGƯỜI YÊU SÁCH`; giữa-phải là `BookSearch` + `FeedbackButton` + `DonateButton` + `ThemeToggle` + `AuthButtons` (tạo 1 trục tiện ích duy nhất, sạch sẽ).
  - `CategoryTabs`: Hiển thị số lượng sách theo từng danh mục cạnh tên tab (tính từ `allBooks` trong `useBookshelf`), tab active có đường nhấn mảnh hoặc pill đất nung/vàng chanh gọn; bên phải là `Sách của bạn` (+ nút `Thêm sách` khi đang ở tab này).
  - `MainWorkspace`: Lưới 12 cột (`Bookshelf` 7-8 cột trái + `BookDetailCard` 4-5 cột phải). Bên dưới bỏ `desktopControls`, chỉ giữ thanh `AmbientMusicControl` căn giữa gọn gàng ngay dưới bệ kệ.
- **Mobile (`< lg`):**
  - `Header`: Hàng đầu chỉ gồm thương hiệu bên trái, `ThemeToggle` và 1 nút `Tài khoản` gọn bên phải (bỏ hàng 4 nút bị wrap rối). Ngay dưới là `BookSearch`.
  - `CategoryTabs`: Hàng chọn danh mục dropdown bên trái; bên phải là cụm chip gọn `Sách của bạn` (+ nút `+` khi đang ở tab này) và `Góp ý`.
  - `BookDetailCard`: Đặt nút chính `Đọc thử & chi tiết sách` nổi bật (`#b94a24` / `#d9ef68`) phía trên hoặc tách rõ khỏi khối trình phát sách nói để phân cấp hành động rõ ràng.
  - `Footer`: Trên mobile bổ sung 2 nút/link rõ nhãn `Ủng hộ` và `Góp ý` cạnh dòng bản quyền minh họa để mọi lối mở luôn rõ ràng.

### 4.3. Thẻ chi tiết sách kiểu Sổ Biên Tập (`BookDetailCard.jsx`)
- Dùng `.surface-card` có thêm viền chỉ mảnh, highlight mép trên tạo cảm giác trang giấy/thẻ thư viện nổi rõ khỏi nền tường.
- Nhấn mạnh nút `Đọc thử & chi tiết sách` thành nút chính (primary: nền `#b94a24` chữ trắng ở Light, nền `#d9ef68` chữ `#0b1526` ở Dark, kèm mũi tên nhỏ), tách rạch ròi với khối `AudiobookPlayer` (đặt trong khay chìm nhẹ đồng tông).

### 4.4. Khung `SideSheet` dùng chung & 4 Form
- **Tạo mới `src/components/common/SideSheet.jsx`:**
  - Props: `isOpen`, `onClose`, `eyebrow`, `title`, `description?`, `footer?`, `children`.
  - Responsive: Mobile trượt từ đáy (`items-end`, `rounded-t-2xl`, `max-h-[90dvh]`, có tay kéo mảnh phía trên); Desktop (`md:`) trượt từ cạnh phải (`md:items-stretch md:justify-end`, `md:w-full md:max-w-[440px] md:h-full md:rounded-none md:border-l`).
  - Hành vi chuẩn: `Esc` đóng, click nền mờ đóng, khóa `document.body.style.overflow = 'hidden'` khi mở và khôi phục khi đóng, lưu/trả focus an toàn, tôn trọng `prefers-reduced-motion`.
- **Nâng cấp 4 form trên `SideSheet`:**
  1. `AuthModal.jsx`: Bỏ màu xanh dương `#1b3574`/`blue-*`, thay tab segmented cồng kềnh bằng tab gạch chân biên tập (`Đăng nhập` / `Đăng ký`), input nền `#f3ecdf`/`#0e192b` focus viền `#b94a24`/`#d9ef68`, giữ đủ 3 luồng Đăng nhập, Đăng ký, Quên mật khẩu (2 bước OTP) và ghi chú Guest-First gọn tinh tế.
  2. `FeedbackModal.jsx`: Bỏ màu `emerald-*`, dùng chip chọn chủ đề kiểu pill phòng đọc, tách input tên và tiêu đề hợp lý trên mobile (1 cột dưới `sm:`, 2 cột từ `sm:` trở lên), thêm bộ đếm ký tự nhẹ cho ô nội dung, giữ nguyên payload gửi về `onSubmitFeedback`.
  3. `RequestBookModal.jsx`: Bỏ màu `emerald-*` và icon `Sparkles`, thêm **khung xem trước gáy sách mini live** (cập nhật tức thì theo tên sách, tác giả và màu gáy đang chọn), giữ nguyên cấu trúc object `newBook` gửi về `onSubmitBook`.
  4. `DonationModal.jsx`: Bỏ trái tim `animate-pulse` hồng và khung `border-dashed` thô; thay bằng thẻ mời tách trà thanh lịch (khung QR viền mảnh kiểu biên tập, khối số tài khoản MB Bank + nút sao chép đổi trạng thái `Đã chép` rõ ràng).

## 5. Phần để ngỏ cho bước triển khai
- Chi tiết thông số animation trượt (`transform` + `opacity`, 220–260ms `ease-out`) và kích thước chi tiết của corbel/bóng đổ sẽ được tinh chỉnh trực tiếp khi kiểm tra trên trình duyệt ở 320px, 390px và 1440px (Light & Dark).
