import React, { memo } from 'react';

/**
 * Gáy sách đứng 3D tối giản theo bố cục mới:
 * - Đường gân trên/dưới
 * - Tên sách xoay dọc rõ nét
 * - Năm xuất bản ở chân gáy
 */
const BookSpine = memo(function BookSpine({ book, onSelect }) {
  const heightVariation = ((book.year % 5) - 2) * 3;

  return (
    <button
      type="button"
      onClick={() => onSelect(book)}
      style={{
        backgroundColor: book.spineColor || '#8a8d86',
        color: book.spineTextColor || '#1e293b',
        '--spine-var': `${heightVariation}px`,
      }}
      className="book-spine-item relative w-[32px] sm:w-[36px] md:w-[40px] rounded-t-[4px] rounded-b-[2px] cursor-pointer select-none flex flex-col justify-between items-center py-2.5 px-1 shadow-spine transition-transform duration-200 ease-out hover:-translate-y-2 active:scale-95 flex-shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b94a24] dark:focus-visible:ring-[#d9ef68]"
      title={book.title}
      aria-label={`${book.title} (${book.year})`}
    >
      {/* Độ cong trụ tròn 3D */}
      <div className="absolute inset-0 book-spine-sheen rounded-t-[4px] rounded-b-[2px] pointer-events-none" />

      {/* Rãnh gáy sách trên & dưới */}
      <div className="w-full h-px bg-black/15 pointer-events-none" />

      {/* Tên sách xoay dọc */}
      <div className="relative z-10 my-auto flex items-center justify-center py-1 h-32 md:h-48 overflow-hidden">
        <span className="writing-vertical font-sans font-semibold text-[10px] md:text-[11px] tracking-wide text-center line-clamp-1 max-h-32 md:max-h-48 opacity-95">
          {book.title}
        </span>
      </div>

      {/* Năm xuất bản ở chân gáy */}
      <div className="relative z-10 flex flex-col items-center w-full gap-1.5 flex-shrink-0">
        <div className="w-full h-px bg-black/15 pointer-events-none" />
        <span className="text-[8.5px] md:text-[9.5px] font-mono font-bold tracking-tight opacity-85">
          {book.year}
        </span>
      </div>

      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 rounded-t-[4px] rounded-b-[2px] transition-colors pointer-events-none" />
    </button>
  );
});

export default BookSpine;
