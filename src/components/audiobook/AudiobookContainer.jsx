import React, { memo } from 'react';
import useAudiobook from '../../hooks/useAudiobook';
import AudiobookPlayer from './AudiobookPlayer';
import MiniAudioBar from './MiniAudioBar';

/**
 * Wrapper cô lập state của Audiobook (tránh việc đồng hồ audio nhảy mỗi giây
 * làm re-render toàn bộ App và Kệ sách 3D).
 */
const AudiobookContainer = memo(function AudiobookContainer({ book, isDarkMode }) {
  const audiobook = useAudiobook(book);

  if (!book) return null;

  return audiobook.isExpanded ? (
    <AudiobookPlayer book={book} audiobook={audiobook} isDarkMode={isDarkMode} />
  ) : (
    <MiniAudioBar book={book} audiobook={audiobook} />
  );
});

export default AudiobookContainer;
