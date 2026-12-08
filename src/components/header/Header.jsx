import React, { memo } from 'react';
import { BookOpen } from 'lucide-react';
import DonateButton from './DonateButton';
import AuthButtons from './AuthButtons';
import { BookSearch, FeedbackButton, ThemeToggle } from './PageControls';

const Header = memo(function Header({
  searchQuery,
  onSearchChange,
  isDarkMode,
  onToggleDarkMode,
  onOpenFeedback,
  onOpenDonate,
  onOpenAuth,
}) {
  return (
    <header className="relative z-30 mx-auto w-full max-w-[1380px] px-4 pb-2 pt-3.5 md:px-8 md:pt-4">
      <div className="flex items-center justify-between gap-2 sm:gap-3 lg:gap-5 border-b border-[#dfd3be]/80 dark:border-white/10 pb-3">
        {/* Thương hiệu phòng đọc */}
        <div className="flex min-w-0 lg:shrink-0 items-center gap-2 lg:gap-2.5">
          <div className="flex shrink-0 items-center justify-center text-[#b94a24] dark:text-[#d9ef68] lg:size-8">
            <BookOpen className="size-5 lg:size-6 lg:stroke-[1.8]" />
          </div>
          <div className="min-w-0">
            <div className="truncate font-serif text-base font-semibold leading-tight text-[#231b15] dark:text-[#f1f5f9] sm:text-lg lg:text-[20px] lg:tracking-tight">
              Nguyễn Nhật Ánh
            </div>
            <div className="hidden sm:block text-[8px] font-bold uppercase tracking-[0.16em] text-[#857566] dark:text-[#7c90ad] lg:text-[9px] lg:tracking-[0.18em]">
              MỘT GÓC NHỎ CHO NGƯỜI YÊU SÁCH
            </div>
          </div>
        </div>

        {/* Mobile (< lg): 1 hàng gọn gồm Đổi sáng/tối + Tài khoản */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <ThemeToggle isDarkMode={isDarkMode} onToggleDarkMode={onToggleDarkMode} />
          <AuthButtons onOpenAuth={onOpenAuth} />
        </div>

        {/* Desktop (>= lg): Thanh tiện ích đầy đủ Tìm kiếm + Góp ý + Ủng hộ + Sáng/Tối + Tài khoản */}
        <div className="hidden min-w-0 flex-1 items-center justify-end gap-2.5 lg:flex">
          <div className="w-52 xl:w-64">
            <BookSearch
              value={searchQuery}
              onChange={onSearchChange}
              placeholder="Tìm sách hoặc tác giả..."
            />
          </div>
          <FeedbackButton onOpenFeedback={onOpenFeedback} />
          <DonateButton onOpenDonate={onOpenDonate} />
          <ThemeToggle isDarkMode={isDarkMode} onToggleDarkMode={onToggleDarkMode} />
          <span
            aria-hidden="true"
            className="mx-0.5 h-5 w-px bg-[#d6c8b0] dark:bg-white/15"
          />
          <AuthButtons onOpenAuth={onOpenAuth} />
        </div>
      </div>

      {/* Mobile (< lg): Ô tìm kiếm ngay dưới header */}
      <div className="mt-2.5 lg:hidden">
        <BookSearch value={searchQuery} onChange={onSearchChange} />
      </div>
    </header>
  );
});

export default Header;
