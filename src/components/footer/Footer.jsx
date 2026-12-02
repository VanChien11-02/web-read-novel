import React, { memo } from 'react';

const Footer = memo(function Footer({
  onOpenFeedback,
  onOpenDonate,
  onOpenAuth,
}) {
  return (
    <footer className="w-full max-w-[1380px] mx-auto px-4 md:px-8 py-4 mt-2 border-t border-[#dfd3be]/70 dark:border-white/5 select-none z-20">
      {/* Desktop Footer */}
      <div className="hidden lg:flex items-center justify-between gap-4 text-[10px] font-sans font-medium uppercase tracking-[0.14em] text-[#857566] dark:text-[#647a99]">
        <div>
          TRANG MINH HỌA · KHÔNG CHÍNH THỨC · KHÔNG MỤC ĐÍCH THƯƠNG MẠI
        </div>

        <div className="flex items-center gap-3 normal-case tracking-normal text-xs font-medium">
          <button
            type="button"
            onClick={onOpenFeedback}
            className="hover:text-[#b94a24] dark:hover:text-[#d9ef68] transition-colors"
          >
            Góp ý
          </button>
          <span className="opacity-40">/</span>
          <button
            type="button"
            onClick={onOpenDonate}
            className="hover:text-[#b94a24] dark:hover:text-[#d9ef68] transition-colors"
          >
            Ủng hộ website
          </button>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="flex lg:hidden flex-wrap items-center justify-center gap-2.5 text-[11px] font-sans text-[#736557] dark:text-[#8fa3bf]">
        <button
          type="button"
          onClick={onOpenFeedback}
          className="hover:text-[#b94a24] dark:hover:text-[#d9ef68]"
        >
          Góp ý
        </button>
        <span className="opacity-40">/</span>
        <button
          type="button"
          onClick={onOpenDonate}
          className="hover:text-[#b94a24] dark:hover:text-[#d9ef68]"
        >
          Ủng hộ
        </button>
        <span className="opacity-40">/</span>
        <button
          type="button"
          onClick={() => onOpenAuth('login')}
          className="hover:text-[#b94a24] dark:hover:text-[#d9ef68]"
        >
          Đăng nhập
        </button>
        <span className="opacity-40">/</span>
        <span>Không chính thức</span>
      </div>
    </footer>
  );
});

export default Footer;
