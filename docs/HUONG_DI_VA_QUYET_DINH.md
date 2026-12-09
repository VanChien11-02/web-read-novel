# HƯỚNG ĐI, QUYẾT ĐỊNH & LỘ TRÌNH (BACKEND + DB)

Tài liệu này tổng hợp các điều đã chốt khi chuyển dự án từ frontend mock (`localStorage`) sang hệ thống thật. Tài liệu thay thế các phần backend/DB trong `API_AND_DATA_MODELS.md`, `ARCHITECTURE_AND_FLOW.md` và `AUTH_SESSION_AND_SYNC.md` ở những chỗ có mâu thuẫn.

---

## 1. Mục tiêu

Web đọc và nghe truyện cho **nhiều người dùng**:

- Đưa lên các tiểu thuyết **tự dịch** (English → Vietnamese) của chủ dự án, có đọc chữ và nghe audio.
- Người dùng đăng nhập có thể **upload truyện của riêng họ** (txt, pdf), được admin duyệt trước khi hiển thị công khai.
- Frontend hiện tại (15 cuốn mock) chỉ là ví dụ giao diện.

---

## 2. Các quyết định đã chốt

| Hạng mục | Quyết định |
| :--- | :--- |
| Backend | **Spring Boot** |
| Database | **PostgreSQL** |
| Đối tượng dùng | Nhiều người dùng (không chỉ cá nhân) |
| Nguồn nội dung | Truyện tự dịch của chủ dự án, cộng truyện do người dùng upload |
| Định dạng upload văn bản | **txt, pdf** |
| Điều kiện upload | Phải **đăng nhập**; truyện cần **admin duyệt** mới hiển thị công khai |
| Audio của chủ dự án | Tạo bằng **model TTS**, đưa lên web |
| Audio của người dùng | Người dùng **tự lấy bên ngoài** và **upload file** gắn vào truyện của mình (không dán link ngoài) |
| Định dạng upload audio | **mp3, wav** |
| Chế độ dùng không đăng nhập | Guest vẫn đọc/nghe được, tiến trình lưu `localStorage` |

---

## 3. Kiến trúc

```
React ──► Spring Boot (modular monolith) ──► PostgreSQL
               │   │
               │   └─► Object storage (R2/S3/MinIO): file gốc upload + audio
               │
               └─► Bảng jobs ──► Worker (ffmpeg / TTS Python) ──► storage
```

- Một ứng dụng Spring Boot, chia package: `auth`, `catalog`, `ingest`, `audio`, `progress`, `feedback`, `admin`.
- Tác vụ nặng (đọc PDF, transcode audio, TTS) chạy **nền** qua bảng `jobs` (`SELECT ... FOR UPDATE SKIP LOCKED`), chưa cần RabbitMQ/Kafka.
- TTS worker viết bằng Python (hệ sinh thái model TTS); Spring tạo job và nhận kết quả.
- Audio **không đi qua Spring**: storage/CDN phát trực tiếp, hỗ trợ Range request để tua; dùng signed URL nếu cần hạn chế.
- Thư viện gợi ý: Spring Security, Spring Data JPA, Flyway, Apache PDFBox, AWS SDK v2 (tương thích S3/R2), Testcontainers.

---

## 4. Mô hình dữ liệu (rút gọn)

```
users(id, name, email, password_hash, role)                 -- USER | ADMIN
novels(id, owner_id, slug, title, author, translator, year,
       synopsis, cover_url, status, reject_reason,
       reviewed_by, reviewed_at)
chapters(id, novel_id, number, title, content TEXT,
         word_count, source_import_id)                      -- UNIQUE(novel_id, number)
chapter_audios(id, chapter_id, source, voice_label, status,
               audio_key, size_bytes, duration_seconds,
               original_name, uploaded_by, created_at)      -- source: TTS | UPLOAD
imports(id, owner_id, novel_id, file_key, file_type,
        status, report_json)
jobs(id, type, payload_json, status, attempts, error, locked_at)
reading_progress(user_id, novel_id, chapter_number,
                 position_seconds, updated_at)              -- UNIQUE(user_id, novel_id)
feedbacks(...)                                              -- giữ như docs cũ
```

Khác với docs cũ:

- Văn bản chương lưu trong Postgres (`chapters.content`); chỉ file gốc upload và audio nằm ngoài DB.
- Bỏ `chapters_count`, `duration` dạng chuỗi (tính từ dữ liệu), bỏ bảng `playlists` (nhạc nền Web Audio để trong frontend).
- Đổi `current_time` thành `position_seconds` (`CURRENT_TIME` là từ khóa SQL).
- Gộp hai định nghĩa `user_playback_progress` làm một; thống nhất chỉ số chương (không để chỗ bắt đầu từ 0, chỗ từ 1).
- Tìm kiếm tiếng Việt: `unaccent` + `pg_trgm` hoặc full-text search.

