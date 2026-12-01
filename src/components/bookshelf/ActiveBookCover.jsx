import React, { memo } from 'react';
import { BookOpen } from 'lucide-react';
import BookCoverArt from './BookCoverArt';

/**
 * Cuốn sách đang chọn ở vị trí trung tâm (Active Book Cover)
 * Tối ưu hiệu năng 60fps bằng CSS thuần (bỏ Framer Motion và bỏ lớp blur-xl nặng GPU)
 */
const ActiveBookCover = memo(function ActiveBookCover({ book, onOpenReader }) {
  if (!book) return null;

  return (
    <div
      key={book.id}
      className="relative z-30 flex-shrink-0 cursor-pointer group mx-1.5 md:mx-4 animate-book-pop"
      onClick={() => onOpenReader(book)}
      title="Nhấp để đọc thử tác phẩm"
    >
      {/* Container sách 3D có góc nghiêng -4 độ */}
      <div
        className="relative transition-transform duration-300 ease-out -rotate-3 md:-rotate-[4deg] group-hover:rotate-0 group-hover:scale-[1.03] active:scale-[0.99]"
        style={{ transformOrigin: 'bottom center' }}
      >
        {/* Khối sách chính kèm bóng đổ CSS chuẩn không dùng filter blur */}
        <div className="relative flex rounded-r-md shadow-book-active">
          {/* Cạnh gáy sách cong 3D bên sườn trái */}
          <div
            className="w-2.5 md:w-4 rounded-l-sm h-[250px] sm:h-[290px] md:h-[410px] flex-shrink-0 relative overflow-hidden"
            style={{
              backgroundColor: book.spineColor || '#8a8d86',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-white/20 to-black/30" />
          </div>

          {/* Mặt bìa trước (Front Cover) */}
          <div className="w-[165px] sm:w-[195px] md:w-[275px] h-[250px] sm:h-[290px] md:h-[410px] rounded-r-md overflow-hidden relative border-y border-r border-black/10">
            <BookCoverArt book={book} />

            {/* Hover Overlay mờ nhẹ gợi ý nhấp để đọc thử */}
            <div className="absolute inset-0 bg-stone-900/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-1.5 md:gap-2 p-3 md:p-4 text-white text-center z-30">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/25 flex items-center justify-center border border-white/50 shadow-md">
                <BookOpen className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <span className="font-serif text-xs md:text-sm font-semibold tracking-wide">
                Nhấp để đọc thử
              </span>
              <span className="text-[10px] md:text-[11px] font-sans opacity-90">
                {book.chaptersCount || 12} chương · {book.publisher}
              </span>
            </div>
          </div>

          {/* Cạnh giấy sách thật bên mép phải (Pages block edge) */}
          <div className="w-2 md:w-3 h-[244px] sm:h-[284px] md:h-[402px] my-auto rounded-r-xs book-paper-edge border-y border-r border-stone-300/80 -ml-0.5" />
        </div>
      </div>
    </div>
  );
});

export default ActiveBookCover;
