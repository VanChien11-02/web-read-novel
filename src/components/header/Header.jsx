import React, { memo } from 'react';
import DonateButton from './DonateButton';
import AuthButtons from './AuthButtons';

const Header = memo(function Header({ onOpenDonate, onOpenAuth, isDarkMode }) {
  return (
    <header className="w-full max-w-7xl mx-auto px-3 md:px-8 pt-2.5 md:pt-4 pb-1 md:pb-2 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-3 relative z-20">
      {/* Hai góc trái (Ủng hộ) & phải (Đăng nhập / Đăng ký) */}
      <div className="w-full flex flex-wrap items-center justify-center sm:justify-between gap-2">
        <DonateButton onOpenDonate={onOpenDonate} />
        <AuthButtons onOpenAuth={onOpenAuth} />
      </div>

      {/* Chính giữa: Tiêu đề Nhà Văn Nguyễn Nhật Ánh */}
      <div className="text-center md:absolute md:left-1/2 md:-translate-x-1/2">
        <h1
          className={`font-serif text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-semibold tracking-wide transition-colors duration-300 ${
            isDarkMode
              ? 'text-indigo-200 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]'
              : 'text-[#20407a]'
          }`}
        >
          Nguyễn Nhật Ánh
        </h1>
        <p
          className={`font-sans text-[9px] md:text-[11px] font-bold uppercase tracking-[0.28em] mt-0.5 transition-colors duration-300 ${
            isDarkMode ? 'text-indigo-300/80' : 'text-[#325288]'
          }`}
        >
          NHÀ VĂN
        </p>
      </div>
    </header>
  );
});

export default Header;
