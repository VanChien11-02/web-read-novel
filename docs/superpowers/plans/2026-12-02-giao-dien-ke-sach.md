# Kế hoạch triển khai giao diện kệ sách bên cửa sổ

> Khi triển khai, dùng superpowers:subagent-driven-development hoặc superpowers:executing-plans để thực hiện và kiểm tra từng việc.

**Mục tiêu** — Áp dụng mẫu A và bố cục sáng/tối theo PDF, giữ các luồng khám phá, đọc thử và nghe ở vị trí dễ tìm trên máy tính và điện thoại.

**Kiến trúc** — `App` điều phối lọc sách, bố cục và cửa sổ. `Bookshelf` và các component bìa tiếp tục vẽ kệ. `MainWorkspace` quản lý phiên nghe của sách đang chọn qua `useAudiobook`. Trình phát, danh sách chương và thanh thu gọn dùng chung phiên này.

**Công nghệ** — React, Vite, Tailwind CSS và CSS của dự án.

**Thiết kế** — [Giao diện kệ sách bên cửa sổ](../specs/2026-12-02-giao-dien-ke-sach-design.md)

## Ràng buộc chung

- “Bản sáng dùng nền kem và điểm nhấn đất nung. Bản tối dùng nền xanh đậm và điểm nhấn vàng chanh theo PDF.”
- “Các cuốn khác dùng cùng cấu trúc 3D và giữ màu, hình minh họa, dữ liệu bìa riêng. Hiển thị ảnh bìa nếu sách có sẵn ảnh.”
- “Tiến độ nghe, lựa chọn sáng tối và sách đã lưu tiếp tục dùng dữ liệu trên thiết bị.”
- “Chuyển động ngắn và tôn trọng tùy chọn giảm chuyển động của hệ điều hành.”
- Dùng các lệnh của dự án. Chạy `npm run dev` để kiểm tra trong trình duyệt và `npm run lint` sau mỗi phần. Trên PowerShell có thể gọi `npm.cmd`.

## Trường hợp cần kiểm tra

1. Lọc về 0 kết quả khi đang nghe, rồi xóa từ khóa. Không thấy chi tiết cuốn cũ trong trạng thái trống. Khi quay lại, cuốn sách giữ tiến độ đã lưu và ở trạng thái tạm dừng.
2. Mở ở 360 px với tựa dài hoặc ảnh bìa có sẵn. Tựa dễ đọc, kệ không tràn ngang trang, ảnh vẫn đi cùng gáy và cạnh giấy.
3. Chọn sách và thao tác bằng phím Enter hoặc mũi tên khi đang đặt tiêu điểm ở các nút, ô tìm kiếm và thanh tua. Mỗi lần bấm chỉ kích hoạt điều khiển tương ứng.
4. Nghe tiếp sau khi tải lại, sau đó đổi cuốn và quay lại. Mỗi cuốn đọc đúng chương và thời điểm đã lưu, kể cả khi thu gọn trình nghe.
5. Bật giảm chuyển động và đổi sáng/tối khi dùng thanh nghe thu gọn. Không có hiệu ứng nghiêng hoặc cuộn mượt, cài đặt màu được nhớ và thanh nghe không che các mục cuối trang.

## 1. Dựng bố cục, điều hướng và trạng thái trống

**Tệp** — `src/App.jsx`, `src/index.css`, `src/components/background/AmbientAtmosphere.jsx`, `src/components/header/{Header,CategoryTabs,AuthButtons,DonateButton}.jsx`, `src/components/controls/GlassControls.jsx`, `src/components/footer/Footer.jsx`.

**Giao diện** — `Header` nhận thêm `searchQuery`, `onSearchChange` và `onToggleDarkMode` từ `App`. Trong `App`, dùng sách được chọn nếu có trong `filteredBooks`, nếu không dùng kết quả đầu hoặc `null`. Bố cục có các vùng CSS `shelf`, `details`, `player`, `chapters` và `ambient`. Các vùng chưa có nội dung được bổ sung ở việc 3 và 4.