---

## 5. Vòng đời truyện (duyệt bởi admin)

```
DRAFT ──(user gửi duyệt)──► PENDING ──► APPROVED  (hiển thị công khai)
  ▲                            │
  └────── REJECTED ◄───────────┘  (kèm lý do, user sửa rồi gửi lại)
```

- Chỉ `APPROVED` xuất hiện trên kệ chung; các trạng thái còn lại chỉ chủ sở hữu và admin thấy.
- Sửa nội dung truyện đã `APPROVED` → tự chuyển về `PENDING` (đơn giản). Cơ chế giữ bản đã duyệt + bản nháp để sau.
- Admin có trang duyệt: danh sách `PENDING`, xem trước chương, Duyệt / Từ chối + lý do.
- Quyền: `ROLE_USER`, `ROLE_ADMIN` (Spring Security); quyền sở hữu kiểm tra ở tầng service bằng `owner_id`.
- Truyện của chủ dự án do admin đăng, không cần qua duyệt.

---

## 6. Luồng upload văn bản (txt / pdf)

Nguyên tắc: **luôn có bước xem trước trước khi lưu**.

1. Upload file, lưu vào storage, tạo bản ghi `imports`.
2. Trích văn bản:
   - **txt**: ép UTF-8, chuẩn hóa Unicode NFC.
   - **pdf**: PDFBox; xóa header/footer/số trang lặp, nối dòng bị ngắt giữa câu. PDF scan (ảnh) cần OCR → **chưa hỗ trợ**, báo lỗi rõ ràng.
3. Tách chương bằng regex cấu hình được (`^Chương\s+\d+`, `Chapter \d+`...). Cùng bộ tách này dùng để nhập file TXT chứa nhiều chương đã dịch.
4. Báo cáo xem trước: số chương, chương quá ngắn/quá dài, số bị lệch; người dùng sửa rồi mới xác nhận.
5. Xác nhận → ghi vào `chapters` (có thể ghi đè theo `number` khi nhập lại bản đã sửa).

Bảo vệ: giới hạn kích thước/số chương/tần suất upload; xử lý PDF có giới hạn thời gian và bộ nhớ; không dùng `dangerouslySetInnerHTML` để hiển thị nội dung chương.

---

## 7. Audio

### 7.1. Hai nguồn

| `source` | Ai tạo | Cách đưa vào |
| :--- | :--- | :--- |
| `TTS` | Chủ dự án (admin) | Sinh bằng TTS, upload qua endpoint admin |
| `UPLOAD` | Người dùng | Upload file mp3/wav cho chương của truyện mình |

### 7.2. Xử lý file upload

```
POST /api/v1/chapters/{id}/audio (multipart)
  1. Kiểm tra quyền: đã đăng nhập, là chủ truyện
  2. Kiểm tra kích thước ngay khi nhận
  3. Ghi file tạm, ffprobe: xác nhận thật sự mp3/wav, lấy duration
  4. Job nền: transcode về MỘT định dạng chuẩn (MP3 ~64–96 kbps mono)
  5. Upload bản chuẩn lên storage, xóa file tạm và WAV gốc
  6. Ghi chapter_audios (READY); truyện đã APPROVED thì quay về PENDING
```

- WAV rất nặng (~10 MB/phút), nên **không lưu/phát WAV nguyên bản**.
- Trạng thái `PROCESSING → READY / FAILED` để frontend hiển thị tiến độ.
- Không tin đuôi file hay `Content-Type` client gửi; chỉ chấp nhận codec/container hợp lệ theo ffprobe.
- Giới hạn: dung lượng mỗi file, thời lượng tối đa, tổng dung lượng theo tài khoản; tên file lưu là ID ngẫu nhiên.
- Khi phát: `Content-Type: audio/mpeg`, Range request, `X-Content-Type-Options: nosniff`.
- Audio do người dùng gắn đi cùng trạng thái duyệt của truyện, admin có thể gỡ.
- Rate limit endpoint upload.

### 7.3. TTS của chủ dự án

- Chạy **theo lô nền**, không tạo theo yêu cầu khi người nghe bấm phát.
- Quy trình: chuẩn hóa văn bản (số, viết tắt, `* * *`, ngoặc thoại) → tách đoạn vừa giới hạn model → sinh → ghép bằng ffmpeg → mã hóa → upload → ghi `duration_seconds`.
- Giai đoạn đầu có thể chạy bằng script ở máy cá nhân rồi upload qua endpoint admin; tích hợp worker vào hệ thống sau.

