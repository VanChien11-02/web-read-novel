import React, { memo } from 'react';

const Footer = memo(function Footer({ isDarkMode }) {
  return (
    <footer className="w-full max-w-7xl mx-auto px-4 md:px-12 py-2.5 md:py-3 flex flex-col md:flex-row items-center justify-between gap-1 text-[8px] sm:text-[9px] md:text-[10px] font-sans font-bold uppercase tracking-[0.14em] md:tracking-[0.16em] select-none z-20 text-center">
      <div
        className={`transition-colors duration-300 ${
          isDarkMode ? 'text-emerald-400/60' : 'text-[#375239]/80'
        }`}
      >
        TRANG MINH HỌA · KHÔNG CHÍNH THỨC · KHÔNG MỤC ĐÍCH THƯƠNG MẠI
      </div>

      <div
        className={`transition-colors duration-300 ${
          isDarkMode ? 'text-emerald-400/60' : 'text-[#375239]/80'
        }`}
      >
        TÁC PHẨM CỦA NGUYỄN NHẬT ÁNH
      </div>
    </footer>
  );
});

export default Footer;
