import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Clock,
  ChevronDown,
  ChevronRight,
  Check,
} from 'lucide-react';

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2];
const SLEEP_OPTIONS = [
  { label: 'Tắt', value: null },
  { label: '15 phút', value: 15 },
  { label: '30 phút', value: 30 },
  { label: '45 phút', value: 45 },
  { label: '60 phút', value: 60 },
];

/**
 * Trình phát Audio Đọc Truyện chính (Audiobook Player) theo giao diện mới:
 * - Desktop: Card rộng bên dưới kệ sách (ĐANG NGHE / X TRÊN Y, thanh tiến trình, Tốc độ, Âm lượng, Tua 15s, Play/Pause, Hẹn giờ tắt, Thu gọn)
 * - Mobile: Gộp thông tin sách + nút "Đọc thử ›" ở phần trên của card và cụm audio ở phần dưới
 */
export default function AudiobookPlayer({ book, audiobook, onOpenReader }) {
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
  } = audiobook;

  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [showSleepMenu, setShowSleepMenu] = useState(false);
  const speedMenuRef = useRef(null);
  const sleepMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (speedMenuRef.current && !speedMenuRef.current.contains(e.target)) {
        setShowSpeedMenu(false);
      }
      if (sleepMenuRef.current && !sleepMenuRef.current.contains(e.target)) {
        setShowSleepMenu(false);
      }
    };
    if (showSpeedMenu || showSleepMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showSpeedMenu, showSleepMenu]);

  const formatSleepCountdown = (secs) => {
    if (!secs) return '';
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  if (!book) {
    return (
      <div className="surface-card rounded-3xl p-6 text-center text-xs text-[#736557] dark:text-[#8fa3bf]">
        Chọn một cuốn sách trên kệ để bắt đầu nghe truyện.
      </div>
    );
  }

  return (
    <div className="surface-card rounded-3xl p-5 md:p-6 flex flex-col justify-between">
      {/* ================= PHẦN THÔNG TIN SÁCH TRÊN MOBILE ================= */}
      <div className="lg:hidden pb-4 mb-4 border-b border-[#dfd3be] dark:border-white/10">
        <h2 className="font-serif text-2xl leading-snug text-[#231b15] dark:text-[#f1f5f9]">
          {book.title}
        </h2>
        <div className="mt-2 flex items-center justify-between gap-2 text-xs">
          <span className="text-[#736557] dark:text-[#8fa3bf]">
            {book.author} · {book.year} · {book.chaptersCount || chapters.length} chương
          </span>
          <button
            type="button"
            onClick={onOpenReader}
            className="inline-flex items-center gap-0.5 font-semibold text-[#b94a24] dark:text-[#d9ef68] flex-shrink-0"
          >
            <span>Đọc thử</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ================= HEADER AUDIO PLAYER ================= */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#b94a24] dark:text-[#d9ef68]">
            ĐANG NGHE / {String(currentChapterIndex + 1).padStart(2, '0')} TRÊN {chapters.length}
          </div>
          <h3 className="font-serif text-xl md:text-[22px] text-[#231b15] dark:text-[#f1f5f9] mt-1 truncate">
            {currentChapter?.title || `Chương ${currentChapterIndex + 1}`}
          </h3>
          <p className="hidden lg:block font-sans text-xs text-[#736557] dark:text-[#8fa3bf] mt-0.5 truncate">
            {book.title}
          </p>
        </div>

        {/* Nút thu gọn xuống Mini Audio Bar */}
        <button
          type="button"
          onClick={toggleExpand}
          title="Thu gọn thành thanh audio nhỏ ở cạnh dưới"
          aria-label="Thu gọn trình phát audio"
          className="p-1.5 rounded-full surface-pill hover:opacity-85 transition-opacity flex-shrink-0"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* ================= THANH TIẾN TRÌNH AUDIO ================= */}
      <div className="mt-4 mb-3 space-y-1.5">
        <input
          type="range"
          min={0}
          max={durationSeconds}
          step={1}
          value={currentTime}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Thanh tiến trình audio"
          className="theme-range w-full h-1.5 bg-[#dfd3be] dark:bg-[#233552] focus:outline-none"
          style={{
            background: `linear-gradient(to right, var(--slider-fill, #b94a24) ${progressPercent}%, rgba(140,140,140,0.22) ${progressPercent}%)`,
          }}
        />
        <div className="flex items-center justify-between text-[11px] font-mono text-[#736557] dark:text-[#8fa3bf]">
          <span>{formattedCurrentTime}</span>
          <span>{formattedDuration}</span>
        </div>
      </div>

      {/* ================= CỤM ĐIỀU KHIỂN CHÍNH ================= */}
      {/* Desktop: 1 hàng [Tốc độ + Âm lượng] | [Prev -15 Play +15 Next] | [Hẹn giờ tắt] */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pt-1">
        {/* Trái (Desktop): Tốc độ + Âm lượng */}
        <div className="hidden lg:flex items-center gap-3">
          <div ref={speedMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setShowSpeedMenu((prev) => !prev)}
              className="px-3.5 py-2 rounded-xl surface-pill text-xs font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
              title="Chọn tốc độ đọc"
            >
              <span className="font-mono">{playbackRate}×</span>
              <span>Tốc độ</span>
            </button>

            {showSpeedMenu && (
              <div className="absolute left-0 bottom-11 z-40 w-32 rounded-xl surface-card p-1.5 shadow-2xl animate-fade-in">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#857566] dark:text-[#7c90ad] px-2 py-1">
                  Tốc độ đọc
                </div>
                {SPEED_OPTIONS.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => {
                      changeRate(rate);
                      setShowSpeedMenu(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-mono flex items-center justify-between transition-colors ${
                      playbackRate === rate
                        ? 'bg-[#b94a24] text-white dark:bg-[#d9ef68] dark:text-[#0b1526] font-bold'
                        : 'text-[#231b15] dark:text-[#e2e8f0] hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{rate}×</span>
                    {playbackRate === rate && <Check className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Âm lượng giọng đọc */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted || volume === 0 ? 'Bật âm lượng giọng đọc' : 'Tắt tiếng giọng đọc'}
              title={isMuted || volume === 0 ? 'Bật âm lượng' : 'Tắt tiếng'}
              className="p-1 text-[#736557] dark:text-[#8fa3bf] hover:text-[#231b15] dark:hover:text-white transition-colors"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-rose-500" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => changeVolume(Number(e.target.value))}
              aria-label="Âm lượng giọng đọc"
              className="theme-range w-16 h-1 bg-[#dfd3be] dark:bg-[#233552]"
            />
          </div>
        </div>

        {/* Giữa: Chương trước, Lùi 15s, Play/Pause, Tiến 15s, Chương sau */}
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={prevChapter}
            disabled={currentChapterIndex === 0}
            title="Chương trước"
            aria-label="Chương trước"
            className="p-2 rounded-full text-[#5e5043] dark:text-[#b7c7de] hover:text-[#231b15] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <SkipBack className="w-4 h-4 md:w-5 md:h-5" />
          </button>

          <button
            type="button"
            onClick={() => seekRelative(-15)}
            title="Lùi 15 giây"
            aria-label="Lùi 15 giây"
            className="relative p-2 rounded-full text-[#231b15] dark:text-[#e2e8f0] hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center justify-center"
          >
            <RotateCcw className="w-5 h-5" />
            <span className="absolute text-[7px] font-bold font-mono top-[13px]">
              15
            </span>
          </button>

          <button
            type="button"
            onClick={togglePlay}
            title={isPlaying ? 'Tạm dừng giọng đọc' : 'Phát giọng đọc'}
            aria-label={isPlaying ? 'Tạm dừng giọng đọc' : 'Phát giọng đọc'}
            className="w-12 h-12 rounded-full bg-[#b94a24] hover:bg-[#a23e1c] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] text-white dark:text-[#0b1526] flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => seekRelative(15)}
            title="Tiến 15 giây"
            aria-label="Tiến 15 giây"
            className="relative p-2 rounded-full text-[#231b15] dark:text-[#e2e8f0] hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center justify-center"
          >
            <RotateCw className="w-5 h-5" />
            <span className="absolute text-[7px] font-bold font-mono top-[13px]">
              15
            </span>
          </button>

          <button
            type="button"
            onClick={nextChapter}
            disabled={currentChapterIndex === chapters.length - 1}
            title="Chương kế tiếp"
            aria-label="Chương kế tiếp"
            className="p-2 rounded-full text-[#5e5043] dark:text-[#b7c7de] hover:text-[#231b15] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <SkipForward className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>

        {/* Phải (Desktop): Hẹn giờ tắt */}
        <div ref={sleepMenuRef} className="hidden lg:block relative">
          <button
            type="button"
            onClick={() => setShowSleepMenu((prev) => !prev)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
              sleepTimerMinutes
                ? 'bg-[#b94a24]/15 text-[#b94a24] dark:bg-[#d9ef68]/20 dark:text-[#d9ef68] border border-[#b94a24]/30 dark:border-[#d9ef68]/30'
                : 'surface-pill hover:opacity-90'
            }`}
            title="Hẹn giờ tắt giọng đọc"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>
              {sleepTimerMinutes
                ? `Tắt sau ${formatSleepCountdown(sleepTimerSecondsRemaining)}`
                : 'Hẹn giờ tắt'}
            </span>
          </button>

          {showSleepMenu && (
            <div className="absolute right-0 bottom-11 z-40 w-36 rounded-xl surface-card p-1.5 shadow-2xl animate-fade-in">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#857566] dark:text-[#7c90ad] px-2 py-1">
                Hẹn giờ tắt
              </div>
              {SLEEP_OPTIONS.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    setSleepTimer(opt.value);
                    setShowSleepMenu(false);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                    sleepTimerMinutes === opt.value
                      ? 'bg-[#b94a24] text-white dark:bg-[#d9ef68] dark:text-[#0b1526] font-bold'
                      : 'text-[#231b15] dark:text-[#e2e8f0] hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <span>{opt.label}</span>
                  {sleepTimerMinutes === opt.value && <Check className="w-3 h-3" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Mobile Bottom Pills: [1× Tốc độ] + [Hẹn giờ tắt] + [Âm lượng] */}
        <div className="flex lg:hidden flex-col gap-2.5 pt-1">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                const idx = SPEED_OPTIONS.indexOf(playbackRate);
                const nextRate = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
                changeRate(nextRate);
              }}
              className="py-2.5 px-3 rounded-xl surface-pill text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
              title="Chạm để đổi tốc độ đọc"
            >
              <span className="font-mono">{playbackRate}×</span>
              <span>Tốc độ</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const values = [null, 15, 30, 45, 60];
                const idx = values.indexOf(sleepTimerMinutes);
                const nextVal = values[(idx + 1) % values.length];
                setSleepTimer(nextVal);
              }}
              className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform ${
                sleepTimerMinutes
                  ? 'bg-[#b94a24]/15 text-[#b94a24] dark:bg-[#d9ef68]/20 dark:text-[#d9ef68]'
                  : 'surface-pill'
              }`}
              title="Chạm để hẹn giờ tắt"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>
                {sleepTimerMinutes
                  ? `${sleepTimerMinutes}p (${formatSleepCountdown(sleepTimerSecondsRemaining)})`
                  : 'Hẹn giờ tắt'}
              </span>
            </button>
          </div>

          {/* Thanh âm lượng gọn trên Mobile */}
          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl surface-pill/60">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted || volume === 0 ? 'Bật âm lượng' : 'Tắt tiếng'}
              className="p-0.5 text-[#736557] dark:text-[#8fa3bf]"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-rose-500" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => changeVolume(Number(e.target.value))}
              aria-label="Âm lượng giọng đọc"
              className="theme-range flex-1 h-1.5 bg-[#dfd3be] dark:bg-[#233552]"
            />
            <span className="text-[10px] font-mono text-[#736557] dark:text-[#8fa3bf] w-8 text-right">
              {Math.round((isMuted ? 0 : volume) * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
