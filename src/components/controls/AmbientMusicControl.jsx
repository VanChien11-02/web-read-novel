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
 * Thẻ Nhạc nền thư giãn phụ (độc lập hoàn toàn với Audio đọc truyện):
 * - Giữ giao diện Card gọn đẹp như bản thiết kế (Icon nhạc + Tên + Công tắc)
 * - Tích hợp đầy đủ: Playlist 10 bài, Trước/Sau, Lặp lại 1 bài (Repeat1), Ngẫu nhiên (Shuffle), Tuần tự, Thanh âm lượng & Tắt tiếng.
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
      className="relative surface-card rounded-2xl p-4 flex flex-col justify-between gap-2.5"
    >
      {/* ================= DESKTOP HEADER + COMPACT CONTROLS ================= */}
      <div className="hidden lg:flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setShowPlaylistMenu((prev) => !prev)}
          className="flex items-center gap-3 min-w-0 text-left group"
          title="Nhấn để mở danh sách bài nhạc nền"
        >
          <div className="w-9 h-9 rounded-xl surface-pill flex items-center justify-center flex-shrink-0">
            <Music2
              className={`w-4 h-4 ${
                isMusicPlaying
                  ? 'text-[#b94a24] dark:text-[#d9ef68]'
                  : 'text-[#736557] dark:text-[#8fa3bf]'
              }`}
            />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-[#231b15] dark:text-[#f1f5f9] group-hover:text-[#b94a24] dark:group-hover:text-[#d9ef68] transition-colors">
              Nhạc nền thư giãn
            </div>
            <div className="text-[11px] text-[#736557] dark:text-[#8fa3bf] truncate">
              {currentSong?.title || 'Nắng qua ô cửa'} · {isMusicPlaying ? 'Đang phát' : 'Đang tắt'}
            </div>
          </div>
        </button>

        {/* Công tắc gạt Bật/Tắt nhạc nền */}
        <button
          type="button"
          onClick={onToggleMusic}
          title={isMusicPlaying ? 'Tắt nhạc nền thư giãn' : 'Bật nhạc nền thư giãn'}
          aria-label={isMusicPlaying ? 'Tắt nhạc nền thư giãn' : 'Bật nhạc nền thư giãn'}
          className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
            isMusicPlaying
              ? 'bg-[#b94a24] dark:bg-[#d9ef68]'
              : 'bg-[#d6c9b3] dark:bg-[#243754]'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full shadow-sm transition-transform duration-200 ${
              isMusicPlaying
                ? 'translate-x-4 bg-white dark:bg-[#0b1526]'
                : 'translate-x-0 bg-white dark:bg-[#cbd5e1]'
            }`}
          />
        </button>
      </div>

      {/* ================= MOBILE HEADER (THEO PDF) ================= */}
      <div className="flex lg:hidden flex-col justify-between gap-2">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowPlaylistMenu((prev) => !prev)}
            className="text-[#736557] dark:text-[#8fa3bf] hover:text-[#b94a24] dark:hover:text-[#d9ef68]"
            aria-label="Mở danh sách nhạc nền"
          >
            <Music2
              className={`w-4 h-4 ${
                isMusicPlaying ? 'text-[#b94a24] dark:text-[#d9ef68]' : ''
              }`}
            />
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            title={isMusicPlaying ? 'Tắt nhạc nền thư giãn' : 'Bật nhạc nền thư giãn'}
            aria-label={isMusicPlaying ? 'Tắt nhạc nền thư giãn' : 'Bật nhạc nền thư giãn'}
            className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
              isMusicPlaying
                ? 'bg-[#b94a24] dark:bg-[#d9ef68]'
                : 'bg-[#d6c9b3] dark:bg-[#243754]'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full shadow-sm transition-transform duration-200 ${
                isMusicPlaying
                  ? 'translate-x-4 bg-white dark:bg-[#0b1526]'
                  : 'translate-x-0 bg-white dark:bg-[#cbd5e1]'
              }`}
            />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowPlaylistMenu((prev) => !prev)}
          className="text-left min-w-0"
        >
          <div className="font-serif text-sm font-medium text-[#231b15] dark:text-[#f1f5f9] truncate">
            {currentSong?.title || 'Nắng qua ô cửa'}
          </div>
          <div className="text-[11px] text-[#736557] dark:text-[#8fa3bf] truncate">
            Nhạc nền thư giãn · {isMusicPlaying ? 'Bật' : 'Tắt'}
          </div>
        </button>
      </div>

      {/* ================= THANH ĐIỀU KHIỂN NHẠC NỀN GỌN (PLAYLIST, REPEAT, SHUFFLE, VOLUME) ================= */}
      <div className="pt-2 border-t border-[#dfd3be]/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setShowPlaylistMenu((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg surface-pill font-medium hover:opacity-90 transition-opacity"
            title="Chọn bài nhạc nền"
          >
            <ListMusic className="w-3 h-3" />
            <span className="font-mono text-[10px]">
              {currentSongIndex + 1}/{totalSongs}
            </span>
          </button>

          <button
            type="button"
            onClick={onPrevSong}
            title="Bài nhạc trước"
            aria-label="Bài nhạc trước"
            className="p-1 rounded-lg text-[#736557] dark:text-[#8fa3bf] hover:text-[#231b15] dark:hover:text-white"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onNextSong}
            title="Bài nhạc sau"
            aria-label="Bài nhạc sau"
            className="p-1 rounded-lg text-[#736557] dark:text-[#8fa3bf] hover:text-[#231b15] dark:hover:text-white"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={toggleRepeat}
            aria-pressed={isRepeat}
            aria-label="Chạy lại bài nhạc hiện tại"
            title={isRepeat ? 'Đang bật: Chạy lại 1 bài' : 'Chạy lại bài hiện tại'}
            className={`p-1 rounded-lg transition-colors ${
              isRepeat
                ? 'bg-[#b94a24]/15 text-[#b94a24] dark:bg-[#d9ef68]/20 dark:text-[#d9ef68]'
                : 'text-[#736557] dark:text-[#8fa3bf] hover:text-[#231b15] dark:hover:text-white'
            }`}
          >
            <Repeat1 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={toggleShuffle}
            aria-pressed={isShuffle}
            aria-label="Tự động chuyển bài ngẫu nhiên"
            title={isShuffle ? 'Đang bật: Chuyển bài ngẫu nhiên' : 'Chuyển bài ngẫu nhiên'}
            className={`p-1 rounded-lg transition-colors ${
              isShuffle
                ? 'bg-[#b94a24]/15 text-[#b94a24] dark:bg-[#d9ef68]/20 dark:text-[#d9ef68]'
                : 'text-[#736557] dark:text-[#8fa3bf] hover:text-[#231b15] dark:hover:text-white'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Âm lượng nhạc nền */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted || volume === 0 ? 'Bật âm lượng nhạc nền' : 'Tắt tiếng nhạc nền'}
            title={isMuted || volume === 0 ? 'Bật âm lượng nhạc nền' : 'Tắt tiếng nhạc nền'}
            className="p-0.5 text-[#736557] dark:text-[#8fa3bf] hover:text-[#231b15] dark:hover:text-white"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-3.5 h-3.5 text-rose-500" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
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
            className="theme-range w-12 sm:w-14 h-1 bg-[#dfd3be] dark:bg-[#233552]"
          />
        </div>
      </div>

      {/* ================= POPUP DANH SÁCH BÀI NHẠC NỀN ================= */}
      {showPlaylistMenu && (
        <div className="absolute right-0 bottom-full mb-2 z-50 w-[min(19rem,calc(100vw-2rem))] max-h-64 overflow-y-auto custom-scroll surface-card rounded-2xl shadow-2xl p-2 animate-fade-in">
          <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-[#dfd3be] dark:border-white/10 mb-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#231b15] dark:text-[#f1f5f9]">
              <Music2 className="w-3.5 h-3.5 text-[#b94a24] dark:text-[#d9ef68]" />
              <span>Nhạc nền ({totalSongs} bản)</span>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full surface-pill">
              {MODE_LABELS[playMode]}
            </span>
          </div>

          {ambientPlaylist.map((song, idx) => {
            const isSelected = currentSongIndex === idx;
            return (
              <button
                key={song.id || idx}
                type="button"
                onClick={() => {
                  onSelectSong(idx);
                  setShowPlaylistMenu(false);
                }}
                className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between transition-colors my-0.5 ${
                  isSelected
                    ? 'bg-[#b94a24]/15 text-[#b94a24] dark:bg-[#d9ef68]/20 dark:text-[#d9ef68] font-semibold'
                    : 'hover:bg-black/5 dark:hover:bg-white/5 text-[#231b15] dark:text-[#e2e8f0]'
                }`}
              >
                <div className="flex items-center gap-2 truncate pr-2">
                  <span className="text-[10px] font-mono opacity-60 w-4">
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
                  {isSelected && <Check className="w-3.5 h-3.5" />}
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
