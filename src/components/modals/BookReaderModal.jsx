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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#faf8f5] dark:bg-[#111827] text-stone-900 dark:text-stone-100 transition-colors duration-300">
      {/* ================= HEADER TRÊN CÙNG ================= */}
      <header className="sticky top-0 z-20 w-full max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between bg-[#faf8f5]/90 dark:bg-[#111827]/90 backdrop-blur-sm">
        {/* Nút ĐÓNG đóng khung viền mảnh góc trái chuẩn theo ảnh */}
        <button
          onClick={onClose}
          className="px-3.5 py-1 border border-stone-800 dark:border-stone-300 text-[11px] md:text-xs font-sans font-bold tracking-widest uppercase hover:bg-stone-900 hover:text-white dark:hover:bg-white dark:hover:text-stone-900 transition-all duration-200"
        >
          ĐÓNG
        </button>

        {/* Tiêu đề nhà văn chính giữa */}
        <div className="text-center absolute left-1/2 -translate-x-1/2">
          <h2 className="font-serif text-xl md:text-2xl font-normal tracking-wide text-[#20407a] dark:text-indigo-300">
            {book.author}
          </h2>
          <p className="font-sans text-[9px] md:text-[10px] font-bold uppercase tracking-[0.25em] text-[#325288] dark:text-indigo-400 mt-0.5">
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
            {/* 1. Dòng breadcrumb màu xanh */}
            <div className="text-xs font-sans font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-3">
              {breadcrumb}
            </div>

            {/* 2. Tiêu đề sách font Serif cực lớn */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-normal text-stone-900 dark:text-stone-100 leading-[1.15] tracking-tight mb-4 whitespace-pre-line">
              {book.id === 'cho-toi-xin-mot-ve-di-tuoi-tho'
                ? 'Cho tôi xin một\nvé đi tuổi thơ'
                : book.title}
            </h1>

            {/* 3. Dòng thông số phụ: NĂM / LOẠI TÁC PHẨM */}
            <div className="text-xs font-sans font-medium tracking-widest text-stone-500 dark:text-stone-400 uppercase mb-5">
              {subMeta}
            </div>

            {/* 4. Đoạn tóm tắt cốt truyện */}
            <p className="font-sans text-sm md:text-base leading-relaxed text-stone-700 dark:text-stone-300 mb-4">
              {book.synopsis}
            </p>

            {/* 5. Dòng tên tác giả in nghiêng */}
            <p className="font-serif italic text-sm text-stone-600 dark:text-stone-400 mb-8">
              Tác giả: {book.author}.
            </p>

            {/* 6. Nút ĐỌC NGAY viền khung màu xanh theo ảnh mẫu */}
            <div>
              <button
                onClick={() => setShowExcerpt((prev) => !prev)}
                className="px-6 py-2.5 border border-blue-600 dark:border-blue-400 text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white text-xs font-bold font-sans tracking-widest uppercase transition-all duration-200 inline-flex items-center gap-2 active:scale-95 shadow-xs"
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
            <div className="w-[260px] sm:w-[300px] lg:w-[340px] h-[390px] sm:h-[450px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl border border-stone-200/90 dark:border-white/10 transform hover:scale-[1.01] transition-transform duration-300">
              <BookCoverArt book={book} />
            </div>
          </div>
        </div>

        {/* ================= KHỐI ĐỌC THỬ TRÍCH ĐOẠN (Mở khi bấm ĐỌC NGAY) ================= */}
        {showExcerpt && (
          <div className="mt-14 pt-8 border-t border-stone-200 dark:border-white/10 animate-fade-in max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-4 text-stone-800 dark:text-stone-200">
              <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="font-serif text-xl font-bold">
                Trích đoạn tác phẩm — {book.title}
              </h3>
            </div>

            <div className="p-6 md:p-8 rounded-xl bg-amber-50/70 dark:bg-stone-800/50 border-l-4 border-amber-600/80 font-serif text-base md:text-lg leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-line shadow-xs">
              {book.excerpt}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400 font-sans border-t border-stone-200/60 dark:border-white/5 pt-4">
              <div>
                <span className="font-semibold text-stone-700 dark:text-stone-300">Nhà xuất bản:</span> {book.publisher || 'NXB Trẻ'}
              </div>
              <div>
                <span className="font-semibold text-stone-700 dark:text-stone-300">Số trang:</span> {book.pages || 200} trang
              </div>
              <div>
                <span className="font-semibold text-stone-700 dark:text-stone-300">Số chương:</span> {book.chaptersCount || 12} chương
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
