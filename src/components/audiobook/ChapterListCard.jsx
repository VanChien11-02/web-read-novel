import React, { memo } from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * Thẻ Danh sách chương bên phải dưới (Desktop) hoặc dưới-trái (Mobile)
 */
const ChapterListCard = memo(function ChapterListCard({
  book,
  chapters,
  currentChapter,
  currentChapterIndex,
  autoNext,
  onToggleAutoNext,
  onOpenChapterList,
}) {
  if (!book) return null;

  const chapterNum = String((currentChapterIndex ?? 0) + 1).padStart(2, '0');

  return (
    <div className="surface-card rounded-2xl p-4 flex flex-col justify-between gap-2.5">
      {/* Desktop Layout */}
      <div className="hidden lg:flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onOpenChapterList}
          className="w-full flex items-center justify-between text-left group"
        >
          <span className="font-sans text-sm font-semibold text-[#231b15] dark:text-[#f1f5f9] group-hover:text-[#b94a24] dark:group-hover:text-[#d9ef68] transition-colors">
            Danh sách chương
          </span>
          <ChevronRight className="w-4 h-4 text-[#736557] dark:text-[#8fa3bf] group-hover:translate-x-0.5 transition-transform" />
        </button>

        <button
          type="button"
          onClick={onOpenChapterList}
          className="w-full text-left flex items-center gap-2.5 text-xs text-[#5e5043] dark:text-[#b7c7de] hover:text-[#231b15] dark:hover:text-white transition-colors truncate"
        >
          <span className="font-mono font-bold text-[#b94a24] dark:text-[#d9ef68] flex-shrink-0">
            {chapterNum}
          </span>
          <span className="truncate">
            {currentChapter?.title || `Chương ${chapterNum}`}
          </span>
        </button>

        <div className="pt-2 border-t border-[#dfd3be]/80 dark:border-white/10 flex items-center justify-between text-xs">
          <span className="text-[#736557] dark:text-[#8fa3bf]">Tự chuyển chương</span>
          <button
            type="button"
            onClick={onToggleAutoNext}
            className={`font-semibold transition-colors ${
              autoNext
                ? 'text-[#b94a24] dark:text-[#d9ef68]'
                : 'text-[#857566] dark:text-[#64748b]'
            }`}
          >
            {autoNext ? 'Bật' : 'Tắt'}
          </button>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex lg:hidden flex-col justify-between h-full gap-2">
        <button
          type="button"
          onClick={onOpenChapterList}
          className="w-full flex items-center justify-between text-left"
        >
          <span className="font-serif text-base font-medium text-[#231b15] dark:text-[#f1f5f9]">
            {chapters.length} chương
          </span>
          <ChevronRight className="w-4 h-4 text-[#736557] dark:text-[#8fa3bf]" />
        </button>

        <div className="text-[11px] text-[#736557] dark:text-[#8fa3bf] space-y-0.5">
          <button
            type="button"
            onClick={onToggleAutoNext}
            className="block text-left hover:underline"
          >
            Tự chuyển:{' '}
            <span className="font-semibold text-[#b94a24] dark:text-[#d9ef68]">
              {autoNext ? 'Bật' : 'Tắt'}
            </span>
          </button>
          <div>Tự lưu vị trí nghe</div>
        </div>
      </div>
    </div>
  );
});

export default ChapterListCard;
