import React, { memo } from 'react';
import { BookOpen } from 'lucide-react';
import BookCoverArt from './BookCoverArt';

/**
 * Bìa sách đang chọn ở trung tâm (nghiêng nhẹ theo mẫu A, lộ gáy và cạnh giấy)
 */
const ActiveBookCover = memo(function ActiveBookCover({ book, onOpenReader }) {
  if (!book) return null;

  return (
    <button
      type="button"
      key={book.id}
      onClick={() => onOpenReader(book)}
      className="relative z-30 flex-shrink-0 cursor-pointer group mx-1.5 md:mx-3 animate-book-pop text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b94a24] dark:focus-visible:ring-[#d9ef68] rounded-md"
      title="Nhấp để đọc thử tác phẩm"
      aria-label={`Mở đọc thử ${book.title}`}
    >
      <div
        className="relative transition-transform duration-300 ease-out -rotate-2 md:-rotate-[2.5deg] group-hover:rotate-0 group-hover:scale-[1.03] active:scale-[0.99]"
        style={{ transformOrigin: 'bottom center' }}
      >
        <div className="relative flex rounded-r-md shadow-book-active">
          {/* Cạnh gáy sách cong 3D bên trái */}
          <div
            className="w-2.5 md:w-3.5 rounded-l-sm h-[232px] sm:h-[258px] md:h-[296px] flex-shrink-0 relative overflow-hidden"
            style={{
              backgroundColor: book.spineColor || '#dfd8c7',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-white/20 to-black/20" />
          </div>

          {/* Mặt bìa trước */}
          <div className="w-[158px] sm:w-[178px] md:w-[205px] h-[232px] sm:h-[258px] md:h-[296px] rounded-r-md overflow-hidden relative border-y border-r border-black/10">
            <BookCoverArt book={book} />

            {/* Overlay gợi ý đọc thử khi hover */}
            <div className="absolute inset-0 bg-[#1a1510]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-1.5 p-3 text-white text-center z-30">
              <div className="w-10 h-10 rounded-full bg-white/20 border border-white/40 flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="font-sans text-xs font-semibold tracking-wide">
                Đọc thử & chi tiết
              </span>
            </div>
          </div>

          {/* Mép giấy sách bên phải */}
          <div className="w-2 md:w-2.5 h-[226px] sm:h-[252px] md:h-[290px] my-auto rounded-r-xs book-paper-edge border-y border-r border-stone-300/80 -ml-0.5" />
        </div>
      </div>
    </button>
  );
});

export default ActiveBookCover;
