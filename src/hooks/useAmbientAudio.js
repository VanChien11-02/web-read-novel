import { useState, useRef, useEffect, useCallback } from 'react';
import { MOCK_PLAYLIST } from '../data/mockPlaylist';

const NOTES_PER_TRACK = 28;
const NOTE_INTERVAL_SECONDS = 1.8;
const NOTE_DURATION_SECONDS = 1.6;
const ATTACK_SECONDS = 0.08;
const TRACK_DURATION_SECONDS = NOTES_PER_TRACK * NOTE_INTERVAL_SECONDS;

function createTrackBuffer(ctx, notes) {
  const sampleRate = 12000;
  const intervalSamples = sampleRate * NOTE_INTERVAL_SECONDS;
  const noteSamples = sampleRate * NOTE_DURATION_SECONDS;
  const buffer = ctx.createBuffer(1, NOTES_PER_TRACK * intervalSamples, sampleRate);
  const waveform = buffer.getChannelData(0);

  for (let i = 0; i < NOTES_PER_TRACK; i += 1) {
    const noteIndex = i % notes.length;
    const start = i * intervalSamples;
    if (i !== noteIndex) {
      const previous = noteIndex * intervalSamples;
      waveform.copyWithin(start, previous, previous + intervalSamples);
      continue;
    }

    const radiansPerSample = 2 * Math.PI * notes[noteIndex] / sampleRate;
    for (let sample = 0; sample < noteSamples; sample += 1) {
      const time = sample / sampleRate;
      const gain = time < ATTACK_SECONDS
        ? 0.001 * Math.pow(0.12 / 0.001, time / ATTACK_SECONDS)
        : 0.12 * Math.pow(0.0001 / 0.12, (time - ATTACK_SECONDS) / (NOTE_DURATION_SECONDS - ATTACK_SECONDS));
      waveform[start + sample] = Math.sin(sample * radiansPerSample) * gain;
    }
  }

  return buffer;
}

function adjacentTrack(index, direction, mode) {
  const total = MOCK_PLAYLIST.length;
  const offset = mode === 'shuffle' && total > 1
    ? 1 + Math.floor(Math.random() * (total - 1))
    : direction;
  return (index + offset + total) % total;
}

function stopSource(audio) {
  if (!audio.source) return;
  audio.source.onended = null;
  audio.source.stop();
  audio.source.disconnect();
  audio.source = null;
}

function playbackPosition(audio) {
  if (!audio.source) return audio.position;
  return Math.min(TRACK_DURATION_SECONDS, audio.ctx.currentTime - audio.startedAt + audio.position);
}

export default function useAmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackError, setPlaybackError] = useState(false);
  const [playMode, setPlayMode] = useState('sequential');
  const [volume, setVolume] = useState(0.65);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef({ ctx: null, source: null, songIndex: 0, position: 0, bufferIndex: null });
  const playModeRef = useRef(playMode);
  const gainValueRef = useRef(volume);

  useEffect(() => {
    playModeRef.current = playMode;
  }, [playMode]);

  useEffect(() => {
    const audio = audioRef.current;
    gainValueRef.current = isMuted ? 0 : volume;
    audio.gain?.gain.setTargetAtTime(gainValueRef.current, audio.ctx.currentTime, 0.04);
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      stopSource(audio);
      audio.ctx?.close();
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => setCurrentTime(playbackPosition(audioRef.current)), 150);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const startPlayback = useCallback(function play() {
    const audio = audioRef.current;
    const reportError = () => {
      stopSource(audio);
      setIsPlaying(false);
      setPlaybackError(true);
    };

    try {
      if (!audio.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) {
          reportError();
          return;
        }

        const ctx = new AudioContext();
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(gainValueRef.current, ctx.currentTime);
        gain.connect(ctx.destination);
        audio.ctx = ctx;
        audio.gain = gain;
      }

      if (audio.bufferIndex !== audio.songIndex) {
        audio.buffer = createTrackBuffer(audio.ctx, MOCK_PLAYLIST[audio.songIndex].notes);
        audio.bufferIndex = audio.songIndex;
      }

      const source = audio.ctx.createBufferSource();
      source.buffer = audio.buffer;
      source.connect(audio.gain);
      source.onended = () => {
        if (audio.source !== source) return;
        source.disconnect();
        audio.source = null;
        if (playModeRef.current !== 'repeat') {
          audio.songIndex = adjacentTrack(audio.songIndex, 1, playModeRef.current);
          setCurrentSongIndex(audio.songIndex);
        }
        audio.position = 0;
        setCurrentTime(0);
        play();
      };

      audio.startedAt = audio.ctx.currentTime;
      source.start(audio.startedAt, audio.position);
      audio.source = source;
      if (audio.ctx.state !== 'running') {
        audio.ctx.resume().catch(() => {
          if (audio.source === source) reportError();
        });
      }
      setPlaybackError(false);
      setIsPlaying(true);
    } catch {
      reportError();
    }
  }, []);

  const seek = (seconds) => {
    if (!Number.isFinite(seconds)) return;
    const audio = audioRef.current;
    const wasPlaying = Boolean(audio.source);
    stopSource(audio);
    audio.position = Math.max(0, Math.min(TRACK_DURATION_SECONDS, seconds));
    setCurrentTime(audio.position);
    if (wasPlaying) startPlayback();
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (audio.source) {
      audio.position = playbackPosition(audio);
      stopSource(audio);
      setCurrentTime(audio.position);
      setIsPlaying(false);
    } else {
      if (audio.position >= TRACK_DURATION_SECONDS) seek(0);
      startPlayback();
    }
  };

  const selectSong = (index) => {
    const audio = audioRef.current;
    if (!MOCK_PLAYLIST[index] || index === audio.songIndex) return;
    audio.songIndex = index;
    setCurrentSongIndex(index);
    seek(0);
  };

  const nextSong = () => selectSong(adjacentTrack(audioRef.current.songIndex, 1, playModeRef.current));
  const prevSong = () => selectSong(adjacentTrack(audioRef.current.songIndex, -1, playModeRef.current));

  const toggleRepeat = () => setPlayMode((prev) => prev === 'repeat' ? 'sequential' : 'repeat');
  const toggleShuffle = () => setPlayMode((prev) => prev === 'shuffle' ? 'sequential' : 'shuffle');

  const changeVolume = (newVol) => {
    const clamped = Math.max(0, Math.min(1, newVol));
    setVolume(clamped);
    if (clamped > 0) setIsMuted(false);
  };

  const toggleMute = () => setIsMuted((prev) => !prev);

  return {
    isPlaying,
    currentTime,
    durationSeconds: TRACK_DURATION_SECONDS,
    playbackError,
    playlist: MOCK_PLAYLIST,
    currentSong: MOCK_PLAYLIST[currentSongIndex],
    currentSongIndex,
    totalSongs: MOCK_PLAYLIST.length,
    playMode,
    isRepeat: playMode === 'repeat',
    isShuffle: playMode === 'shuffle',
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
  };
}
