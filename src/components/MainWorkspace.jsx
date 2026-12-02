import React, { useState, useCallback } from 'react';
import useAudiobook from '../hooks/useAudiobook';
import Bookshelf from './bookshelf/Bookshelf';
import BookDetailCard from './book-details/BookDetailCard';
import AudiobookPlayer from './audiobook/AudiobookPlayer';
import ChapterListCard from './audiobook/ChapterListCard';
import ChapterListModal from './audiobook/ChapterListModal';
import MiniAudioBar from './audiobook/MiniAudioBar';
import AmbientMusicControl from './controls/AmbientMusicControl';

/**
 * Không gian làm việc chính (Lưới 2 cột trên Desktop, xếp dọc gọn trên Mobile).
 * Bookshelf & AmbientMusicControl đều được bọc React.memo nên khi đồng hồ audiobook
 * nhảy mỗi giây, chỉ có BookDetailCard, AudiobookPlayer và MiniAudioBar cập nhật.
 */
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

        <div className="hidden lg:block lg:col-span-5 xl:col-span-4">
          <BookDetailCard
            book={selectedBook}
            isPlaying={audiobook.isPlaying}
            currentChapterIndex={audiobook.currentChapterIndex}
            currentTime={audiobook.currentTime}
            onTogglePlay={audiobook.togglePlay}
            onOpenReader={onOpenReader}
          />
        </div>
      </div>

      {/* ================= HÀNG DƯỚI: AUDIOBOOK PLAYER (TRÁI) + NHẠC NỀN & DANH SÁCH CHƯƠNG (PHẢI) ================= */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-stretch">
        <div className="reading-room-rail" aria-hidden="true" />
        {/* Audio Đọc Truyện chính (ẩn phần card lớn khi người dùng thu gọn thành MiniAudioBar) */}
        {audiobook.isExpanded && (
          <div className="lg:col-span-7 xl:col-span-8">
            <AudiobookPlayer
              book={selectedBook}
              audiobook={audiobook}
              onOpenReader={onOpenReader}
            />
          </div>
        )}

        {/* Cột Phải (Desktop): Nhạc nền trên + Danh sách chương dưới | Mobile: 2 cột song song */}
        <div
          className={`grid grid-cols-2 lg:flex lg:flex-col gap-3 justify-between ${
            audiobook.isExpanded
              ? 'lg:col-span-5 xl:col-span-4'
              : 'lg:col-span-12 lg:grid lg:grid-cols-2'
          }`}
        >
          {/* Nhạc nền thư giãn: Mobile bên phải (order-2), Desktop bên trên (lg:order-1) */}
          <div className="order-2 lg:order-1">
            <AmbientMusicControl />
          </div>

          {/* Danh sách chương: Mobile bên trái (order-1), Desktop bên dưới (lg:order-2) */}
          <div className="order-1 lg:order-2">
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
        </div>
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
