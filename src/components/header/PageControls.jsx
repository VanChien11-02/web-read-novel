import React from 'react';
import { MessageSquare, Moon, Search, Sun, X } from 'lucide-react';

export function BookSearch({ value, onChange, placeholder = 'Tìm sách, tìm một miền ký ức...' }) {
  return (
    <div className="relative flex items-center">
      <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 size-4 text-[#857566] dark:text-[#8fa3bf]" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Tìm kiếm sách hoặc tác giả"
        className="h-[42px] w-full rounded-full border border-[#d9cdb8] bg-[#ebe3d3]/95 pl-10 pr-9 text-sm text-[#231b15] placeholder-[#8b7b6c] outline-none focus:ring-2 focus:ring-[#b94a24]/30 dark:border-white/10 dark:bg-[#142136] dark:text-[#f1f5f9] dark:placeholder-[#8fa3bf] dark:focus:ring-[#d9ef68]/30 lg:h-10 lg:text-[13px]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Xóa từ khóa tìm kiếm"
          className="absolute right-3 rounded-full p-1 text-[#857566] hover:text-[#231b15] dark:text-[#8fa3bf] dark:hover:text-white"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  );
}

export function FeedbackButton({ onOpenFeedback }) {
  return (
    <button
      type="button"
      onClick={onOpenFeedback}
      className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-[#d6c9b3] bg-[#e9dfcd] px-3.5 text-xs font-semibold text-[#231b15] transition-colors hover:bg-[#e1d4be] dark:border-white/10 dark:bg-[#17263d] dark:text-[#e2e8f0] dark:hover:bg-[#1e314e] lg:min-h-10"
    >
      <MessageSquare aria-hidden="true" className="size-3.5 text-[#b94a24] dark:text-[#d9ef68]" />
      Góp ý
    </button>
  );
}

export function ThemeToggle({ isDarkMode, onToggleDarkMode }) {
  const label = isDarkMode ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối';
  return (
    <button
      type="button"
      onClick={onToggleDarkMode}
      aria-label={label}
      title={label}
      className="grid size-9 shrink-0 place-items-center rounded-full border border-[#d6c9b3] bg-[#e9dfcd] text-[#231b15] transition-colors hover:bg-[#e1d4be] dark:border-white/10 dark:bg-[#17263d] dark:text-[#d9ef68] dark:hover:bg-[#1e314e] lg:size-10"
    >
      {isDarkMode ? <Sun aria-hidden="true" className="size-4" /> : <Moon aria-hidden="true" className="size-4" />}
    </button>
  );
}
