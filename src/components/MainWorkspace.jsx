import React from 'react';
import useAudiobook from '../hooks/useAudiobook';
import Bookshelf from './bookshelf/Bookshelf';
import BookDetailCard from './book-details/BookDetailCard';
import MiniAudioBar from './audiobook/MiniAudioBar';
import AmbientMusicControl from './controls/AmbientMusicControl';

export default function MainWorkspace({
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
  const audiobook = useAudiobook(selectedBook);

  return (
    <main className="w-full max-w-[1380px] mx-auto px-4 md:px-8 flex-1 flex flex-col gap-4 md:gap-5 pb-6 z-10">
      {/* ================= HÀNG TRÊN: KỆ SÁCH CỬA SỔ (TRÁI) + SỔ CHI TIẾT SÁCH (PHẢI) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
        <div className="lg:col-span-7 xl:col-span-8">
          <Bookshelf
            books={books}
            selectedBook={selectedBook}
            onSelectBook={onSelectBook}
            onOpenReader={onOpenReader}
            onPrev={onPrev}
            onNext={onNext}
            isDarkMode={isDarkMode}
            activeCategory={activeCategory}
            onOpenRequestBook={onOpenRequestBook}
          />
        </div>

        <BookDetailCard
          book={selectedBook}
          audiobook={audiobook}
          onOpenReader={onOpenReader}
        />
      </div>

      {/* ================= DẢI NHẠC NỀN DƯỚI KỆ SÁCH ================= */}
      <div className="relative pt-1">
        <div className="reading-room-rail" aria-hidden="true" />
        <div className="mx-auto flex w-full max-w-md items-center justify-center lg:max-w-fit">
          <AmbientMusicControl />
        </div>
      </div>

      {/* ================= THANH MINI AUDIO CỐ ĐỊNH CẠNH DƯỚI KHI THU GỌN ================= */}
      {!audiobook.isExpanded && (
        <MiniAudioBar book={selectedBook} audiobook={audiobook} />
      )}
    </main>
  );
}
