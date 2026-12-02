import React, { memo } from 'react';
import { Play, Pause, BookOpen } from 'lucide-react';

/**
 * Thẻ thông tin sách bên phải trên Desktop:
 * - Breadcrumb KỆ SÁCH / THỂ LOẠI
 * - Tiêu đề lớn font Serif & Tên tác giả
 * - Pill thông số: Năm · Loại truyện · Số chương
 * - Tóm tắt ngắn
 * - Nút chính: Nghe tiếp · Chương X (hoặc Nghe truyện / Tạm dừng) đồng bộ 100% với Audiobook
 * - Nút phụ: Đọc thử & chi tiết sách
 */
const BookDetailCard = memo(function BookDetailCard({
  book,
  isPlaying,
  currentChapterIndex,
  currentTime,
  onTogglePlay,
  onOpenReader,
}) {
  if (!book) {
    return (
      <aside className="surface-card rounded-3xl p-6 xl:p-7 flex flex-col justify-center items-center text-center h-full min-h-[320px]">
        <BookOpen className="w-10 h-10 text-[#b94a24]/50 dark:text-[#d9ef68]/50 mb-3" />
        <h2 className="font-serif text-xl text-[#231b15] dark:text-[#f1f5f9]">
          Chưa có sách được chọn
        </h2>
        <p className="font-sans text-xs text-[#736557] dark:text-[#8fa3bf] mt-1.5 max-w-xs">
          Hãy chọn danh mục khác hoặc xóa từ khóa tìm kiếm để tiếp tục khám phá kệ sách.
        </p>
      </aside>
    );
  }

  const chapterNum = (currentChapterIndex ?? 0) + 1;
  const hasProgress = (currentTime || 0) > 0 || chapterNum > 1;
  const ctaLabel = isPlaying
    ? `Tạm dừng · Chương ${chapterNum}`
    : hasProgress
    ? `Nghe tiếp · Chương ${chapterNum}`
    : `Nghe truyện · Chương ${chapterNum}`;

  return (
    <aside className="surface-card rounded-3xl p-6 xl:p-7 flex flex-col justify-between h-full">
      <div>
        {/* Breadcrumb thể loại */}
        <div className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#b94a24] dark:text-[#d9ef68]">
          KỆ SÁCH / {book.genre || 'VĂN HỌC'}
        </div>

        {/* Tên truyện lớn */}
        <h2 className="font-serif text-2xl xl:text-[32px] leading-[1.2] font-normal text-[#231b15] dark:text-[#f1f5f9] mt-2.5">
          {book.title}
        </h2>

        {/* Tác giả */}
        <p className="font-sans text-sm text-[#736557] dark:text-[#8fa3bf] mt-1.5">
          {book.author}
        </p>

        {/* Pill thông số */}
        <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-pill text-xs font-medium">
          <span>{book.year}</span>
          <span className="opacity-45">·</span>
          <span>{book.bookType || 'Truyện dài'}</span>
          <span className="opacity-45">·</span>
          <span>{book.chaptersCount || 12} chương</span>
        </div>

        {/* Tóm tắt ngắn */}
        <p className="font-sans text-sm leading-relaxed text-[#5e5043] dark:text-[#b7c7de] mt-5 whitespace-pre-line">
          {book.shortSynopsis || book.synopsis}
        </p>
      </div>

      {/* Nhóm nút hành động */}
      <div className="mt-6 space-y-2.5">
        <button
          type="button"
          onClick={onTogglePlay}
          className="w-full px-5 py-3.5 rounded-xl bg-[#b94a24] hover:bg-[#a23e1c] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] text-white dark:text-[#0b1526] text-xs font-bold tracking-wide flex items-center justify-between shadow-sm active:scale-[0.99] transition-all"
        >
          <span>{ctaLabel}</span>
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current" />
          )}
        </button>

        <button
          type="button"
          onClick={onOpenReader}
          className="w-full px-5 py-3 rounded-xl surface-pill hover:opacity-90 text-xs font-semibold text-left transition-opacity active:scale-[0.99]"
        >
          Đọc thử & chi tiết sách
        </button>

        <p className="font-sans text-[11px] text-[#857566] dark:text-[#7c90ad] pt-1">
          Vị trí nghe được lưu tự động
        </p>
      </div>
    </aside>
  );
});

export default BookDetailCard;
