import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ListMusic, Play } from 'lucide-react';

export default function ChapterList({ chapters, currentChapterIndex, selectChapter }) {
  const [isOpen, setIsOpen] = useState(false);
  const listId = useId();
  const listRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutsidePress = (event) => {
      if (!listRef.current?.contains(event.target)) setIsOpen(false);
    };

    document.addEventListener('pointerdown', handleOutsidePress);
    return () => document.removeEventListener('pointerdown', handleOutsidePress);
  }, [isOpen]);

  const closeList = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={listRef}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) closeList();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={isOpen ? listId : undefined}
        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg surface-pill px-2 text-xs font-semibold hover:opacity-85 sm:px-2.5"
      >
        <ListMusic className="size-4 shrink-0" aria-hidden="true" />
        Danh sách chương
      </button>

      {isOpen && (
        <div
          id={listId}
          className="absolute bottom-full left-0 z-50 mb-1 w-full max-w-xs overflow-hidden rounded-2xl surface-card p-2 shadow-2xl"
        >
          <p className="mb-1 border-b border-[#dfd3be] px-2.5 py-1.5 text-xs font-semibold text-[#231b15] dark:border-white/10 dark:text-[#f1f5f9]">
            Danh sách chương ({chapters.length})
          </p>
          <ul className="max-h-52 space-y-0.5 overflow-y-auto overscroll-contain custom-scroll">
            {chapters.map((chapter, index) => {
              const isCurrent = index === currentChapterIndex;
              return (
                <li key={chapter.id ?? index}>
                  <button
                    type="button"
                    aria-current={isCurrent ? 'true' : undefined}
                    onClick={() => {
                      selectChapter(index);
                      closeList();
                    }}
                    className={`flex min-h-9 w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors ${
                      isCurrent
                        ? 'bg-[#b94a24]/15 font-semibold text-[#994015] dark:bg-[#d9ef68]/20 dark:text-[#d9ef68]'
                        : 'text-[#231b15] hover:bg-black/5 dark:text-[#e2e8f0] dark:hover:bg-white/5'
                    }`}
                  >
                    <span className="w-5 shrink-0 font-mono text-[10px] opacity-60" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1 truncate" title={chapter.title}>{chapter.title}</span>
                    <span className="shrink-0 font-mono text-[10px] opacity-70">{chapter.duration}</span>
                    {isCurrent ? (
                      <Check className="size-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Play className="size-3.5 shrink-0 opacity-40" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
