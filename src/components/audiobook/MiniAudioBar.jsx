import React from 'react';
import { Play, Pause, RotateCcw, RotateCw, ChevronUp } from 'lucide-react';
import BookCoverArt from '../bookshelf/BookCoverArt';

/**
 * Thanh mini player thu gọn cố định ở cạnh dưới màn hình
 */
export default function MiniAudioBar({ book, audiobook }) {
  if (!book) return null;

  const {
    currentChapter,
    currentChapterIndex,
    isPlaying,
    formattedCurrentTime,
    formattedDuration,
    progressPercent,
    togglePlay,
    seekRelative,
    toggleExpand,
  } = audiobook;

  return (
    <div className="fixed bottom-3 md:bottom-4 inset-x-3 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[620px] z-40 animate-fade-in">
      <div className="surface-card rounded-full px-3.5 md:px-4 py-2 md:py-2.5 shadow-2xl flex items-center justify-between gap-2 md:gap-3">
        <div
          onClick={toggleExpand}
          className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0 group"
          title="Nhấn để mở rộng trình phát audio"
        >
          <div className="w-8 h-10 rounded overflow-hidden shadow-xs border border-black/10 flex-shrink-0">
            <BookCoverArt book={book} />
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-[#231b15] dark:text-[#f1f5f9] truncate group-hover:text-[#b94a24] dark:group-hover:text-[#d9ef68] transition-colors">
              {book.title}
            </span>
            <span className="text-[10px] text-[#736557] dark:text-[#8fa3bf] font-sans truncate">
              {currentChapter?.title || `Chương ${currentChapterIndex + 1}`} · {formattedCurrentTime} / {formattedDuration}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 md:gap-1.5 flex-shrink-0">
          <button
            type="button"
            onClick={() => seekRelative(-15)}
            title="Lùi 15 giây"
            aria-label="Lùi 15 giây"
            className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-[#5e5043] dark:text-[#b7c7de] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            title={isPlaying ? 'Tạm dừng giọng đọc' : 'Phát giọng đọc'}
            aria-label={isPlaying ? 'Tạm dừng giọng đọc' : 'Phát giọng đọc'}
            className="w-9 h-9 rounded-full bg-[#b94a24] hover:bg-[#a23e1c] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] text-white dark:text-[#0b1526] flex items-center justify-center shadow-md active:scale-95 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => seekRelative(15)}
            title="Tiến 15 giây"
            aria-label="Tiến 15 giây"
            className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-[#5e5043] dark:text-[#b7c7de] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={toggleExpand}
          title="Mở rộng trình phát đầy đủ"
          aria-label="Mở rộng trình phát audio"
          className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-[#5e5043] dark:text-[#b7c7de] hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex-shrink-0"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>

      <div className="w-[85%] mx-auto h-1 bg-[#dfd3be] dark:bg-[#233552] rounded-full overflow-hidden -mt-1">
        <div
          className="h-full bg-[#b94a24] dark:bg-[#d9ef68] rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}
