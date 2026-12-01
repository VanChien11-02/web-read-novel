import React, { useState, useRef, useEffect, memo } from 'react';
import {
  SkipBack,
  SkipForward,
  Music2,
  ListMusic,
  Check,
  Repeat1,
  Shuffle,
  Volume2,
  VolumeX,
} from 'lucide-react';
import useAmbientAudio from '../../hooks/useAmbientAudio';

const MODE_LABELS = {
  sequential: 'Tuần tự',
  repeat: 'Lặp lại 1 bài',
  shuffle: 'Ngẫu nhiên',
};

/**
 * Component Nhạc nền thư giãn phụ độc lập:
 * - Menu danh sách bài hát (Playlist Dropdown)
 * - Chuyển bài trước/sau
 * - Chế độ phát: Lặp lại bài hiện tại (Repeat1), Ngẫu nhiên (Shuffle), mặc định Tuần tự
 * - Thanh điều chỉnh âm lượng & Tắt tiếng độc lập với giọng đọc Audiobook
 */
const AmbientMusicControl = memo(function AmbientMusicControl() {
  const {
    isPlaying: isMusicPlaying,
    playlist: ambientPlaylist,
    currentSong,
    currentSongIndex,
    totalSongs,
    playMode,
    isRepeat,
    isShuffle,
    volume,
    isMuted,
    togglePlay: onToggleMusic,
    nextSong: onNextSong,
    prevSong: onPrevSong,
    selectSong: onSelectSong,
    toggleRepeat,
    toggleShuffle,
    changeVolume,
    toggleMute,
  } = useAmbientAudio();

  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowPlaylistMenu(false);
      }
    };
    if (showPlaylistMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showPlaylistMenu]);

  return (
    <div
      ref={menuRef}
      className="relative flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-2xl sm:rounded-full glass-panel text-xs text-stone-700 dark:text-stone-300 shadow-glass-pill"
    >
      {/* 1. Chọn bài hát từ Playlist Dropdown */}
      <button
        onClick={() => setShowPlaylistMenu((prev) => !prev)}
        className="flex items-center gap-1.5 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
        title="Danh sách bài nhạc nền thư giãn"
      >
        <Music2
          className={`w-3.5 h-3.5 flex-shrink-0 ${
            isMusicPlaying ? 'text-amber-500' : 'text-stone-400'
          }`}
        />
        <span className="text-[11px] font-sans font-semibold max-w-[105px] md:max-w-[135px] truncate">
          {currentSong?.title || 'Nắng qua ô cửa'}
        </span>
        <span className="text-[10px] text-stone-400 dark:text-stone-500 font-mono">
          ({currentSongIndex + 1}/{totalSongs})
        </span>
        <ListMusic className="w-3 h-3 text-stone-400 hover:text-amber-600 transition-colors" />
      </button>

      {/* 2. Cụm điều hướng bài & chế độ phát (Trước / Sau / Lặp lại / Ngẫu nhiên) */}
      <div className="flex items-center gap-0.5 border-l border-stone-300/80 dark:border-white/10 pl-1.5">
        <button
          onClick={onPrevSong}
          title="Bài nhạc trước"
          aria-label="Bài nhạc trước"
          className="p-1 rounded-full text-stone-500 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <SkipBack className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onNextSong}
          title="Bài nhạc sau"
          aria-label="Bài nhạc sau"
          className="p-1 rounded-full text-stone-500 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <SkipForward className="w-3.5 h-3.5" />
        </button>

        {/* Nút Chạy lại bài hiện tại (Repeat One) */}
        <button
          onClick={toggleRepeat}
          aria-pressed={isRepeat}
          aria-label="Chạy lại bài nhạc hiện tại"
          title={
            isRepeat
              ? 'Đang bật: Chạy lại bài hiện tại (Nhấn để chuyển sang tuần tự)'
              : 'Chạy lại bài hiện tại'
          }
          className={`p-1 rounded-full transition-colors ${
            isRepeat
              ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/40'
              : 'text-stone-500 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
          }`}
        >
          <Repeat1 className="w-3.5 h-3.5" />
        </button>

        {/* Nút Chuyển bài ngẫu nhiên (Shuffle) */}
        <button
          onClick={toggleShuffle}
          aria-pressed={isShuffle}
          aria-label="Tự động chuyển bài ngẫu nhiên"
          title={
            isShuffle
              ? 'Đang bật: Chuyển bài ngẫu nhiên (Nhấn để chuyển sang tuần tự)'
              : 'Tự động chuyển bài ngẫu nhiên'
          }
          className={`p-1 rounded-full transition-colors ${
            isShuffle
              ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/40'
              : 'text-stone-500 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
          }`}
        >
          <Shuffle className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3. Thanh điều chỉnh âm lượng nhạc nền */}
      <div className="flex items-center gap-1 border-l border-stone-300/80 dark:border-white/10 pl-1.5">
        <button
          onClick={toggleMute}
          title={isMuted || volume === 0 ? 'Bật âm lượng nhạc nền' : 'Tắt tiếng nhạc nền'}
          aria-label={isMuted || volume === 0 ? 'Bật âm lượng nhạc nền' : 'Tắt tiếng nhạc nền'}
          className="p-0.5 text-stone-500 hover:text-black dark:hover:text-white transition-colors"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="w-3.5 h-3.5 text-rose-500" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          )}
        </button>

        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={isMuted ? 0 : volume}
          onChange={(e) => changeVolume(Number(e.target.value))}
          aria-label="Âm lượng nhạc nền"
          title={`Âm lượng nhạc nền: ${Math.round((isMuted ? 0 : volume) * 100)}%`}
          className="w-14 sm:w-16 h-1.5 bg-stone-300 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
        />
      </div>

      {/* 4. Công tắc gạt Bật/Tắt nhạc nền */}
      <button
        onClick={onToggleMusic}
        title={isMusicPlaying ? 'Tắt nhạc nền thư giãn' : 'Bật nhạc nền thư giãn'}
        aria-label={isMusicPlaying ? 'Tắt nhạc nền thư giãn' : 'Bật nhạc nền thư giãn'}
        className={`relative inline-flex h-4 w-8 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ml-0.5 ${
          isMusicPlaying ? 'bg-amber-500' : 'bg-stone-300 dark:bg-stone-700'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-3 w-3 transform rounded-full bg-white shadow-sm ring-0 transition-transform duration-200 ease-in-out ${
            isMusicPlaying ? 'translate-x-4' : 'translate-x-0'
          }`}
        />
      </button>

      {/* ================= POPUP DANH SÁCH BÀI NHẠC NỀN ================= */}
      {showPlaylistMenu && (
        <div className="absolute right-0 bottom-11 z-50 w-[min(18rem,calc(100vw-2rem))] max-h-64 overflow-y-auto custom-scroll bg-[#faf7f0] dark:bg-[#1a2333] rounded-2xl shadow-2xl border border-stone-300/80 dark:border-white/15 p-2 text-stone-800 dark:text-stone-200 animate-fade-in">
          <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-stone-200 dark:border-white/10 mb-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-900 dark:text-stone-100">
              <Music2 className="w-3.5 h-3.5 text-amber-500" />
              <span>Nhạc nền ({totalSongs} bản)</span>
            </div>
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300">
              {MODE_LABELS[playMode]}
            </span>
          </div>

          {ambientPlaylist.map((song, idx) => {
            const isSelected = currentSongIndex === idx;
            return (
              <button
                key={song.id || idx}
                onClick={() => {
                  onSelectSong(idx);
                  setShowPlaylistMenu(false);
                }}
                className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between transition-colors my-0.5 ${
                  isSelected
                    ? 'bg-amber-500/20 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 font-semibold border border-amber-400/40'
                    : 'hover:bg-stone-200/60 dark:hover:bg-white/5 text-stone-700 dark:text-stone-300'
                }`}
              >
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="text-[10px] font-mono text-stone-400 w-4">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex flex-col truncate">
                    <span className="truncate">{song.title}</span>
                    <span className="text-[9px] opacity-65 uppercase font-sans">
                      {song.genre}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="text-[10px] font-mono opacity-60">{song.duration}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
});

export default AmbientMusicControl;
