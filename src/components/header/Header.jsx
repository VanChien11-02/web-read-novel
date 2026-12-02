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
      <div className="flex items-center justify-between gap-2 lg:gap-4">
        <div className="flex shrink-0 items-center gap-2 lg:gap-2.5">
          <div className="flex items-center justify-center text-[#b94a24] dark:text-[#d9ef68] lg:size-8">
            <BookOpen className="size-5 lg:size-6 lg:stroke-[1.8]" />
          </div>
          <div>
            <div className="font-serif text-lg font-semibold leading-tight text-[#231b15] dark:text-[#f1f5f9] lg:text-[19px] lg:tracking-tight">
              Nguyễn Nhật Ánh
            </div>
            <div className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#857566] dark:text-[#7c90ad] lg:text-[9px] lg:tracking-[0.18em]">
              MỘT GÓC NHỎ CHO NGƯỜI YÊU SÁCH
            </div>
          </div>
        </div>

        <div className="lg:hidden">
          <ThemeToggle isDarkMode={isDarkMode} onToggleDarkMode={onToggleDarkMode} />
        </div>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <DonateButton onOpenDonate={onOpenDonate} />
          <AuthButtons onOpenAuth={onOpenAuth} />
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-3 lg:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <FeedbackButton onOpenFeedback={onOpenFeedback} />
          <DonateButton onOpenDonate={onOpenDonate} />
          <AuthButtons onOpenAuth={onOpenAuth} />
        </div>
        <BookSearch value={searchQuery} onChange={onSearchChange} />
      </div>
    </header>
  );
});

export default Header;
