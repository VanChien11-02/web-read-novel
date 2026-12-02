import React, { useEffect } from 'react';
import { X, Headphones, Check, Play } from 'lucide-react';

/**
 * Modal / Drawer chọn chương truyện đầy đủ
 */
export default function ChapterListModal({ isOpen, onClose, book, audiobook }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !book) return null;

  const {
    chapters,
    currentChapterIndex,
    selectChapter,
    autoNext,
    toggleAutoNext,
  } = audiobook;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-lg surface-card rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] z-10">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#dfd3be] dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <Headphones className="w-5 h-5 text-[#b94a24] dark:text-[#d9ef68] flex-shrink-0" />
            <div className="min-w-0">
              <h3 className="font-serif text-base font-semibold text-[#231b15] dark:text-[#f1f5f9] truncate">
                Danh sách chương ({chapters.length})
              </h3>
              <p className="text-[11px] text-[#736557] dark:text-[#8fa3bf] truncate">
                {book.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng danh sách chương"
            className="p-1.5 rounded-full text-[#736557] dark:text-[#8fa3bf] hover:text-[#231b15] dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Thanh tùy chọn nhanh */}
        <div className="px-5 py-2.5 border-b border-[#dfd3be]/70 dark:border-white/5 flex items-center justify-between text-xs bg-black/[0.02] dark:bg-white/[0.02]">
          <span className="text-[#736557] dark:text-[#8fa3bf]">
            Tự động chuyển sang chương kế tiếp
          </span>
          <button
            type="button"
            onClick={toggleAutoNext}
            className={`px-3 py-1 rounded-full font-semibold transition-colors ${
              autoNext
                ? 'bg-[#b94a24] text-white dark:bg-[#d9ef68] dark:text-[#0b1526]'
                : 'surface-pill'
            }`}
          >
            {autoNext ? 'Đang bật' : 'Đang tắt'}
          </button>
        </div>

        {/* Danh sách các chương */}
        <div className="p-3 overflow-y-auto custom-scroll space-y-1">
          {chapters.map((ch, idx) => {
            const isSelected = currentChapterIndex === idx;
            return (
              <button
                key={ch.id || idx}
                type="button"
                onClick={() => {
                  selectChapter(idx);
                  onClose();
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs flex items-center justify-between gap-3 transition-colors ${
                  isSelected
                    ? 'bg-[#b94a24]/12 dark:bg-[#d9ef68]/15 text-[#b94a24] dark:text-[#d9ef68] font-semibold border border-[#b94a24]/30 dark:border-[#d9ef68]/30'
                    : 'text-[#231b15] dark:text-[#e2e8f0] hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-[11px] opacity-65 w-6 flex-shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">{ch.title}</span>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="font-mono text-[11px] opacity-70">{ch.duration}</span>
                  {isSelected ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Play className="w-3.5 h-3.5 opacity-40" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
