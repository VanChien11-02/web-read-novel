import React, { memo } from 'react';
import BookCoverArt from './BookCoverArt';

/**
 * Gáy sách đứng 3D (Book Spine) - Tối ưu GPU bằng CSS thuần (không dùng Framer Motion layoutId)
 */
const BookSpine = memo(function BookSpine({ book, onSelect }) {
  const heightVariation = ((book.year % 5) - 2) * 3; // Từ -6px đến +6px
  const shortAuthor =
    book.author === 'Nguyễn Nhật Ánh'
      ? 'NHẬT ÁNH'
      : book.author.split(' ').pop().toUpperCase();

  return (
    <button
      type="button"
      onClick={() => onSelect(book)}
      style={{
        backgroundColor: book.spineColor || '#8a8d86',
        color: book.spineTextColor || '#1e293b',
        '--spine-var': `${heightVariation}px`,
      }}
      className="book-spine-item relative w-[34px] sm:w-[38px] md:w-[46px] rounded-t-sm rounded-b-xs cursor-pointer select-none flex flex-col justify-between items-center py-2 md:py-3 px-0.5 md:px-1 shadow-spine transition-transform duration-200 ease-out hover:-translate-y-2.5 active:scale-95 flex-shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      title={book.title}
    >
      {/* Lớp ánh sáng 3D giả lập độ cong hình trụ của gáy sách */}
      <div className="absolute inset-0 book-spine-sheen rounded-t-sm rounded-b-xs pointer-events-none" />

      {/* Rãnh gáy sách trên và dưới */}
      <div className="absolute top-1.5 md:top-2 inset-x-0 h-px bg-black/20 pointer-events-none" />
      <div className="absolute bottom-9 md:bottom-11 inset-x-0 h-px bg-black/20 pointer-events-none" />

      {/* 1. Ô Thumbnail minh họa nhỏ trên đỉnh gáy */}
      <div className="relative z-10 w-6 h-6 md:w-8 md:h-8 rounded-xs overflow-hidden border border-black/20 mt-0.5 md:mt-1 bg-stone-100/90 flex-shrink-0">
        <BookCoverArt book={book} isSpine={true} />
      </div>

      {/* 2. Tên sách xoay dọc ở thân gáy */}
      <div className="relative z-10 my-auto flex items-center justify-center py-1 md:py-2 h-28 md:h-56 overflow-hidden">
        <span
          className="writing-vertical font-serif font-bold text-[10px] md:text-[13px] tracking-wider uppercase text-center line-clamp-1 max-h-28 md:max-h-56"
          style={{
            textShadow:
              book.spineTextColor === '#f8fafc' || book.spineTextColor === '#fdf2f8'
                ? '0 1px 1px rgba(0,0,0,0.45)'
                : 'none',
          }}
        >
          {book.title}
        </span>
      </div>

      {/* 3. Chân gáy: Tên tác giả & Năm xuất bản đóng khung mảnh */}
      <div className="relative z-10 flex flex-col items-center gap-1 md:gap-1.5 w-full flex-shrink-0 pb-0.5">
        <span className="text-[7px] md:text-[10px] font-sans font-bold tracking-tighter opacity-85 truncate max-w-full px-0.5">
          {shortAuthor}
        </span>

        <div className="w-[28px] md:w-[38px] py-0.5 border border-current/40 rounded-xs flex items-center justify-center bg-black/5">
          <span className="text-[8px] md:text-[11px] font-sans font-bold tracking-tight">
            {book.year}
          </span>
        </div>
      </div>

      {/* Hiệu ứng sáng nhẹ khi hover */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 rounded-t-sm rounded-b-xs transition-colors pointer-events-none" />
    </button>
  );
});

export default BookSpine;
