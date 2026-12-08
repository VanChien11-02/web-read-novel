# Giao diện kệ sách bên cửa sổ

## Mục tiêu

Lấy bố cục sáng và tối của bản PDF làm hướng thiết kế cho trang chọn sách. Ở lần mở đầu tiên, bìa *Cho tôi xin một vé đi tuổi thơ* là điểm nhìn chính. Người đọc có thể nhận ra tựa sách và chọn ngay giữa đọc thử, nghe truyện hoặc khám phá các cuốn trên kệ.

## Hai hướng đã xem

| Mẫu | Đặc điểm | Đánh đổi |
| --- | --- | --- |
| A · Bìa giấy ngà | Tựa chữ thường có chân, điểm màu theo từng từ. Hình minh họa nhỏ, bìa gần chính diện, lộ mép giấy. | Dễ đọc tựa ngay khi vào trang và gần với ảnh người dùng gửi. Chiều sâu dựa vào gáy, mép giấy và bóng đổ. |
| B · Gáy vải xanh | Tựa lớn lệch trái, bìa nghiêng hơn, gáy bọc vải và cạnh giấy dày. | Thấy rõ khối sách hơn, góc nghiêng chiếm thêm không gian và làm mặt bìa hẹp đi. |

Người dùng chọn mẫu A. Đề xuất triển khai trên kệ React hiện tại và dùng hiệu ứng CSS để tạo độ dày, góc nghiêng nhẹ và bóng tiếp xúc với kệ.

## Bố cục và bìa sách

- **Máy tính.** Thanh đầu trang có tên trang, tìm kiếm, đổi giao diện, ủng hộ và tài khoản. Hàng danh mục nằm ngay bên dưới, có mục Sách của bạn. Kệ đặt bên trái trước một khung cửa sổ. Bên phải là thẻ chi tiết cuốn đang chọn, có mô tả ngắn, trình phát sách nói và nút đọc thử. Nhạc nền nằm ở dải điều khiển bên dưới.
- **Điện thoại.** Tìm kiếm và danh mục nằm trên kệ. Bìa đang chọn nằm giữa, với hai cuốn kế bên lộ một phần khi có chỗ. Vuốt hoặc dùng nút mũi tên để đổi sách. Tên, nút đọc thử và trình phát sách nói nằm ngay dưới kệ. Thẻ phát sách nói dùng khoảng cách nhỏ hơn. Thẻ nhạc nền đặt cụm nút phát và chỉnh âm lượng cùng một hàng. Các mục tài khoản, góp ý và ủng hộ có lối mở có nhãn rõ ràng.
- **Bìa và gáy.** Áp dụng cách xử lý mẫu A cho cuốn mở đầu. Các cuốn khác dùng cùng cấu trúc 3D và giữ màu, hình minh họa, dữ liệu bìa riêng. Hiển thị ảnh bìa nếu sách có sẵn ảnh. Bìa chữ cần có đủ dấu tiếng Việt, xuống dòng theo bề rộng và dễ đọc trên điện thoại. Gáy thể hiện tựa sách bằng chữ có tương phản đủ rõ.
- **Hai giao diện.** Bản sáng dùng nền kem và điểm nhấn đất nung. Bản tối dùng nền xanh đậm và điểm nhấn vàng chanh theo PDF. Khung cửa sổ và bóng kệ nằm sau sách. Màu chữ, nút và chỉ báo lấy nét cần đủ tương phản ở cả hai chế độ.

## Các luồng cần có chỗ trong thiết kế

| Luồng | Cách dùng |
| --- | --- |
| Khám phá | Tìm theo tên sách hoặc tác giả, lọc theo danh mục, chọn gáy sách, đổi cuốn bằng nút mũi tên, phím mũi tên hoặc vuốt. Khi tìm kiếm trống, hiển thị thông báo ngay trên kệ và không gắn chi tiết của cuốn trước vào kết quả. |
| Đọc thử | Mở từ bìa hoặc nút Đọc thử. Dùng cửa sổ chi tiết và trích đoạn hiện có. Giữ phím Enter để mở sách khi thao tác trên kệ. |
| Nghe truyện | Nút Nghe hoặc Nghe tiếp và trình nghe cùng điều khiển một trạng thái phát. Dùng chương và vị trí đã lưu của cuốn hiện tại. Giữ phát/tạm dừng, tua, chọn chương, âm lượng, tốc độ, hẹn giờ, tự chuyển chương và thanh nghe thu gọn. Trình nghe hiện mô phỏng tiến độ theo dữ liệu chương. Nhạc nền có âm thanh riêng. |
| Danh sách chương | Nút **Danh sách chương** mở menu có thể cuộn ngay phía trên nút ở cả hai bố cục. Menu đánh dấu chương hiện tại, hiển thị thời lượng và tự đóng sau khi chọn chương. |
| Nhạc nền | Bật và tắt riêng. Nút danh sách nhạc nền mở menu phía trên thẻ. Các nút chuyển bài, chỉnh âm lượng, lặp và phát ngẫu nhiên nằm ngay trong thẻ. |
| Tài khoản và hỗ trợ | Mở các cửa sổ đăng nhập, đăng ký, góp ý và ủng hộ từ trang chính. Giữ các luồng tài khoản mẫu hiện có. Sách của bạn tiếp tục hiển thị dữ liệu sách lưu trên thiết bị khi có. |

## Phạm vi triển khai

Tập trung vào giao diện và việc đặt lại các điểm truy cập tính năng. Tái sử dụng dữ liệu sách, các hook và cửa sổ hiện có. Tiến độ nghe, lựa chọn sáng tối và sách đã lưu tiếp tục dùng dữ liệu trên thiết bị. Tính năng thêm sách hiện có component và logic lưu nhưng chưa có nút mở trên trang, nên đây là một tính năng cần quyết định riêng nếu muốn đưa vào.

Chi tiết về font có chân, góc nghiêng, khoảng cách gáy và điểm chuyển bố cục sẽ được tinh chỉnh dựa trên độ dễ đọc của mẫu A. Chuyển động ngắn và tôn trọng tùy chọn giảm chuyển động của hệ điều hành.

## Kiểm tra khi triển khai

- Xem trang trên máy tính và điện thoại ở cả hai chế độ màu. Kiểm tra bìa đầu, tựa dài, góc nghiêng, gáy, vị trí lấy nét và vùng bấm.
- Kiểm tra chọn sách bằng gáy, nút, bàn phím và vuốt. Thử lọc, tìm kiếm trống, danh sách có một cuốn và sách có ảnh bìa.
- Mở đọc thử và kiểm tra luồng nghe, gồm lưu vị trí, chuyển chương, thu gọn, hẹn giờ và điều khiển nhạc nền độc lập. Mở các cửa sổ tài khoản, góp ý và ủng hộ từ cả hai bố cục.
- Kiểm tra menu chương ở bố cục điện thoại và máy tính. Thử chọn chương, bấm ra ngoài và nhấn `Escape` khi đang thao tác trong menu. Ở độ rộng 320 px và 390 px, kiểm tra các nút phát nhạc nền và âm lượng vừa trên một hàng.
