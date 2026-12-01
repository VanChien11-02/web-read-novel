import React from 'react';
import { Play, Pause, RotateCcw, RotateCw, ChevronUp } from 'lucide-react';
import BookCoverArt from '../bookshelf/BookCoverArt';

/**
 * Thanh mini player thu gọn cố định ở cạnh dưới màn hình
 * Giúp người dùng tiếp tục làm việc, tìm kiếm sách mà không bị chiếm không gian
 */
export default function MiniAudioBar({ book, audiobook }) {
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
      <div className="glass-panel rounded-full px-3.5 md:px-4 py-2 md:py-2.5 shadow-xl border border-white/80 dark:border-white/15 flex items-center justify-between gap-2 md:gap-3">
        {/* Phần bên trái: Bìa thumbnail + Tiêu đề sách & Chương */}
        <div
          onClick={toggleExpand}
          className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0 group"
          title="Nhấn để mở rộng trình phát audio"
        >
          <div className="w-8 h-8 rounded-md overflow-hidden shadow-xs border border-black/10 flex-shrink-0">
            <BookCoverArt book={book} isSpine={true} />
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-stone-900 dark:text-stone-100 truncate group-hover:text-emerald-600 transition-colors">
              {book.title}
            </span>
            <span className="text-[10px] text-stone-500 dark:text-stone-400 font-sans truncate">
              {currentChapter?.title || `Chương ${currentChapterIndex + 1}`} · {formattedCurrentTime} / {formattedDuration}
            </span>
          </div>
        </div>

        {/* Cụm điều khiển ở giữa: Lùi 15s, Play/Pause, Tiến 15s */}
        <div className="flex items-center gap-1 md:gap-1.5 flex-shrink-0">
          <button
            onClick={() => seekRelative(-15)}
            title="Lùi 15 giây"
            className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={togglePlay}
            title={isPlaying ? 'Tạm dừng giọng đọc' : 'Phát giọng đọc'}
            className="w-9 h-9 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-md active:scale-95 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-white" />
            ) : (
              <Play className="w-4 h-4 fill-white ml-0.5" />
            )}
          </button>

          <button
            onClick={() => seekRelative(15)}
            title="Tiến 15 giây"
            className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* Nút mở rộng sang dạng đầy đủ */}
        <button
          onClick={toggleExpand}
          title="Mở rộng trình phát đầy đủ"
          className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex-shrink-0"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>

      {/* Thanh tiến trình siêu mỏng ở đáy pill mini bar */}
      <div className="w-[85%] mx-auto h-1 bg-stone-300 dark:bg-stone-700 rounded-full overflow-hidden -mt-1">
        <div
          className="h-full bg-emerald-500 rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}
