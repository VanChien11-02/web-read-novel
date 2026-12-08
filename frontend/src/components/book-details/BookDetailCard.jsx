import React, { memo } from 'react';
import { BookOpen, ChevronUp } from 'lucide-react';
import AudiobookPlayer from '../audiobook/AudiobookPlayer';

const BookDetailCard = memo(function BookDetailCard({ book, audiobook, onOpenReader }) {
  if (!book) {
    return (
      <aside className="hidden min-w-0 lg:col-span-5 xl:col-span-4 lg:flex surface-card rounded-3xl p-6 xl:p-7 flex-col justify-center items-center text-center h-full min-h-[320px]">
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

  const chapterCount = book.chaptersCount || audiobook.chapters.length;

  return (
    <aside className="min-w-0 lg:col-span-5 xl:col-span-4 surface-card rounded-3xl p-5 lg:p-6 xl:p-7 flex flex-col justify-between gap-4 lg:gap-5 h-full">
      <div>
        {/* Breadcrumb thể loại */}
        <div className="hidden lg:block font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#b94a24] dark:text-[#d9ef68]">
          KỆ SÁCH / {book.genre || 'VĂN HỌC'}
        </div>

        {/* Tên truyện lớn */}
        <h2 className="font-serif text-2xl xl:text-[32px] leading-[1.2] font-normal text-[#231b15] dark:text-[#f1f5f9] lg:mt-2.5">
          {book.title}
        </h2>

        {/* Tác giả */}
        <p className="font-sans text-xs lg:text-sm text-[#736557] dark:text-[#8fa3bf] mt-1.5">
          {book.author}
          <span className="lg:hidden"> · {book.year} · {chapterCount} chương</span>
        </p>

        {/* Pill thông số */}
        <div className="hidden lg:inline-flex mt-3 items-center gap-2 px-3.5 py-1.5 rounded-full surface-pill text-xs font-medium">
          <span>{book.year}</span>
          <span className="opacity-45">·</span>
          <span>{book.bookType || 'Truyện dài'}</span>
          <span className="opacity-45">·</span>
          <span>{chapterCount} chương</span>
        </div>

        {/* Tóm tắt ngắn */}
        <p className="hidden lg:block font-sans text-sm leading-relaxed text-[#5e5043] dark:text-[#b7c7de] mt-4 whitespace-pre-line">
          {book.shortSynopsis || book.synopsis}
        </p>
      </div>

      <div className="space-y-2.5">
        {audiobook.isExpanded ? (
          <AudiobookPlayer book={book} audiobook={audiobook} />
        ) : (
          <button
            type="button"
            onClick={audiobook.toggleExpand}
            className="w-full px-4 py-3 rounded-xl surface-pill hover:opacity-90 text-xs font-semibold flex items-center justify-between"
          >
            Mở trình phát
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={onOpenReader}
          className="w-full px-5 py-3 rounded-xl surface-pill hover:opacity-90 text-xs font-semibold text-left transition-opacity active:scale-[0.99]"
        >
          Đọc thử & chi tiết sách
        </button>
      </div>
    </aside>
  );
});

export default BookDetailCard;
