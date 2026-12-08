import React, { useRef, useEffect, memo } from 'react';
import { ChevronLeft, ChevronRight, BookPlus } from 'lucide-react';
import ArchedWindowBackdrop from './ArchedWindowBackdrop';
import BookSpine from './BookSpine';
import ActiveBookCover from './ActiveBookCover';

/**
 * Khối Kệ Sách Cửa Sổ:
 * - Desktop: Hòa trực tiếp vào không gian tường phòng đọc với cửa sổ vòm phía sau, thanh gỗ đỡ sách 3D & nút điều hướng.
 * - Mobile: Tiêu đề "Chạm sách. / Chạm ký ức.", bìa giữa kẹp giữa các cuốn lân cận trước cửa sổ vòm, vuốt ngang & nút < >.
 */
const Bookshelf = memo(function Bookshelf({
  books,
  selectedBook,
  onSelectBook,
  onOpenReader,
  onPrev,
  onNext,
  isDarkMode,
  activeCategory,
  onOpenRequestBook,
}) {
  const containerRef = useRef(null);
  const activeBookRef = useRef(null);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  const selectedIndex = books.findIndex((b) => b.id === selectedBook?.id);
  const activeIndex = selectedIndex !== -1 ? selectedIndex : 0;
  const currentActiveBook = books.length > 0 ? books[activeIndex] : null;

  const leftBooks = books.slice(0, activeIndex);
  const rightBooks = books.slice(activeIndex + 1);

  const counterText =
    books.length > 0
      ? `${String(activeIndex + 1).padStart(2, '0')} / ${String(books.length).padStart(2, '0')}`
      : '00 / 00';

  // Tự động căn giữa cuốn đang chọn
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
  }, [currentActiveBook?.id, books.length]);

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

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0 && onNext) onNext();
      else if (dx > 0 && onPrev) onPrev();
    }
  };

  return (
    <section className="w-full flex flex-col justify-between h-full">
      {/* ================= TIÊU ĐỀ TRÊN MOBILE ================= */}
      <div className="lg:hidden px-1 mb-2">
        <h1 className="font-serif text-[28px] leading-[1.15] font-normal text-[#231b15] dark:text-[#f1f5f9]">
          Chạm sách.
          <br />
          Chạm ký ức.
        </h1>
      </div>

      {/* ================= KHÔNG GIAN KỆ SÁCH TRONG PHÒNG ================= */}
      <div className="relative flex flex-col justify-between h-full pt-1 lg:pt-2 pb-1">
        {/* Header trên Desktop (trực tiếp trên tường phòng đọc) */}
        <div className="hidden lg:flex items-start justify-between gap-4 relative z-10 px-1">
          <div>
            <h1 className="font-serif text-3xl xl:text-[40px] leading-[1.14] font-normal text-[#231b15] dark:text-[#f1f5f9]">
              Mở sách ra.
              <br />
              Chạm miền ký ức.
            </h1>
            <p className="font-sans text-xs text-[#736557] dark:text-[#8fa3bf] mt-2">
              Không vội vàng. Cứ chọn một câu chuyện bạn thương.
            </p>
          </div>

          <span className="font-mono text-xs tracking-widest text-[#736557] dark:text-[#8fa3bf] pt-1 pr-2">
            {counterText}
          </span>
        </div>

        {/* Sân khấu Kệ Sách + Cửa Sổ Vòm */}
        <div
          className="relative w-full min-h-[260px] md:min-h-[345px] flex flex-col justify-end pt-4 pb-1"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Khung cửa sổ vòm & phào chỉ phòng đọc */}
          <ArchedWindowBackdrop isDarkMode={isDarkMode} />

          {books.length === 0 ? (
            <div className="relative z-20 w-full h-56 flex flex-col items-center justify-center text-center px-4 surface-card rounded-3xl">
              <p className="font-serif text-lg text-[#231b15] dark:text-[#f1f5f9]">
                {activeCategory === 'sach-cua-ban'
                  ? 'Kệ sách của bạn hiện chưa có cuốn nào.'
                  : 'Không tìm thấy cuốn sách nào phù hợp.'}
              </p>
              <p className="font-sans text-xs text-[#736557] dark:text-[#8fa3bf] mt-1.5 max-w-sm">
                {activeCategory === 'sach-cua-ban'
                  ? 'Bạn có thể tự thêm một tác phẩm yêu thích để lưu trên trình duyệt.'
                  : 'Hãy thử tìm với từ khóa khác hoặc chuyển sang danh mục Tất cả nhé!'}
              </p>
              {activeCategory === 'sach-cua-ban' && onOpenRequestBook && (
                <button
                  type="button"
                  onClick={onOpenRequestBook}
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#b94a24] text-white dark:bg-[#d9ef68] dark:text-[#0b1526] hover:opacity-95 transition-opacity"
                >
                  <BookPlus className="w-4 h-4" />
                  <span>Thêm sách vào kệ</span>
                </button>
              )}
            </div>
          ) : (
            <div className="relative z-20 flex flex-col items-center">
              {/* Dãy sách cuộn ngang, tự căn giữa ActiveBookCover */}
              <div
                ref={containerRef}
                className="w-full overflow-x-auto no-scrollbar px-3 md:px-5 pt-3 pb-1.5 flex items-end justify-start lg:justify-center gap-1.5 md:gap-2"
              >
                {leftBooks.map((book) => (
                  <BookSpine
                    key={book.id}
                    book={book}
                    onSelect={onSelectBook}
                  />
                ))}

                {currentActiveBook && (
                  <div ref={activeBookRef} className="z-20 flex-shrink-0">
                    <ActiveBookCover
                      book={currentActiveBook}
                      onOpenReader={onOpenReader}
                    />
                  </div>
                )}

                {rightBooks.map((book) => (
                  <BookSpine
                    key={book.id}
                    book={book}
                    onSelect={onSelectBook}
                  />
                ))}
              </div>

              {/* Thanh kệ sách gỗ dày 3D + bóng tiếp xúc + giá đỡ corbel */}
              <div className="w-full relative -mt-0.5 pointer-events-none">
                <div
                  className="mx-auto h-1.5 w-[92%] rounded-full bg-black/20 dark:bg-black/50 blur-[3px] -mb-1"
                  aria-hidden="true"
                />
                <div className="relative w-full h-3.5 rounded-sm bg-gradient-to-b from-[#e0cfa9] via-[#bfa57d] to-[#8f734e] dark:from-[#30496f] dark:via-[#1f3455] dark:to-[#101e34] shadow-[0_14px_24px_rgba(45,28,10,0.34)] dark:shadow-[0_16px_28px_rgba(0,0,0,0.62)] border-t border-white/55 dark:border-white/15 border-b border-black/15 dark:border-black/40" />
                <div
                  className="hidden md:flex items-start justify-between px-10 lg:px-14"
                  aria-hidden="true"
                >
                  <div className="w-4 h-3 rounded-b-md bg-gradient-to-b from-[#9c7e57] to-[#745a3a] dark:from-[#1b2f4d] dark:to-[#0d192b] shadow-md opacity-85" />
                  <div className="w-4 h-3 rounded-b-md bg-gradient-to-b from-[#9c7e57] to-[#745a3a] dark:from-[#1b2f4d] dark:to-[#0d192b] shadow-md opacity-85" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Thanh điều hướng dưới kệ trên Desktop */}
        <div className="hidden lg:flex items-center justify-between gap-3 pt-3 px-1 relative z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onPrev}
              disabled={books.length <= 1}
              aria-label="Cuốn sách trước"
              className="w-9 h-9 rounded-full surface-pill border border-black/5 dark:border-white/10 flex items-center justify-center hover:opacity-85 active:scale-95 transition-all disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#857566] dark:text-[#7c90ad]">
              CHẠM GÁY SÁCH ĐỂ KHÁM PHÁ
            </span>
          </div>

          <button
            type="button"
            onClick={onNext}
            disabled={books.length <= 1}
            aria-label="Cuốn sách tiếp theo"
            className="w-9 h-9 rounded-full surface-pill border border-black/5 dark:border-white/10 flex items-center justify-center hover:opacity-85 active:scale-95 transition-all disabled:opacity-35 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Thanh điều hướng dưới kệ trên Mobile */}
      <div className="flex lg:hidden items-center justify-between gap-3 mt-3 px-1">
        <button
          type="button"
          onClick={onPrev}
          disabled={books.length <= 1}
          aria-label="Cuốn sách trước"
          className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-[#231b15] dark:text-[#f1f5f9] active:scale-95 disabled:opacity-35"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#736557] dark:text-[#8fa3bf]">
          {counterText} · KHÁM PHÁ
        </span>

        <button
          type="button"
          onClick={onNext}
          disabled={books.length <= 1}
          aria-label="Cuốn sách tiếp theo"
          className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-[#231b15] dark:text-[#f1f5f9] active:scale-95 disabled:opacity-35"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
});

export default Bookshelf;
