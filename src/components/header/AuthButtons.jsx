import React, { memo } from 'react';

/**
 * Cụm nút tài khoản trên Header:
 * - Mobile (< lg): 1 nút "Tài khoản" gọn 1 chạm
 * - Desktop (>= lg): Đăng nhập + Đăng ký
 */
const AuthButtons = memo(function AuthButtons({ onOpenAuth }) {
  return (
    <div className="inline-flex shrink-0 items-center gap-2">
      <button
        type="button"
        onClick={() => onOpenAuth('login')}
        className="inline-flex lg:hidden h-9 items-center px-3.5 rounded-full text-xs font-semibold tracking-wide bg-[#b94a24] hover:bg-[#a23e1c] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] text-[#fffaf2] dark:text-[#0b1526] shadow-xs transition-colors"
      >
        Tài khoản
      </button>

      <button
        type="button"
        onClick={() => onOpenAuth('login')}
        className="hidden lg:inline-flex h-9 items-center px-3.5 rounded-full text-xs font-semibold tracking-wide bg-[#efe5d3] hover:bg-[#e6d8c0] dark:bg-[#17263d] dark:hover:bg-[#1f3250] text-[#231b15] dark:text-[#e2e8f0] border border-[#d6c8b0] dark:border-white/10 transition-colors"
      >
        Đăng nhập
      </button>

      <button
        type="button"
        onClick={() => onOpenAuth('register')}
        className="hidden lg:inline-flex h-9 items-center px-4 rounded-full text-xs font-semibold tracking-wide bg-[#b94a24] hover:bg-[#a23e1c] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] text-[#fffaf2] dark:text-[#0b1526] shadow-xs transition-colors"
      >
        Đăng ký
      </button>
    </div>
  );
});

export default AuthButtons;