- [ ] Ghi nhận trước thay đổi ở 1440 px và 360 px. Tìm một từ khóa không có kết quả, kiểm tra xem tên sách và trình nghe cũ còn xuất hiện không.
- [ ] Dựng lưới hai cột từ 1024 px và xếp dọc dưới kích thước này. Dùng nền cửa sổ phía sau vùng kệ, biến màu sáng/tối và kiểu lấy nét rõ.
- [ ] Đưa tìm kiếm và đổi màu lên đầu trang, bố trí danh mục và Sách của bạn ngay dưới. Đặt các nút tài khoản, ủng hộ và góp ý tại vị trí có nhãn ở cả hai kích thước. Giữ các callback mở cửa sổ trong `App`.
- [ ] Dùng cuốn hợp lệ từ kết quả lọc cho chi tiết, cửa sổ đọc và phiên nghe. Với 0 kết quả, kệ hiển thị thông báo và vùng điều khiển theo sách được ẩn. Giới hạn xử lý phím của kệ để ô tìm kiếm, nút và thanh trượt giữ hành vi bàn phím của chúng.
- [ ] Kiểm tra các danh mục, lọc theo tựa và tác giả, kết quả trống, tài khoản, góp ý, ủng hộ và việc lưu cài đặt màu. Lặp lại thao tác lọc sau khi việc 3 hoàn thành để kiểm tra tiến độ nghe.
- [ ] Chạy lint. Ghi nhận kết quả và commit riêng phần bố cục nếu đang thực hiện theo từng commit.

## 2. Hoàn thiện kệ và bìa mẫu A

**Tệp** — `src/index.css`, `src/components/bookshelf/{Bookshelf,ActiveBookCover,BookCoverArt,BookSpine}.jsx`.

**Giao diện** — Giữ `Bookshelf({ books, selectedBook, onSelectBook, onOpenReader, onPrev, onNext })` và `BookCoverArt({ book, isSpine = false })`. `onOpenReader(book)` được gọi khi kích hoạt bìa bằng chuột hoặc bàn phím.

- [ ] Ghi nhận trước thay đổi trên điện thoại với tựa dài và danh sách có một cuốn. Dùng một sách có `coverUrl` trong dữ liệu lưu cục bộ dành cho phiên kiểm thử.
- [ ] Áp dụng bìa giấy ngà, tựa chữ có chân điểm màu và hình minh họa nhỏ cho ID `cho-toi-xin-mot-ve-di-tuoi-tho`. Giữ màu và hình minh họa của những cuốn còn lại trong cùng cấu trúc 3D.
- [ ] Dùng cấu trúc gáy, mặt bìa, cạnh giấy, bóng tiếp xúc và góc nghiêng nhẹ của `ActiveBookCover`. Bìa là nút đọc thử có tên truy cập rõ ràng. Đặt nút trước/sau ở kệ và chỉ bật điều hướng khi có hơn một kết quả. Giữ cơ chế căn sách đang chọn vào khung nhìn khi vuốt hoặc đổi kích thước.
- [ ] Kiểm tra 360 px và 1440 px ở cả hai chế độ màu, thử tựa dài, ảnh bìa, một kết quả, chọn gáy, nút trước/sau, bàn phím và vuốt. Bật giảm chuyển động để kiểm tra hiệu ứng nghiêng và cuộn.
- [ ] Chạy lint. Ghi nhận kết quả và commit riêng phần kệ nếu đang thực hiện theo từng commit.

## 3. Nối chi tiết sách, đọc thử và trình nghe

**Tệp** — `src/App.jsx`, `src/index.css`, `src/components/MainWorkspace.jsx`, `src/components/book-details/BookDetailCard.jsx`, `src/components/audiobook/{AudiobookPlayer,MiniAudioBar,ChapterList}.jsx`.

**Giao diện** — `MainWorkspace` gọi `useAudiobook(selectedBook)` và truyền trạng thái cho `BookDetailCard` và `MiniAudioBar`. `AudiobookPlayer` dùng `ChapterList({ chapters, currentChapterIndex, selectChapter })` và giữ nút **Tự chuyển** trong thẻ phát.

