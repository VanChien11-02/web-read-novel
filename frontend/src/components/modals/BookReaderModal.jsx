import React, { useState, useEffect } from 'react';
import BookCoverArt from '../bookshelf/BookCoverArt';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

/**
 * Màn hình chi tiết sách khi bấm vào cuốn sách trên kệ
 * Được tái hiện chính xác 100% theo bố cục 2 cột trong ảnh mới:
 * - Header: Nút "ĐÓNG" viền khung góc trái, tiêu đề "Nguyễn Nhật Ánh / NHÀ VĂN" ở giữa.
 * - Cột Trái:
 *    + Dòng xanh: "NGUYỄN NHẬT ÁNH / TUỔI THƠ"
 *    + Tiêu đề font Serif cực lớn: "Cho tôi xin một \n vé đi tuổi thơ"
 *    + "2008 / TRUYỆN DÀI"
 *    + Tóm tắt cốt truyện
 *    + "Tác giả: Nguyễn Nhật Ánh." in nghiêng
 *    + Nút viền khung: "ĐỌC NGAY"
 * - Cột Phải:
 *    + Bìa sách đứng thẳng khổ lớn, bóng đổ 3D mềm mại
 */
export default function BookReaderModal({ book, isOpen, onClose }) {
  const [showExcerpt, setShowExcerpt] = useState(false);

  // Reset trạng thái đọc khi đổi sách hoặc mở lại
  useEffect(() => {
    if (isOpen) {
      setShowExcerpt(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen, book?.id]);

  // Lắng nghe phím ESC để đóng
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !book) return null;

  // Breadcrumb: TÁC GIẢ / THỂ LOẠI
  const authorUpper = book.author.toUpperCase();
  const genreUpper = book.genre || 'TUỔI THƠ';
  const breadcrumb = `${authorUpper} / ${genreUpper}`;

  // Sub-meta: NĂM / LOẠI TÁC PHẨM
  const typeUpper = book.bookType || 'TRUYỆN DÀI';
  const subMeta = `${book.year} / ${typeUpper}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#f4ede1] dark:bg-[#0b1526] text-[#231b15] dark:text-[#f1f5f9] transition-colors duration-300">
      {/* ================= HEADER TRÊN CÙNG ================= */}
      <header className="sticky top-0 z-20 w-full max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between bg-[#f4ede1]/90 dark:bg-[#0b1526]/90 backdrop-blur-sm">
        {/* Nút ĐÓNG đóng khung viền mảnh góc trái */}
        <button
          onClick={onClose}
          className="px-3.5 py-1 border border-[#231b15]/70 dark:border-white/40 text-[11px] md:text-xs font-sans font-bold tracking-widest uppercase hover:bg-[#231b15] hover:text-white dark:hover:bg-[#d9ef68] dark:hover:text-[#0b1526] dark:hover:border-transparent transition-all duration-200 rounded-md"
        >
          ĐÓNG
        </button>

        {/* Tiêu đề nhà văn chính giữa */}
        <div className="text-center absolute left-1/2 -translate-x-1/2">
          <h2 className="font-serif text-xl md:text-2xl font-normal tracking-wide text-[#231b15] dark:text-[#f1f5f9]">
            {book.author}
          </h2>
          <p className="font-sans text-[9px] md:text-[10px] font-bold uppercase tracking-[0.25em] text-[#b94a24] dark:text-[#d9ef68] mt-0.5">
            NHÀ VĂN
          </p>
        </div>

        {/* Khoảng trống cân bằng bên phải */}
        <div className="w-16" />
      </header>

      {/* ================= BỐ CỤC 2 CỘT CHÍNH ================= */}
      <main className="w-full max-w-6xl mx-auto px-6 md:px-12 pt-4 md:pt-10 pb-20">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start justify-between gap-10 lg:gap-16">
          {/* CỘT TRÁI: THÔNG TIN TÁC PHẨM & NÚT ĐỌC NGAY */}
          <div className="flex-1 max-w-xl text-left flex flex-col justify-center">
            {/* 1. Dòng breadcrumb */}
            <div className="text-xs font-sans font-bold tracking-wider text-[#b94a24] dark:text-[#d9ef68] uppercase mb-3">
              {breadcrumb}
            </div>

            {/* 2. Tiêu đề sách font Serif cực lớn */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#231b15] dark:text-[#f1f5f9] leading-[1.15] tracking-tight mb-4 whitespace-pre-line">
              {book.id === 'cho-toi-xin-mot-ve-di-tuoi-tho'
                ? 'Cho tôi xin một\nvé đi tuổi thơ'
                : book.title}
            </h1>

            {/* 3. Dòng thông số phụ: NĂM / LOẠI TÁC PHẨM */}
            <div className="text-xs font-sans font-medium tracking-widest text-[#736557] dark:text-[#8fa3bf] uppercase mb-5">
              {subMeta}
            </div>

            {/* 4. Đoạn tóm tắt cốt truyện */}
            <p className="font-sans text-sm md:text-base leading-relaxed text-[#5e5043] dark:text-[#cbd5e1] mb-4">
              {book.synopsis}
            </p>

            {/* 5. Dòng tên tác giả in nghiêng */}
            <p className="font-serif italic text-sm text-[#736557] dark:text-[#8fa3bf] mb-8">
              Tác giả: {book.author}.
            </p>

            {/* 6. Nút ĐỌC NGAY */}
            <div>
              <button
                onClick={() => setShowExcerpt((prev) => !prev)}
                className="px-6 py-2.5 rounded-xl bg-[#b94a24] hover:bg-[#a23e1c] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] text-white dark:text-[#0b1526] text-xs font-bold font-sans tracking-widest uppercase transition-all duration-200 inline-flex items-center gap-2 active:scale-95 shadow-sm"
              >
                <span>ĐỌC NGAY</span>
                {showExcerpt ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* CỘT PHẢI: BÌA SÁCH KHỔ LỚN ĐỨNG THẲNG */}
          <div className="w-full sm:w-[320px] md:w-[340px] lg:w-[360px] flex-shrink-0 flex justify-center">
            <div className="w-[260px] sm:w-[300px] lg:w-[340px] h-[390px] sm:h-[450px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl border border-black/10 dark:border-white/10 transform hover:scale-[1.01] transition-transform duration-300">
              <BookCoverArt book={book} />
            </div>
          </div>
        </div>

        {/* ================= KHỐI ĐỌC THỬ TRÍCH ĐOẠN (Mở khi bấm ĐỌC NGAY) ================= */}
        {showExcerpt && (
          <div className="mt-14 pt-8 border-t border-[#dfd3be] dark:border-white/10 animate-fade-in max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-4 text-[#231b15] dark:text-[#f1f5f9]">
              <BookOpen className="w-5 h-5 text-[#b94a24] dark:text-[#d9ef68]" />
              <h3 className="font-serif text-xl font-bold">
                Trích đoạn tác phẩm — {book.title}
              </h3>
            </div>

            <div className="p-6 md:p-8 rounded-2xl surface-card border-l-4 border-l-[#b94a24] dark:border-l-[#d9ef68] font-serif text-base md:text-lg leading-relaxed text-[#231b15] dark:text-[#e2e8f0] whitespace-pre-line">
              {book.excerpt}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#736557] dark:text-[#8fa3bf] font-sans border-t border-[#dfd3be]/80 dark:border-white/10 pt-4">
              <div>
                <span className="font-semibold text-[#231b15] dark:text-[#f1f5f9]">Nhà xuất bản:</span> {book.publisher || 'NXB Trẻ'}
              </div>
              <div>
                <span className="font-semibold text-[#231b15] dark:text-[#f1f5f9]">Số trang:</span> {book.pages || 200} trang
              </div>
              <div>
                <span className="font-semibold text-[#231b15] dark:text-[#f1f5f9]">Số chương:</span> {book.chaptersCount || 12} chương
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
