import React, { memo } from 'react';
import { BookOpen, Search, Sun, Moon, X } from 'lucide-react';
import DonateButton from './DonateButton';
import AuthButtons from './AuthButtons';

/**
 * Header chính theo bố cục mới:
 * - Desktop: Logo (trái) | Thanh tìm kiếm (giữa) | Nút Sáng/Tối, Ủng hộ, Đăng nhập, Đăng ký (phải)
 * - Mobile: Hàng 1 (Logo + Nút Sáng/Tối tròn) | Hàng 2 (Thanh tìm kiếm toàn chiều rộng)
 */
const Header = memo(function Header({
  searchQuery,
  onSearchChange,
  isDarkMode,
  onToggleDarkMode,
  onOpenDonate,
  onOpenAuth,
}) {
  return (
    <header className="w-full max-w-[1380px] mx-auto px-4 md:px-8 pt-3.5 md:pt-4 pb-2 relative z-30">
      {/* ================= DESKTOP HEADER ================= */}
      <div className="hidden lg:flex items-center justify-between gap-4">
        {/* 1. Logo & Subtitle */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[#b94a24] dark:text-[#d9ef68]">
            <BookOpen className="w-6 h-6 stroke-[1.8]" />
          </div>
          <div>
            <div className="font-serif text-[19px] font-semibold tracking-tight leading-tight text-[#231b15] dark:text-[#f1f5f9]">
              Nguyễn Nhật Ánh
            </div>
            <div className="font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-[#857566] dark:text-[#7c90ad]">
              MỘT GÓC NHỎ CHO NGƯỜI YÊU SÁCH
            </div>
          </div>
        </div>

        {/* 2. Search Bar ở giữa */}
        <div className="flex-1 max-w-md mx-4">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#857566] dark:text-[#7c90ad] absolute left-4 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm sách, tìm một miền ký ức..."
              aria-label="Tìm kiếm sách hoặc tác giả"
              className="w-full pl-10 pr-9 py-2 text-[13px] rounded-full bg-[#ebe3d3]/90 dark:bg-[#142136] border border-[#d9cdb8] dark:border-white/10 text-[#231b15] dark:text-[#f1f5f9] placeholder-[#8b7b6c] dark:placeholder-[#7185a3] outline-none focus:ring-2 focus:ring-[#b94a24]/30 dark:focus:ring-[#d9ef68]/30 transition-shadow"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-3 p-0.5 rounded-full text-[#857566] hover:text-[#231b15] dark:text-[#7c90ad] dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 3. Cụm hành động bên phải */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          {/* Nút chuyển Sáng / Tối */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            title={isDarkMode ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#e9dfcd] hover:bg-[#e1d4be] dark:bg-[#17263d] dark:hover:bg-[#1e314e] text-[#231b15] dark:text-[#e2e8f0] border border-[#d6c9b3] dark:border-white/10 transition-colors"
          >
            {isDarkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#d9ef68]" />
                <span>Sáng</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#6d4c3d]" />
                <span>Tối</span>
              </>
            )}
          </button>

          {/* Nút Ủng hộ */}
          <DonateButton onOpenDonate={onOpenDonate} />

          {/* Nút Đăng nhập / Đăng ký */}
          <AuthButtons onOpenAuth={onOpenAuth} />
        </div>
      </div>

      {/* ================= MOBILE / TABLET HEADER ================= */}
      <div className="flex lg:hidden flex-col gap-3">
        {/* Hàng 1: Logo + Nút Sáng/Tối tròn */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#b94a24] dark:text-[#d9ef68] flex-shrink-0" />
            <div>
              <div className="font-serif text-lg font-semibold leading-tight text-[#231b15] dark:text-[#f1f5f9]">
                Nguyễn Nhật Ánh
              </div>
              <div className="font-sans text-[8px] font-bold uppercase tracking-[0.16em] text-[#857566] dark:text-[#7c90ad]">
                MỘT GÓC NHỎ CHO NGƯỜI YÊU SÁCH
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={isDarkMode ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#e9dfcd] dark:bg-[#17263d] border border-[#d6c9b3] dark:border-white/10 text-[#231b15] dark:text-[#d9ef68] transition-colors flex-shrink-0"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Hàng 2: Thanh tìm kiếm full width */}
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[#857566] dark:text-[#7c90ad] absolute left-4 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm sách, tìm một miền ký ức..."
            aria-label="Tìm kiếm sách hoặc tác giả"
            className="w-full pl-10 pr-9 py-2.5 text-sm rounded-full bg-[#ebe3d3]/95 dark:bg-[#142136] border border-[#d9cdb8] dark:border-white/10 text-[#231b15] dark:text-[#f1f5f9] placeholder-[#8b7b6c] dark:placeholder-[#7185a3] outline-none focus:ring-2 focus:ring-[#b94a24]/30 dark:focus:ring-[#d9ef68]/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-3.5 p-1 rounded-full text-[#857566] dark:text-[#7c90ad]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
});

export default Header;
