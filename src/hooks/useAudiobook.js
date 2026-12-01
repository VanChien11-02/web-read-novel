import { useState, useEffect, useRef, useCallback, useMemo } from 'react';

/**
 * Hook chuyên biệt quản lý Trình phát Audio Đọc Truyện (Audiobook Player)
 * Độc lập hoàn toàn với Nhạc nền (Ambient Music).
 * Hỗ trợ đầy đủ: Play/Pause, Seek bar, Tua +-15s, Tốc độ 0.75x-2x, Chuyển chương,
 * Âm lượng, Hẹn giờ tắt (Sleep Timer), Tự chuyển chương và Resume Playback (Lưu vị trí).
 */
export default function useAudiobook(selectedBook) {
  // Lấy danh sách chương từ sách đang chọn
  const chapters = useMemo(() => {
    if (selectedBook?.chapters && selectedBook.chapters.length > 0) {
      return selectedBook.chapters;
    }
    const count = selectedBook?.chaptersCount || 10;
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      title: `Chương ${i + 1}: ${i === 0 ? 'Mở đầu câu chuyện' : `Hành trình ký ức phần ${i}`}`,
      duration: `${12 + (i % 8)}:${String(10 + ((i * 17) % 50)).padStart(2, '0')}`,
      durationSeconds: (12 + (i % 8)) * 60 + ((10 + ((i * 17) % 50)) % 60),
    }));
  }, [selectedBook]);

  // Trạng thái chương hiện tại
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const currentChapter = chapters[currentChapterIndex] || chapters[0];

  // Trạng thái phát
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);

  // Tính năng nâng cao: Sleep timer & Auto Next & Trạng thái thu gọn/mở rộng
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState(null); // null | 15 | 30 | 45 | 60
  const [sleepTimerSecondsRemaining, setSleepTimerSecondsRemaining] = useState(null);
  const [autoNext, setAutoNext] = useState(true);
  const [isExpanded, setIsExpanded] = useState(true);

  const timerRef = useRef(null);
  const sleepTimerRef = useRef(null);
  const speechRef = useRef(null);

  // ================= 1. KHÔI PHỤC VỊ TRÍ NGHE LẦN CUỐI (RESUME PLAYBACK) =================
  useEffect(() => {
    if (!selectedBook?.id) return;
    try {
      const saved = localStorage.getItem(`audiobook_progress_${selectedBook.id}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.chapterIndex !== undefined && parsed.chapterIndex < chapters.length) {
          setCurrentChapterIndex(parsed.chapterIndex);
          setCurrentTime(parsed.time || 0);
        } else {
          setCurrentChapterIndex(0);
          setCurrentTime(0);
        }
      } else {
        setCurrentChapterIndex(0);
        setCurrentTime(0);
      }
    } catch {
      setCurrentChapterIndex(0);
      setCurrentTime(0);
    }
    setIsPlaying(false);
  }, [selectedBook?.id, chapters.length]);

  // Lưu vị trí nghe vào localStorage định kỳ
  const saveProgress = useCallback((chapIdx, timeSec) => {
    if (!selectedBook?.id) return;
    try {
      localStorage.setItem(
        `audiobook_progress_${selectedBook.id}`,
        JSON.stringify({ chapterIndex: chapIdx, time: timeSec })
      );
    } catch {
      // bỏ qua lỗi storage
    }
  }, [selectedBook?.id]);

  // ================= 2. VÒNG LẶP TIẾN TRÌNH AUDIO KHI ĐANG PHÁT =================
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const nextTime = prev + 1 * playbackRate;
          const maxDuration = currentChapter.durationSeconds || 600;

          if (nextTime >= maxDuration) {
            // Đã hết chương
            if (autoNext && currentChapterIndex < chapters.length - 1) {
              setCurrentChapterIndex((c) => c + 1);
              return 0;
            } else {
              setIsPlaying(false);
              return maxDuration;
            }
          }

          // Lưu tiến trình mỗi 5 giây
          if (Math.floor(nextTime) % 5 === 0) {
            saveProgress(currentChapterIndex, nextTime);
          }
          return nextTime;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playbackRate, currentChapter.durationSeconds, autoNext, currentChapterIndex, chapters.length, saveProgress]);

  // ================= 3. ĐỒNG HỒ HẸN GIỜ TẮT (SLEEP TIMER) =================
  useEffect(() => {
    if (sleepTimerMinutes && isPlaying) {
      if (sleepTimerSecondsRemaining === null) {
        setSleepTimerSecondsRemaining(sleepTimerMinutes * 60);
      }

      sleepTimerRef.current = setInterval(() => {
        setSleepTimerSecondsRemaining((prev) => {
          if (prev <= 1) {
            setIsPlaying(false);
            setSleepTimerMinutes(null);
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (sleepTimerRef.current) clearInterval(sleepTimerRef.current);
      if (!sleepTimerMinutes) setSleepTimerSecondsRemaining(null);
    }

    return () => {
      if (sleepTimerRef.current) clearInterval(sleepTimerRef.current);
    };
  }, [sleepTimerMinutes, isPlaying, sleepTimerSecondsRemaining]);

  // ================= 4. CÁC HÀM ĐIỀU KHIỂN =================
  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const seek = (seconds) => {
    const clamped = Math.max(0, Math.min(seconds, currentChapter.durationSeconds || 600));
    setCurrentTime(clamped);
    saveProgress(currentChapterIndex, clamped);
  };

  // Tua lùi hoặc tiến 15 giây
  const seekRelative = (deltaSeconds) => {
    setCurrentTime((prev) => {
      const target = prev + deltaSeconds;
      const clamped = Math.max(0, Math.min(target, currentChapter.durationSeconds || 600));
      saveProgress(currentChapterIndex, clamped);
      return clamped;
    });
  };

  // Chuyển chương tiếp theo
  const nextChapter = () => {
    if (currentChapterIndex < chapters.length - 1) {
      setCurrentChapterIndex((prev) => prev + 1);
      setCurrentTime(0);
      saveProgress(currentChapterIndex + 1, 0);
    }
  };

  // Chuyển chương trước
  const prevChapter = () => {
    if (currentChapterIndex > 0) {
      setCurrentChapterIndex((prev) => prev - 1);
      setCurrentTime(0);
      saveProgress(currentChapterIndex - 1, 0);
    } else {
      setCurrentTime(0);
    }
  };

  const selectChapter = (index) => {
    if (index >= 0 && index < chapters.length) {
      setCurrentChapterIndex(index);
      setCurrentTime(0);
      saveProgress(index, 0);
    }
  };

  const changeRate = (rate) => {
    setPlaybackRate(rate);
  };

  const changeVolume = (newVol) => {
    setVolume(newVol);
    if (newVol > 0 && isMuted) setIsMuted(false);
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const setSleepTimer = (minutes) => {
    setSleepTimerMinutes(minutes);
    setSleepTimerSecondsRemaining(minutes ? minutes * 60 : null);
  };

  const toggleAutoNext = () => {
    setAutoNext((prev) => !prev);
  };

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  // Định dạng thời gian hh:mm:ss hoặc mm:ss
  const formatTime = (secs) => {
    const s = Math.floor(secs || 0);
    const m = Math.floor(s / 60);
    const remainingSecs = s % 60;
    const pad = (num) => String(num).padStart(2, '0');
    return `${pad(m)}:${pad(remainingSecs)}`;
  };

  return {
    chapters,
    currentChapter,
    currentChapterIndex,
    isPlaying,
    currentTime,
    durationSeconds: currentChapter.durationSeconds || 600,
    formattedCurrentTime: formatTime(currentTime),
    formattedDuration: currentChapter.duration || formatTime(currentChapter.durationSeconds || 600),
    progressPercent: Math.min(100, (currentTime / (currentChapter.durationSeconds || 600)) * 100),
    playbackRate,
    volume,
    isMuted,
    sleepTimerMinutes,
    sleepTimerSecondsRemaining,
    autoNext,
    isExpanded,
    // Actions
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
  };
}