- [ ] Chuẩn bị bản ghi `{ chapterIndex: 9, time: 45 }` cho cuốn mở đầu trong hồ sơ trình duyệt dành cho kiểm thử. Tải lại và ghi nhận chương 10, thời điểm 00:45 ở trình nghe cũ làm mốc.
- [ ] Dùng một `togglePlay` cho nút tại thẻ sách và trình nghe. Nút hiển thị **Nghe** ở đầu cuốn, **Nghe tiếp** khi có vị trí đã lưu và **Tạm dừng** khi đang phát. Đọc thử dùng cùng cửa sổ với thao tác bấm bìa.
- [x] Đặt `ChapterList` trong trình phát. Nút **Danh sách chương** mở menu cuộn ở cả hai bố cục. Đánh dấu chương hiện tại, giữ cách chọn chương và giữ nút **Tự chuyển** trong thẻ.
- [ ] Chừa chỗ dưới trang khi thanh thu gọn đang hiện.
- [ ] Khi kết quả lọc trống, dừng phiên điều khiển của cuốn cũ và giữ vị trí đã lưu. Khi có kết quả trở lại, khôi phục chương và thời gian theo ID sách. Dùng khóa lưu trữ hiện tại.
- [ ] Với bản ghi thử, kiểm tra nút Nghe tiếp bắt đầu ở chương 10 và 00:45, đồng bộ với trình nghe và thanh thu gọn. Kiểm tra đổi chương, tua ±15 giây, hẹn giờ, tốc độ, âm lượng, tự chuyển chương, lọc trống rồi quay lại và tải lại trang. Mở đọc thử từ bìa và nút ở cả hai kích thước.
- [ ] Chạy lint. Ghi nhận kết quả và commit riêng phần trình nghe nếu đang thực hiện theo từng commit.

## 4. Bố trí nhạc nền và kiểm tra toàn trang

**Tệp** — `src/App.jsx`, `src/index.css`, `src/components/controls/AmbientMusicControl.jsx`.

**Giao diện** — Đặt một `AmbientMusicControl` ở vùng `ambient`, tiếp tục dùng `useAmbientAudio` của component.

- [ ] Bật nhạc nền trên trang hiện tại và ghi nhận cách mở danh sách bài, đổi bài, chỉnh âm lượng, lặp và ngẫu nhiên.
- [x] Đặt nút phát, chuyển bài, chế độ phát và âm lượng ngay trong thẻ nhạc nền. Xếp chúng cùng hàng ở bố cục điện thoại và mở danh sách nhạc từ nút riêng.
- [ ] Xác nhận phiên nhạc nền tiếp tục khi đổi sách hoặc thu gọn trình nghe.
- [ ] Lặp lại các thao tác đã ghi nhận. Trong lúc bật nhạc nền, thử phát/tạm dừng trình nghe, đổi cuốn, lọc trống và đổi giao diện. Xác nhận hai bộ điều khiển hoạt động độc lập.
- [ ] Kiểm tra lại danh sách ở mục “Trường hợp cần kiểm tra” và mở các cửa sổ trên cả hai kích thước. Chạy `npm run lint` và `npm run build`. Kết quả cần thoát mã 0 và lint không sinh thêm cảnh báo so với mốc trước khi làm.
- [ ] Ghi nhận các kiểm tra đã chạy và commit riêng phần nhạc nền nếu đang thực hiện theo từng commit.

### Kiểm tra danh sách chương và thẻ phát ngày 2/12/2026

- Edge ở 320, 390 và 1280 px mở menu chương tại chỗ, đánh dấu chương hiện tại và cập nhật thẻ phát khi chọn chương. `Escape` đóng menu và trả tiêu điểm về nút mở. Bấm ra ngoài cũng đóng menu.
- Ở 320 và 390 px, các nút của thẻ sách nói nằm trong khung và các nút phát nhạc nền cùng thanh âm lượng vừa trên một hàng.
- `npm run build` thành công. `npm run lint` không có lỗi và giữ nguyên các cảnh báo đã có. Kiểm tra bố cục bằng giả lập kích thước trên Edge.
