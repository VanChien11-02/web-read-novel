import React, { memo } from 'react';

/**
 * Bìa sách phong cách biên tập tinh tế (theo mẫu A trong bản thiết kế).
 * Ưu tiên hiển thị ảnh từ `book.coverUrl` nếu có.
 */
const BookCoverArt = memo(function BookCoverArt({ book }) {
  if (!book) return null;

  if (book.coverUrl) {
    return (
      <img
        src={book.coverUrl}
        alt={book.title}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    );
  }

  const isVeTuoiTho = book.id === 'cho-toi-xin-mot-ve-di-tuoi-tho';

  return (
    <div
      className="w-full h-full relative overflow-hidden flex flex-col justify-between p-4 md:p-5 select-none"
      style={{
        backgroundColor: book.coverBg || '#f3efe2',
        color: book.coverTextColor || '#2b241d',
      }}
    >
      {/* Nếp gấp gáy sách mép trái */}
      <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-black/15 via-black/5 to-transparent pointer-events-none z-20" />
      <div className="absolute top-0 bottom-0 left-2.5 w-px bg-white/40 pointer-events-none z-20" />

      {/* Đường viền mảnh trang nhã phía trên */}
      <div className="relative z-10 pl-1.5 pt-1">
        <p className="font-sans text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em] opacity-75 truncate">
          {book.author}
        </p>
        <div className="w-full h-px bg-current opacity-15 mt-2" />
      </div>

      {/* Tiêu đề trung tâm trên bìa */}
      <div className="relative z-10 pl-1.5 my-auto py-2">
        {isVeTuoiTho ? (
          <div className="font-serif text-[19px] sm:text-[21px] md:text-[24px] leading-[1.22] font-normal tracking-tight">
            <div className="text-[#2b241d]">cho tôi</div>
            <div className="text-[#2b241d]">xin một vé</div>
            <div
              className="font-medium"
              style={{ color: book.coverAccentColor || '#b94a24' }}
            >
              đi tuổi thơ
            </div>
          </div>
        ) : (
          <h2 className="font-serif text-[17px] sm:text-[19px] md:text-[22px] font-semibold leading-[1.22] tracking-tight line-clamp-3">
            {book.title}
          </h2>
        )}

        {book.tagline && (
          <p
            className="font-sans text-[7.5px] md:text-[8.5px] font-bold uppercase tracking-[0.16em] mt-2.5 opacity-80"
            style={
              !isVeTuoiTho && book.coverAccentColor
                ? { color: book.coverAccentColor }
                : undefined
            }
          >
            {book.tagline}
          </p>
        )}
      </div>

      {/* Chân bìa: Năm xuất bản & Nhà xuất bản */}
      <div className="relative z-10 pl-1.5 pb-0.5">
        <div className="w-full h-px bg-current opacity-15 mb-2" />
        <div className="flex items-center gap-1.5 font-sans text-[8px] md:text-[9px] font-semibold tracking-wider opacity-75 uppercase truncate">
          <span>{book.year}</span>
          <span>/</span>
          <span className="truncate">{book.publisher || 'NXB TRẺ'}</span>
        </div>
      </div>
    </div>
  );
});

export default BookCoverArt;