---

## 8. Xác thực & đồng bộ tiến trình

- Giữ nguyên tắc **Guest-first**: không đăng nhập vẫn dùng đủ tính năng đọc/nghe; tiến trình lưu `localStorage`.
- Đăng nhập chỉ cần cho: **upload truyện**, đồng bộ tiến trình nhiều thiết bị.
- Session phía server + `HttpOnly` cookie (`Secure`, `SameSite=Lax`), CORS có `Allow-Credentials`; chi tiết cookie, OTP quên mật khẩu, merge `POST /playback/sync` xem `AUTH_SESSION_AND_SYNC.md`.
- Lưu ý khi triển khai: Last-Write-Wins theo `clientUpdatedAt` phụ thuộc đồng hồ máy khách; nên để server gắn mốc thời gian hoặc chấp nhận sai số.

---

## 9. Thay đổi cần làm ở frontend

- Thay dữ liệu mock bằng API `novels` / `chapters`.
- `BookReaderModal` thêm chế độ **đọc toàn bộ chương** (hiện chỉ có trích đoạn).
- `ChapterList` cần phân trang hoặc cuộn ảo vì có thể hàng trăm chương.
- Player: thay giả lập theo `durationSeconds` bằng thẻ `<audio>` thật với `audio_url`; chương chưa có audio thì vô hiệu hóa nút phát và đánh dấu trong danh sách.
- Giao diện upload truyện (xem trước tách chương) và upload audio (chọn nhiều file, tự ghép theo số chương từ tên file, bảng xem trước để sửa).
- Trang quản trị duyệt truyện cho admin; nút báo cáo vi phạm.

---

## 10. Lộ trình theo giai đoạn

| Giai đoạn | Nội dung | Kết quả |
| :--- | :--- | :--- |
| **1** | Postgres + Flyway; API `novels`/`chapters`; import txt cho admin (có xem trước); frontend đọc dữ liệu thật + chế độ đọc cả chương | Đọc được truyện của chủ dự án |
| **2** | Auth, role USER/ADMIN; `reading_progress` + sync | Nhiều người dùng, nhớ vị trí |
| **3** | User upload txt/pdf có xem trước; trạng thái `DRAFT→PENDING→APPROVED`; trang duyệt của admin; hạn mức dung lượng | Mở cho người dùng upload |
| **4** | Audio: admin gắn audio TTS; user upload mp3/wav (ffprobe + transcode); player dùng `audio_url` thật | Nghe được truyện |
| **5** | Tìm kiếm, báo vi phạm, hoàn thiện, tối ưu | Sẵn sàng vận hành |

Thứ tự này đưa **truyện của chủ dự án lên trước** (giai đoạn 1–2, chưa cần cơ chế duyệt), rồi mới mở cho người khác.

Việc đầu tiên: viết **migration Flyway V1** (`users`, `novels`, `chapters`, `reading_progress`, `feedbacks`) và **đặc tả API v1** cập nhật thay cho `API_AND_DATA_MODELS.md`.

---

## 11. Rủi ro & việc còn mở

**Bản quyền (cần quyết định sớm)**
- Truyện dịch từ tác phẩm có bản quyền của tác giả gốc: công khai cho nhiều người cần sự đồng ý của tác giả, kể cả khi bản dịch là của mình.
- Khi người khác upload, rủi ro chuyển sang nền tảng: cần điều khoản xác nhận quyền đăng và chức năng báo cáo/gỡ nội dung nhanh (thêm loại "Báo vi phạm" vào `feedbacks`).
- Truyện của chủ dự án nên để `PENDING`/riêng tư cho đến khi rõ vấn đề này.

**Chưa chốt**
- Chọn model/giọng TTS cụ thể (nên nghe thử cùng một đoạn có thoại và cảm xúc) và tính chi phí cho khối lượng lớn (~500 chương, mỗi chương hàng chục phút).
- Nhà cung cấp storage/CDN (R2, S3, MinIO tự host).
- Mỗi chương một audio hay nhiều giọng (quyết định giữ hay bỏ `voice_label` và `UNIQUE(chapter_id, voice_label)`).
- Cách xử lý sửa truyện đã duyệt: tự quay về `PENDING` hay giữ bản đã duyệt + bản nháp.
- Hạn mức dung lượng/số truyện mặc định theo người dùng.
- Hỗ trợ PDF scan bằng OCR (hiện loại khỏi phạm vi).
