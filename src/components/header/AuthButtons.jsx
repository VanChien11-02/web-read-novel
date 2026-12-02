import React, { memo } from 'react';

/**
 * Cụm nút Đăng nhập / Đăng ký trên Header theo phong cách mới
 */
const AuthButtons = memo(function AuthButtons({ onOpenAuth }) {
  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={() => onOpenAuth('login')}
        className="min-h-11 lg:min-h-0 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide bg-[#e9dfcd] hover:bg-[#e1d4be] dark:bg-[#17263d] dark:hover:bg-[#1f3250] text-[#231b15] dark:text-[#e2e8f0] border border-[#d6c9b3] dark:border-white/10 transition-colors"
      >
        Đăng nhập
      </button>

      <button
        type="button"
        onClick={() => onOpenAuth('register')}
        className="hidden lg:inline-flex px-4 py-2 rounded-lg text-xs font-semibold tracking-wide bg-[#b94a24] hover:bg-[#a03d1c] dark:bg-[#d9ef68] dark:hover:bg-[#c8e054] text-white dark:text-[#0b1526] shadow-xs transition-colors"
      >
        Đăng ký
      </button>
    </div>
  );
});

export default AuthButtons;
