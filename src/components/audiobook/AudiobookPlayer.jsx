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
  Headphones,
  ListFilter,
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
 * Trình phát Audio Đọc Truyện chính (Audiobook Player)
 * Tối ưu Mobile touch targets & hiệu năng mượt mà.
 */
export default function AudiobookPlayer({ audiobook }) {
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
    selectChapter,
    changeRate,
    changeVolume,
    toggleMute,
    setSleepTimer,
    toggleAutoNext,
    toggleExpand,
  } = audiobook;

  const [showChaptersMenu, setShowChaptersMenu] = useState(false);
  const [showSleepMenu, setShowSleepMenu] = useState(false);
  const chapterMenuRef = useRef(null);
  const sleepMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (chapterMenuRef.current && !chapterMenuRef.current.contains(e.target)) {
        setShowChaptersMenu(false);
      }
      if (sleepMenuRef.current && !sleepMenuRef.current.contains(e.target)) {
        setShowSleepMenu(false);
      }
    };
    if (showChaptersMenu || showSleepMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showChaptersMenu, showSleepMenu]);

  const formatSleepCountdown = (secs) => {
    if (!secs) return '';
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-3 md:px-6 my-1.5 md:my-2 z-20">
      <div className="glass-panel rounded-2xl md:rounded-3xl p-3.5 md:p-5 shadow-md md:shadow-lg border border-white/70 dark:border-white/10 transition-colors duration-300">
        {/* ================= HÀNG HEADER CỦA AUDIOBOOK ================= */}
        <div className="flex items-center justify-between gap-2 mb-2.5 md:mb-3 text-xs">
          <div ref={chapterMenuRef} className="relative min-w-0">
            <button
              onClick={() => setShowChaptersMenu((prev) => !prev)}
              className="flex items-center gap-1.5 px-2.5 md:px-3 py-1 rounded-full bg-emerald-500/15 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-medium hover:bg-emerald-500/25 transition-colors max-w-full"
              title="Danh sách chương"
            >
              <Headphones className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="font-semibold truncate max-w-[155px] sm:max-w-[230px] md:max-w-[280px]">
                {currentChapter?.title || `Chương ${currentChapterIndex + 1}`}
              </span>
              <span className="opacity-70 text-[10px] flex-shrink-0">
                ({currentChapterIndex + 1}/{chapters.length})
              </span>
              <ListFilter className="w-3 h-3 ml-0.5 opacity-60 flex-shrink-0" />
            </button>

            {showChaptersMenu && (
              <div className="absolute top-9 left-0 z-40 w-[min(18rem,calc(100vw-2.5rem))] max-h-60 overflow-y-auto custom-scroll bg-[#faf7f0] dark:bg-[#1a2333] rounded-xl shadow-2xl border border-stone-300/80 dark:border-white/10 p-2 text-stone-800 dark:text-stone-200 animate-fade-in">
                <div className="text-[10px] uppercase font-bold tracking-wider text-stone-500 px-2 py-1">
                  Chọn chương đọc ({chapters.length} chương)
                </div>
                {chapters.map((ch, idx) => (
                  <button
                    key={ch.id || idx}
                    onClick={() => {
                      selectChapter(idx);
                      setShowChaptersMenu(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                      currentChapterIndex === idx
                        ? 'bg-emerald-600 text-white font-semibold'
                        : 'hover:bg-stone-200/60 dark:hover:bg-white/5'
                    }`}
                  >
                    <span className="truncate pr-2">{ch.title}</span>
                    <span className="text-[10px] opacity-75 flex-shrink-0">{ch.duration}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            {sleepTimerMinutes && (
              <span className="flex items-center gap-1 text-[11px] font-mono text-amber-600 dark:text-amber-400 bg-amber-100/70 dark:bg-amber-950/40 px-2 py-0.5 rounded-full">
                <Clock className="w-3 h-3" />
                {formatSleepCountdown(sleepTimerSecondsRemaining)}
              </span>
            )}

            <button
              onClick={toggleExpand}
              title="Thu gọn thành thanh audio nhỏ ở cạnh dưới"
              className="p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center rounded-full text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ================= 2. THANH TIẾN TRÌNH AUDIO ================= */}
        <div className="space-y-1 mb-2.5 md:mb-3">
          <div className="relative flex items-center">
            <input
              type="range"
              min={0}
              max={durationSeconds}
              step={1}
              value={currentTime}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Thanh tiến trình audio"
              className="w-full h-2 md:h-1.5 bg-stone-300 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus:outline-none"
              style={{
                background: `linear-gradient(to right, #059669 ${progressPercent}%, rgba(150,150,150,0.3) ${progressPercent}%)`,
              }}
            />
          </div>

          <div className="flex justify-between items-center text-[10px] md:text-xs font-mono text-stone-500 dark:text-stone-400 px-0.5">
            <span>{formattedCurrentTime}</span>
            <span>{formattedDuration}</span>
          </div>
        </div>

        {/* ================= 3. NÚT ĐIỀU KHIỂN PHÁT / DỪNG, LÙI 15S, TIẾN 15S ================= */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-4 md:gap-5 mb-3 md:mb-4">
          <button
            onClick={prevChapter}
            disabled={currentChapterIndex === 0}
            title="Chương trước"
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <SkipBack className="w-4 h-4 md:w-5 md:h-5" />
          </button>

          <button
            onClick={() => seekRelative(-15)}
            title="Lùi 15 giây"
            className="flex items-center justify-center relative p-2 min-w-[42px] min-h-[42px] rounded-full text-stone-700 dark:text-stone-200 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <RotateCcw className="w-5 h-5 md:w-6 md:h-6" />
            <span className="absolute text-[8px] font-bold font-mono top-[14px] md:top-[15px]">
              15
            </span>
          </button>

          <button
            onClick={togglePlay}
            title={isPlaying ? 'Tạm dừng giọng đọc' : 'Phát giọng đọc'}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30 hover:scale-105 active:scale-95 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 md:w-7 md:h-7 fill-white" />
            ) : (
              <Play className="w-6 h-6 md:w-7 md:h-7 fill-white ml-0.5" />
            )}
          </button>

          <button
            onClick={() => seekRelative(15)}
            title="Tiến 15 giây"
            className="flex items-center justify-center relative p-2 min-w-[42px] min-h-[42px] rounded-full text-stone-700 dark:text-stone-200 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <RotateCw className="w-5 h-5 md:w-6 md:h-6" />
            <span className="absolute text-[8px] font-bold font-mono top-[14px] md:top-[15px]">
              15
            </span>
          </button>

          <button
            onClick={nextChapter}
            disabled={currentChapterIndex === chapters.length - 1}
            title="Chương kế tiếp"
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <SkipForward className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>

        {/* ================= 4. TỐC ĐỘ ĐỌC, ÂM LƯỢNG & TÙY CHỌN NÂNG CAO ================= */}
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2.5 md:gap-3 pt-2.5 md:pt-3 border-t border-stone-200/80 dark:border-white/10 text-xs text-stone-600 dark:text-stone-300">
          {/* Tốc độ đọc 0.75x - 2x */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-semibold text-stone-500 uppercase mr-0.5 hidden sm:inline">
              Tốc độ:
            </span>
            <div className="flex items-center bg-black/5 dark:bg-white/5 rounded-lg p-0.5">
              {SPEED_OPTIONS.map((rate) => (
                <button
                  key={rate}
                  onClick={() => changeRate(rate)}
                  className={`px-1.5 py-0.5 rounded text-[11px] font-mono transition-colors ${
                    playbackRate === rate
                      ? 'bg-emerald-600 text-white font-bold shadow-xs'
                      : 'hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>

          {/* Điều chỉnh âm lượng */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleMute}
              title={isMuted ? 'Bật âm lượng' : 'Tắt tiếng'}
              className="p-1 text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white"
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
              className="w-16 md:w-20 h-1.5 bg-stone-300 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
          </div>

          {/* Hẹn giờ tắt (Sleep Timer) & Tự chuyển chương */}
          <div className="flex items-center gap-1.5 md:gap-2 relative">
            <div ref={sleepMenuRef} className="relative">
              <button
                onClick={() => setShowSleepMenu((prev) => !prev)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors ${
                  sleepTimerMinutes
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                    : 'border-stone-300 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
                title="Hẹn giờ tắt giọng đọc"
              >
                <Clock className="w-3 h-3" />
                <span>{sleepTimerMinutes ? `${sleepTimerMinutes}p` : 'Hẹn giờ'}</span>
              </button>

              {showSleepMenu && (
                <div className="absolute right-0 bottom-8 z-40 w-36 bg-[#faf7f0] dark:bg-[#1a2333] rounded-xl shadow-xl border border-stone-300 dark:border-white/10 p-1.5 text-xs text-stone-800 dark:text-stone-200 animate-fade-in">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400 px-2 py-1">
                    Hẹn giờ tắt
                  </div>
                  {SLEEP_OPTIONS.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => {
                        setSleepTimer(opt.value);
                        setShowSleepMenu(false);
                      }}
                      className={`w-full text-left px-2 py-1.5 rounded-md text-xs flex items-center justify-between transition-colors ${
                        sleepTimerMinutes === opt.value
                          ? 'bg-emerald-600 text-white font-bold'
                          : 'hover:bg-stone-200/60 dark:hover:bg-white/5'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {sleepTimerMinutes === opt.value && <Check className="w-3 h-3" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={toggleAutoNext}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors ${
                autoNext
                  ? 'border-emerald-500/70 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300'
                  : 'border-stone-300 dark:border-white/10 text-stone-400'
              }`}
              title="Tự động phát chương tiếp theo khi kết thúc"
            >
              Tự chuyển: {autoNext ? 'Bật' : 'Tắt'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
