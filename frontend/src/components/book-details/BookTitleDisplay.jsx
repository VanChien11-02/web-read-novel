import React, { memo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

/**
 * Hiển thị tiêu đề cuốn sách đang chọn + Năm xuất bản + Mũi tên điều hướng 2 bên
 */
const BookTitleDisplay = memo(function BookTitleDisplay({
  selectedBook,
  onPrev,
  onNext,
  isDarkMode,
}) {
  if (!selectedBook) return null;

  return (
    <div className="w-full max-w-4xl mx-auto px-3 md:px-4 my-1 md:my-2 flex items-center justify-between gap-2 md:gap-4">
      <button
        onClick={onPrev}
        aria-label="Cuốn sách trước"
        className={`p-2 md:p-2.5 min-w-[40px] min-h-[40px] rounded-full transition-transform duration-200 active:scale-90 hover:scale-110 flex items-center justify-center flex-shrink-0 ${
          isDarkMode
            ? 'text-stone-300 hover:text-white hover:bg-white/10'
            : 'text-stone-700 hover:text-stone-900 hover:bg-black/5'
        }`}
      >
        <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 stroke-[1.75]" />
      </button>

      <div className="flex-1 text-center min-w-0">
        <h1
          className={`font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal tracking-tight leading-snug transition-colors duration-300 truncate sm:whitespace-normal ${
            isDarkMode ? 'text-stone-100' : 'text-stone-800'
          }`}
        >
          {selectedBook.title}
        </h1>
        <p
          className={`font-sans text-xs md:text-base font-medium mt-0.5 md:mt-1 tracking-wider ${
            isDarkMode ? 'text-stone-400' : 'text-stone-600/90'
          }`}
        >
          {selectedBook.year}
        </p>
      </div>

      <button
        onClick={onNext}
        aria-label="Cuốn sách kế tiếp"
        className={`p-2 md:p-2.5 min-w-[40px] min-h-[40px] rounded-full transition-transform duration-200 active:scale-90 hover:scale-110 flex items-center justify-center flex-shrink-0 ${
          isDarkMode
            ? 'text-stone-300 hover:text-white hover:bg-white/10'
            : 'text-stone-700 hover:text-stone-900 hover:bg-black/5'
        }`}
      >
        <ArrowRight className="w-5 h-5 md:w-6 md:h-6 stroke-[1.75]" />
      </button>
    </div>
  );
});

export default BookTitleDisplay;
