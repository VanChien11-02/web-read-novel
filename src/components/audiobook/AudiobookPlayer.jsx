import React from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ChevronDown,
} from 'lucide-react';
import ChapterList from './ChapterList';

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2];
const SLEEP_OPTIONS = [15, 30, 45, 60];

const transportButtonClass =
  'relative size-9 shrink-0 grid place-items-center rounded-full text-[#5e5043] dark:text-[#b7c7de] hover:bg-black/5 dark:hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed';

function formatSleepCountdown(seconds) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
}

export default function AudiobookPlayer({ book, audiobook }) {
  if (!book) {
    return (
      <p className="surface-card rounded-3xl p-6 text-center text-xs text-[#736557] dark:text-[#8fa3bf]">
        Chọn một cuốn sách trên kệ để bắt đầu nghe truyện.
      </p>
    );
  }

  const {
    chapters,
    currentChapter,
    currentChapterIndex,
    isPlaying,
    currentTime,
    durationSeconds,
    formattedCurrentTime,
    formattedDuration,
    progressPercent,
    playbackRate,
    volume,
    isMuted,
    sleepTimerMinutes,
    sleepTimerSecondsRemaining,
    autoNext,
    togglePlay,
    seek,
    seekRelative,
    nextChapter,
    prevChapter,
    changeRate,
    changeVolume,
    toggleMute,
    setSleepTimer,
    toggleExpand,
    toggleAutoNext,
    selectChapter,
  } = audiobook;
  const playLabel = isPlaying ? 'Tạm dừng giọng đọc' : 'Phát giọng đọc';
  const muteLabel = isMuted || volume === 0 ? 'Bật âm lượng giọng đọc' : 'Tắt tiếng giọng đọc';

  return (
    <section
      aria-label="Trình phát sách nói"
      className="space-y-1.5 rounded-2xl border border-[#dfd3be] dark:border-white/10 bg-[#ebe0cc]/45 dark:bg-[#0b1526]/60 p-2.5 sm:space-y-2.5 sm:p-3"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#994015] dark:text-[#d9ef68]">
            Nghe truyện · Chương {String(currentChapterIndex + 1).padStart(2, '0')} / {chapters.length}
          </p>
          <h3 className="mt-1 font-serif text-base leading-snug text-[#231b15] dark:text-[#f1f5f9]">
            {currentChapter?.title || `Chương ${currentChapterIndex + 1}`}
          </h3>
        </div>
        <button
          type="button"
          onClick={toggleExpand}
          title="Thu gọn thành thanh audio nhỏ ở cạnh dưới"
          aria-label="Thu gọn trình phát audio"
          className="grid size-8 shrink-0 place-items-center rounded-full surface-pill hover:opacity-85 transition-opacity"
        >
          <ChevronDown className="size-4" />
        </button>
      </div>

      <div>
        <input
          type="range"
          min={0}
          max={durationSeconds}
          step={1}
          value={currentTime}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Thanh tiến trình audio"
          className="theme-range block h-1.5 w-full"
          style={{
            background: `linear-gradient(to right, var(--slider-fill) ${progressPercent}%, rgba(140,140,140,0.22) ${progressPercent}%)`,
          }}
        />
        <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#736557] dark:text-[#8fa3bf]">
          <span>{formattedCurrentTime}</span>
          <span>{formattedDuration}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 sm:gap-2.5">
        <button
          type="button"
          onClick={prevChapter}
          disabled={currentChapterIndex === 0}
          title="Chương trước"
          aria-label="Chương trước"
          className={transportButtonClass}
        >
          <SkipBack className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => seekRelative(-15)}
          title="Lùi 15 giây"
          aria-label="Lùi 15 giây"
          className={transportButtonClass}
        >
          <RotateCcw className="size-5" />
          <span className="absolute top-[13px] font-mono text-[7px] font-bold" aria-hidden="true">15</span>
        </button>
        <button
          type="button"
          onClick={togglePlay}
          title={playLabel}
          aria-label={playLabel}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-[#b94a24] text-white shadow-sm transition hover:bg-[#a23e1c] active:scale-95 dark:bg-[#d9ef68] dark:text-[#0b1526] dark:hover:bg-[#cbe352]"
        >
          {isPlaying ? <Pause className="size-4 fill-current" /> : <Play className="ml-0.5 size-4 fill-current" />}
        </button>
        <button
          type="button"
          onClick={() => seekRelative(15)}
          title="Tiến 15 giây"
          aria-label="Tiến 15 giây"
          className={transportButtonClass}
        >
          <RotateCw className="size-5" />
          <span className="absolute top-[13px] font-mono text-[7px] font-bold" aria-hidden="true">15</span>
        </button>
        <button
          type="button"
          onClick={nextChapter}
          disabled={currentChapterIndex === chapters.length - 1}
          title="Chương kế tiếp"
          aria-label="Chương kế tiếp"
          className={transportButtonClass}
        >
          <SkipForward className="size-4" />
        </button>
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-[#dfd3be] pt-1.5 dark:border-white/10 sm:pt-2">
        <ChapterList
          key={book.id}
          chapters={chapters}
          currentChapterIndex={currentChapterIndex}
          selectChapter={selectChapter}
        />

        <button
          type="button"
          role="switch"
          aria-label="Tự chuyển chương"
          aria-checked={autoNext}
          onClick={toggleAutoNext}
          className="inline-flex min-h-9 items-center gap-1 rounded-lg px-1 text-xs font-semibold text-[#5e5043] hover:bg-black/5 dark:text-[#b7c7de] dark:hover:bg-white/10"
        >
          Tự chuyển
          <span className={`rounded-md px-1.5 py-1 ${
            autoNext ? 'bg-[#b94a24] text-white dark:bg-[#d9ef68] dark:text-[#0b1526]' : 'surface-pill'
          }`}>
            {autoNext ? 'Bật' : 'Tắt'}
          </span>
        </button>
      </div>

      <details className="group text-xs text-[#5e5043] dark:text-[#b7c7de]">
        <summary className="flex min-h-8 cursor-pointer list-none items-center gap-2 font-semibold sm:min-h-0 sm:py-2 [&::-webkit-details-marker]:hidden">
          <ChevronDown className="size-4 shrink-0 group-open:rotate-180" aria-hidden="true" />
          Tùy chọn nghe
          {sleepTimerMinutes && (
            <span className="ml-auto font-mono text-[11px]">
              Tắt sau {formatSleepCountdown(sleepTimerSecondsRemaining ?? sleepTimerMinutes * 60)}
            </span>
          )}
        </summary>

        <div className="grid grid-cols-2 gap-3 pb-1">
          <label className="space-y-1">
            <span>Tốc độ đọc</span>
            <select
              value={playbackRate}
              onChange={(e) => changeRate(Number(e.target.value))}
              className="surface-pill block w-full rounded-lg px-2 py-1.5"
            >
              {SPEED_OPTIONS.map((rate) => <option key={rate} value={rate}>{rate}×</option>)}
            </select>
          </label>
          <label className="space-y-1">
            <span>Hẹn giờ tắt</span>
            <select
              value={sleepTimerMinutes ?? ''}
              onChange={(e) => setSleepTimer(e.target.value === '' ? null : Number(e.target.value))}
              className="surface-pill block w-full rounded-lg px-2 py-1.5"
            >
              <option value="">Tắt</option>
              {SLEEP_OPTIONS.map((minutes) => <option key={minutes} value={minutes}>{minutes} phút</option>)}
            </select>
          </label>

          <div className="col-span-2 flex items-center gap-2">
            <button type="button" onClick={toggleMute} aria-label={muteLabel} title={muteLabel} className="grid size-8 shrink-0 place-items-center rounded-full surface-pill">
              {isMuted || volume === 0 ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => changeVolume(Number(e.target.value))}
              aria-label="Âm lượng giọng đọc"
              className="theme-range h-1.5 min-w-0 flex-1 bg-[#dfd3be] dark:bg-[#233552]"
            />
            <span className="w-9 shrink-0 text-right font-mono">{Math.round((isMuted ? 0 : volume) * 100)}%</span>
          </div>
        </div>
      </details>
    </section>
  );
}
