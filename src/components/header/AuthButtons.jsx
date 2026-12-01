import React, { memo } from 'react';
import { LogIn, UserPlus } from 'lucide-react';

/**
 * Cụm nút Đăng nhập / Đăng ký góc phải Header (đối xứng với DonateButton)
 */
const AuthButtons = memo(function AuthButtons({ onOpenAuth }) {
  return (
    <div className="inline-flex items-center p-0.5 rounded-full glass-panel shadow-glass-pill border border-white/70 dark:border-white/15">
      <button
        type="button"
        onClick={() => onOpenAuth('login')}
        className="inline-flex items-center gap-1.5 px-3 py-1 md:px-3.5 md:py-1.5 rounded-full text-[11px] md:text-xs font-semibold tracking-wide text-stone-800 dark:text-stone-100 hover:bg-white/60 dark:hover:bg-white/10 transition-colors"
      >
        <LogIn className="w-3.5 h-3.5 text-[#1b3574] dark:text-indigo-300" />
        <span>Đăng nhập</span>
      </button>

      <button
        type="button"
        onClick={() => onOpenAuth('register')}
        className="inline-flex items-center gap-1.5 px-3 py-1 md:px-3.5 md:py-1.5 rounded-full text-[11px] md:text-xs font-semibold tracking-wide bg-[#1b3574] hover:bg-[#14285a] dark:bg-blue-600 dark:hover:bg-blue-500 text-white shadow-xs transition-colors"
      >
        <UserPlus className="w-3.5 h-3.5" />
        <span>Đăng ký</span>
      </button>
    </div>
  );
});

export default AuthButtons;
