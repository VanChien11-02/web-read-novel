import React, { useState, useCallback } from 'react';
import useAudiobook from '../hooks/useAudiobook';
import Bookshelf from './bookshelf/Bookshelf';
import BookDetailCard from './book-details/BookDetailCard';
import ChapterListCard from './audiobook/ChapterListCard';
import ChapterListModal from './audiobook/ChapterListModal';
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
  const [isChapterModalOpen, setIsChapterModalOpen] = useState(false);

  const handleOpenChapters = useCallback(() => setIsChapterModalOpen(true), []);
  const handleCloseChapters = useCallback(() => setIsChapterModalOpen(false), []);

  return (
    <main className="w-full max-w-[1380px] mx-auto px-4 md:px-8 flex-1 flex flex-col gap-4 md:gap-5 pb-6 z-10">
      {/* ================= HÀNG TRÊN: KỆ SÁCH CỬA SỔ (TRÁI) + CHI TIẾT SÁCH (PHẢI) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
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

      <div className="relative grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 md:gap-5 items-start">
        <div className="reading-room-rail" aria-hidden="true" />
        <div className={selectedBook ? 'order-2 min-w-0 lg:order-1' : 'col-span-full min-w-0'}>
          <AmbientMusicControl />
        </div>
        {selectedBook && (
          <div className="order-1 min-w-0 lg:order-2">
            <ChapterListCard
              book={selectedBook}
              chapters={audiobook.chapters}
              currentChapter={audiobook.currentChapter}
              currentChapterIndex={audiobook.currentChapterIndex}
              autoNext={audiobook.autoNext}
              onToggleAutoNext={audiobook.toggleAutoNext}
              onOpenChapterList={handleOpenChapters}
            />
          </div>
        )}
      </div>

      {/* ================= THANH MINI AUDIO CỐ ĐỊNH CẠNH DƯỚI KHI THU GỌN ================= */}
      {!audiobook.isExpanded && (
        <MiniAudioBar book={selectedBook} audiobook={audiobook} />
      )}

      {/* ================= MODAL DANH SÁCH CHƯƠNG ================= */}
      <ChapterListModal
        isOpen={isChapterModalOpen}
        onClose={handleCloseChapters}
        book={selectedBook}
        audiobook={audiobook}
      />
    </main>
  );
}
