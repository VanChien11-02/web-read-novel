import React, { useRef, useEffect, memo } from 'react';
import BookSpine from './BookSpine';
import ActiveBookCover from './ActiveBookCover';

/**
 * Kệ sách 3D tương tác (Bookshelf) - Tối ưu Mobile Touch Swipe & React.memo
 */
const Bookshelf = memo(function Bookshelf({
  books,
  selectedBook,
  onSelectBook,
  onOpenReader,
  onPrev,
  onNext,
}) {
  const containerRef = useRef(null);
  const activeBookRef = useRef(null);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  // Tự động cuộn mượt sao cho cuốn sách đang chọn luôn ở giữa khung nhìn (kể cả khi xoay/đổi kích thước màn hình)
  useEffect(() => {
    const centerActiveBook = (behavior = 'smooth') => {
      if (activeBookRef.current && containerRef.current) {
        const container = containerRef.current;
        const element = activeBookRef.current;
        const containerWidth = container.offsetWidth;
        const elementLeft = element.offsetLeft;
        const elementWidth = element.offsetWidth;

        container.scrollTo({
          left: elementLeft - containerWidth / 2 + elementWidth / 2,
          behavior,
        });
      }
    };

    centerActiveBook('smooth');

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => centerActiveBook('auto'), 100);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [selectedBook?.id]);

  // Hỗ trợ cử chỉ vuốt trái/phải trên Mobile để lật sách nhanh
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    // Chỉ nhận vuốt ngang rõ ràng (> 45px và ưu thế ngang so với dọc)
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0 && onNext) {
        onNext();
      } else if (dx > 0 && onPrev) {
        onPrev();
      }
    }
  };

  if (!books || books.length === 0) {
    return (
      <div className="w-full h-56 md:h-80 flex flex-col items-center justify-center text-stone-500 font-serif px-4 text-center">
        <p className="text-base md:text-lg">Không tìm thấy cuốn sách nào trong danh mục này.</p>
        <p className="text-xs md:text-sm font-sans mt-1 opacity-70">Hãy thử tìm từ khóa khác hoặc đổi danh mục nhé!</p>
      </div>
    );
  }

  const selectedIndex = books.findIndex((b) => b.id === selectedBook?.id);
  const activeIndex = selectedIndex !== -1 ? selectedIndex : 0;
  const currentActiveBook = books[activeIndex];

  const leftBooks = books.slice(0, activeIndex);
  const rightBooks = books.slice(activeIndex + 1);

  return (
    <div className="relative w-full py-1 md:py-4 flex flex-col items-center justify-center">
      {/* Vùng chứa các cuốn sách đứng san sát nhau */}
      <div
        ref={containerRef}
        className="w-full max-w-7xl overflow-x-auto no-scrollbar px-4 md:px-12 py-4 md:py-8 flex items-end justify-start md:justify-center gap-1 md:gap-1.5"
      >
        {/* Hàng gáy sách bên trái */}
        {leftBooks.map((book) => (
          <BookSpine
            key={book.id}
            book={book}
            onSelect={onSelectBook}
          />
        ))}

        {/* Cuốn sách đang chọn mở to ở giữa (hỗ trợ vuốt ngang trên Mobile) */}
        {currentActiveBook && (
          <div
            ref={activeBookRef}
            className="z-20"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <ActiveBookCover
              book={currentActiveBook}
              onOpenReader={onOpenReader}
            />
          </div>
        )}

        {/* Hàng gáy sách bên phải */}
        {rightBooks.map((book) => (
          <BookSpine
            key={book.id}
            book={book}
            onSelect={onSelectBook}
          />
        ))}
      </div>

      {/* Mặt phẳng gờ kệ sách đỡ chân sách (không dùng filter blur) */}
      <div className="w-[92%] max-w-5xl h-2 bg-gradient-to-r from-transparent via-stone-500/35 to-transparent rounded-full -mt-4 md:-mt-7 shadow-[0_8px_16px_rgba(0,0,0,0.12)] pointer-events-none" />
      <div className="w-[82%] max-w-4xl h-0.5 bg-white/40 rounded-full -mt-2 pointer-events-none" />
    </div>
  );
});

export default Bookshelf;
