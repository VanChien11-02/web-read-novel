import { useState, useRef, useEffect, useCallback } from 'react';
import { MOCK_PLAYLIST } from '../data/mockPlaylist';

// Số lượt lặp chuỗi nốt cho mỗi bài trước khi tự động chuyển bài theo chế độ phát
const NOTES_PER_TRACK_CYCLE = 28; // ~50 giây cho một vòng giai điệu hoàn chỉnh

/**
 * Hook điều khiển trình phát nhạc nền thư giãn (Ambient Sound) với Web Audio API.
 * Hỗ trợ:
 * - 3 chế độ phát: Tuần tự ('sequential'), Lặp lại bài hiện tại ('repeat'), Ngẫu nhiên ('shuffle')
 * - Thanh điều chỉnh âm lượng mượt mà (Master GainNode) & Tắt tiếng (Mute)
 * - Chọn bài trực tiếp từ danh sách (Playlist)
 */
export default function useAmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  // 'sequential' (mặc định - tuần tự) | 'repeat' (chạy lại bài hiện tại) | 'shuffle' (chuyển bài random khác)
  const [playMode, setPlayMode] = useState('sequential');
  const [volume, setVolume] = useState(0.65);
  const [isMuted, setIsMuted] = useState(false);

  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const intervalRef = useRef(null);
  const noteIndexRef = useRef(0);
  const playedNotesCountRef = useRef(0);
  const playModeRef = useRef(playMode);
  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);

  // Đồng bộ refs để thay đổi chế độ / âm lượng không làm gián đoạn vòng lặp âm thanh
  useEffect(() => {
    playModeRef.current = playMode;
  }, [playMode]);

  useEffect(() => {
    volumeRef.current = volume;
    isMutedRef.current = isMuted;
    if (masterGainRef.current && audioCtxRef.current) {
      const targetGain = isMuted ? 0 : volume;
      masterGainRef.current.gain.setTargetAtTime(
        targetGain,
        audioCtxRef.current.currentTime,
        0.04
      );
    }
  }, [volume, isMuted]);

  const currentSong = MOCK_PLAYLIST[currentSongIndex];

  // Chọn chỉ mục bài ngẫu nhiên khác bài hiện tại
  const getRandomDifferentIndex = useCallback((excludeIndex) => {
    const total = MOCK_PLAYLIST.length;
    if (total <= 1) return 0;
    let nextIdx = excludeIndex;
    while (nextIdx === excludeIndex) {
      nextIdx = Math.floor(Math.random() * total);
    }
    return nextIdx;
  }, []);

  // Khởi tạo AudioContext & Master GainNode
  const ensureAudioGraph = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(
          isMutedRef.current ? 0 : volumeRef.current,
          ctx.currentTime
        );
        masterGain.connect(ctx.destination);
        audioCtxRef.current = ctx;
        masterGainRef.current = masterGain;
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return { ctx: audioCtxRef.current, masterGain: masterGainRef.current };
  }, []);

  // Hàm phát một nốt nhạc piano/chime êm ái đi qua Master GainNode
  const playAmbientNote = useCallback(
    (freq, duration = 1.6) => {
      try {
        const { ctx, masterGain } = ensureAudioGraph();
        if (!ctx || !masterGain) return;

        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
        noteGain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.08);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

        osc.connect(noteGain);
        noteGain.connect(masterGain);

        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch {
        // Bỏ qua lỗi audio context nếu trình duyệt hạn chế
      }
    },
    [ensureAudioGraph]
  );

  // Vòng lặp giai điệu & tự động chuyển bài khi hết vòng theo playMode
  useEffect(() => {
    if (isPlaying) {
      const notes = currentSong.notes || [261.63, 329.63, 392.0, 523.25];
      noteIndexRef.current = 0;
      playedNotesCountRef.current = 1;

      playAmbientNote(notes[0]);

      intervalRef.current = setInterval(() => {
        if (playedNotesCountRef.current >= NOTES_PER_TRACK_CYCLE) {
          const mode = playModeRef.current;
          if (mode === 'repeat') {
            // Chạy lại bài hiện tại từ đầu
            noteIndexRef.current = 0;
            playedNotesCountRef.current = 1;
            playAmbientNote(notes[0]);
            return;
          } else if (mode === 'shuffle') {
            // Tự động chuyển sang bài random khác
            setCurrentSongIndex((prev) => getRandomDifferentIndex(prev));
            return;
          } else {
            // Tuần tự: chuyển bài kế tiếp
            setCurrentSongIndex((prev) => (prev + 1) % MOCK_PLAYLIST.length);
            return;
          }
        }

        noteIndexRef.current = (noteIndexRef.current + 1) % notes.length;
        playedNotesCountRef.current += 1;
        playAmbientNote(notes[noteIndexRef.current]);
      }, 1800);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, currentSongIndex, currentSong, playAmbientNote, getRandomDifferentIndex]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const nextSong = useCallback(() => {
    setCurrentSongIndex((prev) =>
      playModeRef.current === 'shuffle'
        ? getRandomDifferentIndex(prev)
        : (prev + 1) % MOCK_PLAYLIST.length
    );
  }, [getRandomDifferentIndex]);

  const prevSong = useCallback(() => {
    setCurrentSongIndex((prev) =>
      playModeRef.current === 'shuffle'
        ? getRandomDifferentIndex(prev)
        : (prev - 1 + MOCK_PLAYLIST.length) % MOCK_PLAYLIST.length
    );
  }, [getRandomDifferentIndex]);

  const selectSong = useCallback((index) => {
    if (index >= 0 && index < MOCK_PLAYLIST.length) {
      setCurrentSongIndex(index);
    }
  }, []);

  // Bật/tắt lặp lại bài hiện tại (nếu bật thì tự tắt shuffle)
  const toggleRepeat = useCallback(() => {
    setPlayMode((prev) => (prev === 'repeat' ? 'sequential' : 'repeat'));
  }, []);

  // Bật/tắt phát ngẫu nhiên (nếu bật thì tự tắt repeat)
  const toggleShuffle = useCallback(() => {
    setPlayMode((prev) => (prev === 'shuffle' ? 'sequential' : 'shuffle'));
  }, []);

  const changeVolume = useCallback((newVol) => {
    const clamped = Math.max(0, Math.min(1, newVol));
    setVolume(clamped);
    if (clamped > 0) {
      setIsMuted(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  return {
    isPlaying,
    playlist: MOCK_PLAYLIST,
    currentSong,
    currentSongIndex,
    totalSongs: MOCK_PLAYLIST.length,
    playMode, // 'sequential' | 'repeat' | 'shuffle'
    isRepeat: playMode === 'repeat',
    isShuffle: playMode === 'shuffle',
    volume,
    isMuted,
    togglePlay,
    nextSong,
    prevSong,
    selectSong,
    toggleRepeat,
    toggleShuffle,
    changeVolume,
    toggleMute,
  };
}
