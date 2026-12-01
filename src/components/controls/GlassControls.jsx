import React, { memo } from 'react';
import { Search, Sun, Moon, MessageSquareQuote } from 'lucide-react';
import AmbientMusicControl from './AmbientMusicControl';

/**
 * Thanh điều khiển tìm kiếm, góp ý, giao diện Sáng/Tối & Nhạc nền phụ.
 */
const GlassControls = memo(function GlassControls({
  searchQuery,
  onSearchChange,
  isDarkMode,
  onToggleDarkMode,
  onOpenFeedbackModal,
}) {
  return (
    <div className="w-full max-w-5xl mx-auto px-3 md:px-4 flex flex-col items-center gap-2 my-1.5 md:my-2 z-20">
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-2.5">
        {/* 1. Ô tìm kiếm "Tìm truyện..." */}
        <div className="relative flex items-center">
          <div className="absolute left-3.5 pointer-events-none text-stone-500 dark:text-stone-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm truyện..."
            className="w-40 sm:w-48 md:w-56 pl-9 md:pl-10 pr-3 md:pr-4 py-1.5 md:py-2 text-xs md:text-sm rounded-full glass-panel text-stone-800 dark:text-stone-100 placeholder-stone-500/80 dark:placeholder-stone-400/80 outline-none focus:ring-2 focus:ring-emerald-500/40 transition-shadow shadow-glass-pill"
          />
        </div>

        {/* 2. Nút Góp ý */}
        <button
          onClick={onOpenFeedbackModal}
          className="flex items-center gap-1.5 px-3.5 md:px-4 py-1.5 md:py-2 rounded-full glass-panel text-xs md:text-sm font-semibold text-stone-800 dark:text-stone-100 hover:scale-105 active:scale-95 transition-transform shadow-glass-pill hover:bg-white/60 dark:hover:bg-white/10"
          title="Gửi góp ý, phản hồi hoặc đề xuất thêm sách"
        >
          <MessageSquareQuote className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Góp ý</span>
        </button>

        {/* 3. Nút bật/tắt Dark Mode */}
        <button
          onClick={onToggleDarkMode}
          title={isDarkMode ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'}
          className="w-8 h-8 md:w-9 md:h-9 rounded-full glass-panel flex items-center justify-center text-stone-700 dark:text-stone-200 hover:scale-105 active:scale-95 transition-transform shadow-glass-pill hover:bg-white/60 dark:hover:bg-white/10"
        >
          {isDarkMode ? (
            <Moon className="w-4 h-4 text-cyan-300 fill-cyan-300/30" />
          ) : (
            <Sun className="w-4 h-4 text-amber-500" />
          )}
        </button>

        {/* 4. Nhạc nền thư giãn phụ (Playlist, Lặp lại / Ngẫu nhiên / Tuần tự, Âm lượng) */}
        <AmbientMusicControl />
      </div>
    </div>
  );
});

export default GlassControls;
