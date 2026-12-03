import React, { memo } from 'react';
import { ArrowRight, BookOpen, ChevronUp } from 'lucide-react';
import AudiobookPlayer from '../audiobook/AudiobookPlayer';

const BookDetailCard = memo(function BookDetailCard({ book, audiobook, onOpenReader }) {
  if (!book) {
    return (
      <aside className="hidden min-w-0 lg:col-span-5 xl:col-span-4 lg:flex folio-card rounded-3xl p-6 xl:p-7 flex-col justify-center items-center text-center h-full min-h-[320px]">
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
    <aside className="min-w-0 lg:col-span-5 xl:col-span-4 folio-card rounded-3xl p-5 lg:p-6 xl:p-7 flex flex-col justify-between gap-4 lg:gap-5 h-full">
      <div>
        {/* Breadcrumb thể loại */}
        <div className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#b94a24] dark:text-[#d9ef68]">
          KỆ SÁCH / {book.genre || 'VĂN HỌC'}
        </div>

        {/* Tên truyện lớn */}
        <h2 className="font-serif text-2xl xl:text-[31px] leading-[1.18] font-normal text-[#231b15] dark:text-[#f1f5f9] mt-1.5 lg:mt-2.5">
          {book.title}
        </h2>

        {/* Tác giả & thông số */}
        <p className="font-sans text-xs lg:text-sm text-[#736557] dark:text-[#8fa3bf] mt-1.5">
          {book.author}
          <span className="lg:hidden"> · {book.year} · {chapterCount} chương</span>
        </p>

        {/* Pill thông số trên desktop */}
        <div className="hidden lg:inline-flex mt-3 items-center gap-2 px-3.5 py-1 rounded-full surface-pill border border-[#d6c8b0]/60 dark:border-white/5 text-xs font-medium">
          <span>{book.year}</span>
          <span className="opacity-45">·</span>
          <span>{book.bookType || 'Truyện dài'}</span>
          <span className="opacity-45">·</span>
          <span>{chapterCount} chương</span>
        </div>

        {/* Tóm tắt ngắn có đường phân cách biên tập */}
        <p className="hidden lg:block font-sans text-sm leading-relaxed text-[#5e5043] dark:text-[#b7c7de] mt-4 pt-3.5 border-t border-[#dfd3be]/80 dark:border-white/10 whitespace-pre-line">
          {book.shortSynopsis || book.synopsis}
        </p>
      </div>

      {/* Khối hành động: CTA chính Đọc thử tách rạch ròi với trình phát sách nói */}
      <div className="space-y-3 pt-1 lg:border-t lg:border-[#dfd3be]/80 lg:dark:border-white/10 lg:pt-4">
        <button
          type="button"
          onClick={onOpenReader}
          className="group w-full px-4 py-3 rounded-xl bg-[#b94a24] hover:bg-[#a23e1c] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] text-[#fffaf2] dark:text-[#0b1526] text-xs font-bold tracking-wide flex items-center justify-between shadow-sm transition-colors active:scale-[0.99]"
        >
          <span>Đọc thử &amp; chi tiết sách</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>

        {audiobook.isExpanded ? (
          <AudiobookPlayer book={book} audiobook={audiobook} />
        ) : (
          <button
            type="button"
            onClick={audiobook.toggleExpand}
            className="w-full px-4 py-2.5 rounded-xl surface-pill border border-[#d6c8b0]/70 dark:border-white/10 hover:opacity-90 text-xs font-semibold flex items-center justify-between"
          >
            <span>Mở trình phát sách nói</span>
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </aside>
  );
});

export default BookDetailCard;
