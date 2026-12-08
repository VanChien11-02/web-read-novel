import React, { useEffect, useId, useRef, useState, memo } from 'react';
import {
  Play,
  Pause,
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

const transportButtonClass =
  'grid size-9 shrink-0 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors lg:size-7';
const inactiveButtonClass = `${transportButtonClass} text-[#5e5043] dark:text-[#b7c7de]`;
const activeButtonClass = `${transportButtonClass} bg-[#b94a24]/15 text-[#994015] dark:bg-[#d9ef68]/20 dark:text-[#d9ef68]`;

function formatTime(seconds) {
  const elapsed = Math.floor(seconds);
  return `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}`;
}

const AmbientMusicControl = memo(function AmbientMusicControl() {
  const {
    isPlaying,
    currentTime,
    durationSeconds,
    playbackError,
    playlist,
    currentSong,
    currentSongIndex,
    totalSongs,
    playMode,
    isRepeat,
    isShuffle,
    volume,
    isMuted,
    togglePlay,
    seek,
    nextSong,
    prevSong,
    selectSong,
    toggleRepeat,
    toggleShuffle,
    changeVolume,
    toggleMute,
  } = useAmbientAudio();

  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const menuRef = useRef(null);
  const playlistButtonRef = useRef(null);
  const playlistId = useId();
  const playLabel = isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền';
  const effectiveVolume = isMuted ? 0 : volume;
  const muteLabel = effectiveVolume === 0 ? 'Bật âm lượng nhạc nền' : 'Tắt tiếng nhạc nền';
  const progress = 100 * currentTime / durationSeconds;
  const elapsedLabel = formatTime(currentTime);
  const durationLabel = formatTime(durationSeconds);

  useEffect(() => {
    if (!showPlaylistMenu) return undefined;

    const handleClickOutside = (event) => {
      if (!menuRef.current?.contains(event.target)) setShowPlaylistMenu(false);
    };

    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, [showPlaylistMenu]);

  const closePlaylist = () => {
    setShowPlaylistMenu(false);
    playlistButtonRef.current?.focus();
  };

  const seekControl = (
    <div className="space-y-1">
      <input
        type="range"
        min={0}
        max={durationSeconds}
        step={0.1}
        value={currentTime}
        onChange={(event) => seek(event.target.valueAsNumber)}
        aria-label="Tiến trình nhạc nền"
        aria-valuetext={`${elapsedLabel} / ${durationLabel}`}
        disabled={playbackError}
        className="theme-range block h-1.5 w-full disabled:cursor-not-allowed disabled:opacity-50"
        style={{
          background: `linear-gradient(to right, var(--slider-fill) ${progress}%, rgba(140,140,140,0.22) ${progress}%)`,
        }}
      />
      <div className="flex justify-between font-mono text-[11px] text-[#736557] dark:text-[#8fa3bf]">
        <span>{elapsedLabel}</span>
        <span>{durationLabel}</span>
      </div>
    </div>
  );

  return (
    <section
      aria-label="Trình phát nhạc nền thư giãn"
      className="relative w-full min-w-0 surface-card space-y-1.5 rounded-2xl p-2 sm:space-y-2 sm:px-3.5 sm:py-3 lg:flex lg:w-auto lg:items-center lg:gap-2 lg:space-y-0 lg:rounded-full lg:p-1 lg:pl-2"
    >
      <div className="flex min-w-0 items-center justify-between gap-3 lg:gap-1.5">
        <div className="flex min-w-0 items-center gap-2">
          <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#b94a24]/10 text-[#994015] dark:bg-[#d9ef68]/15 dark:text-[#d9ef68] lg:size-7 lg:rounded-full">
            <Music2 className="size-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#994015] dark:text-[#d9ef68] lg:hidden">
              Nhạc nền thư giãn
            </p>
            <h3 title={currentSong.title} className="truncate font-serif text-base leading-snug text-[#231b15] dark:text-[#f1f5f9] lg:w-28 lg:font-sans lg:text-xs lg:font-semibold xl:w-36">
              {currentSong.title}
            </h3>
          </div>
        </div>

        <div
          ref={menuRef}
          className="shrink-0"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && showPlaylistMenu) closePlaylist();
          }}
        >
          <button
            ref={playlistButtonRef}
            type="button"
            onClick={() => setShowPlaylistMenu((prev) => !prev)}
            aria-label="Danh sách nhạc nền"
            aria-expanded={showPlaylistMenu}
            aria-controls={showPlaylistMenu ? playlistId : undefined}
            title="Danh sách nhạc nền"
            className="inline-flex h-9 items-center gap-1.5 rounded-full surface-pill px-3 hover:opacity-85 transition-opacity lg:h-8 lg:gap-1 lg:px-2"
          >
            <ListMusic className="size-4" />
            <span className="font-mono text-[11px]">{currentSongIndex + 1}/{totalSongs}</span>
          </button>

          {showPlaylistMenu && (
            <div
              id={playlistId}
              className="absolute right-0 bottom-full mb-2 z-50 w-full max-w-[19rem] max-h-64 overflow-y-auto custom-scroll surface-card rounded-2xl shadow-2xl p-2 animate-fade-in"
            >
              <div className="mb-1 flex items-center justify-between border-b border-[#dfd3be] px-2.5 py-1.5 dark:border-white/10">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#231b15] dark:text-[#f1f5f9]">
                  <Music2 className="size-3.5 text-[#994015] dark:text-[#d9ef68]" />
                  Nhạc nền ({totalSongs} bản)
                </p>
                <span className="rounded-full surface-pill px-2 py-0.5 text-[10px] font-semibold">
                  {MODE_LABELS[playMode]}
                </span>
              </div>
              <div className="hidden px-2.5 py-2 lg:block">{seekControl}</div>

              {playlist.map((song, index) => {
                const isSelected = currentSongIndex === index;
                return (
                  <button
                    key={song.id}
                    type="button"
                    aria-current={isSelected ? 'true' : undefined}
                    onClick={() => {
                      selectSong(index);
                      closePlaylist();
                    }}
                    className={'my-0.5 flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ' + (
                      isSelected
                        ? 'bg-[#b94a24]/15 font-semibold text-[#994015] dark:bg-[#d9ef68]/20 dark:text-[#d9ef68]'
                        : 'text-[#231b15] hover:bg-black/5 dark:text-[#e2e8f0] dark:hover:bg-white/5'
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="w-4 shrink-0 font-mono text-[10px] opacity-60">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate">{song.title}</span>
                        <span className="text-[9px] opacity-65">{song.genre}</span>
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <span className="font-mono text-[10px] opacity-60">{durationLabel}</span>
                      {isSelected && <Check className="size-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="lg:hidden">{seekControl}</div>

      <div className="flex flex-wrap items-center justify-between gap-x-1 border-t border-[#dfd3be]/80 pt-1 dark:border-white/10 lg:flex-nowrap lg:border-0 lg:pt-0">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={toggleShuffle}
            aria-pressed={isShuffle}
            aria-label="Phát ngẫu nhiên"
            title="Phát ngẫu nhiên"
            className={isShuffle ? activeButtonClass : inactiveButtonClass}
          >
            <Shuffle className="size-4" />
          </button>
          <button
            type="button"
            onClick={prevSong}
            title="Bài nhạc trước"
            aria-label="Bài nhạc trước"
            className={inactiveButtonClass}
          >
            <SkipBack className="size-4" />
          </button>
          <button
            type="button"
            onClick={togglePlay}
            title={playLabel}
            aria-label={playLabel}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-[#b94a24] text-white shadow-sm transition hover:bg-[#a23e1c] active:scale-95 dark:bg-[#d9ef68] dark:text-[#0b1526] dark:hover:bg-[#cbe352] lg:size-8"
          >
            {isPlaying ? <Pause className="size-4 fill-current" /> : <Play className="ml-0.5 size-4 fill-current" />}
          </button>
          <button
            type="button"
            onClick={nextSong}
            title="Bài nhạc sau"
            aria-label="Bài nhạc sau"
            className={inactiveButtonClass}
          >
            <SkipForward className="size-4" />
          </button>
          <button
            type="button"
            onClick={toggleRepeat}
            aria-pressed={isRepeat}
            aria-label="Lặp lại bài hiện tại"
            title="Lặp lại bài hiện tại"
            className={isRepeat ? activeButtonClass : inactiveButtonClass}
          >
            <Repeat1 className="size-4" />
          </button>
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muteLabel}
            title={muteLabel}
            className={inactiveButtonClass}
          >
            {effectiveVolume === 0 ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={effectiveVolume}
            onChange={(event) => changeVolume(event.target.valueAsNumber)}
            aria-label="Âm lượng nhạc nền"
            aria-valuetext={`${Math.round(effectiveVolume * 100)}%`}
            className="theme-range h-1.5 w-7 bg-[#dfd3be] dark:bg-[#233552] min-[375px]:w-12 sm:w-16 lg:mr-2 lg:w-12"
          />
        </div>
      </div>
      {playbackError && (
        <p role="status" className="text-xs text-[#994015] dark:text-[#d9ef68] lg:absolute lg:bottom-full lg:right-0 lg:mb-2 lg:whitespace-nowrap lg:rounded-lg lg:border lg:border-[#dfd3be] lg:bg-[#faf6ee] lg:px-3 lg:py-2 dark:lg:border-white/10 dark:lg:bg-[#132034]">
          Không thể phát nhạc nền. Hãy thử lại.
        </p>
      )}
    </section>
  );
});

export default AmbientMusicControl;
