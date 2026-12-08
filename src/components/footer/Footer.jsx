import React, { memo } from 'react';

const Footer = memo(function Footer({ onOpenFeedback, onOpenDonate }) {
  return (
    <footer className="w-full max-w-[1380px] mx-auto px-4 md:px-8 py-4 mt-2 border-t border-[#dfd3be]/75 dark:border-white/10 select-none z-20">
      <div className="flex flex-col items-center gap-2.5 lg:flex-row lg:justify-between">
        {(onOpenDonate || onOpenFeedback) && (
          <div className="flex items-center gap-4 text-xs font-semibold text-[#5e5043] dark:text-[#cbd5e1] lg:hidden">
            {onOpenDonate && (
              <button
                type="button"
                onClick={onOpenDonate}
                className="py-1 hover:text-[#b94a24] dark:hover:text-[#d9ef68] transition-colors"
              >
                Ủng hộ web
              </button>
            )}
            {onOpenDonate && onOpenFeedback && (
              <span aria-hidden="true" className="opacity-35">·</span>
            )}
            {onOpenFeedback && (
              <button
                type="button"
                onClick={onOpenFeedback}
                className="py-1 hover:text-[#b94a24] dark:hover:text-[#d9ef68] transition-colors"
              >
                Góp ý &amp; phản hồi
              </button>
            )}
          </div>
        )}

        <p className="text-center lg:text-left text-[10px] font-sans font-medium uppercase tracking-[0.14em] text-[#736557] dark:text-[#8fa3bf]">
          TRANG MINH HỌA · KHÔNG CHÍNH THỨC · KHÔNG MỤC ĐÍCH THƯƠNG MẠI
        </p>
      </div>
    </footer>
  );
});

export default Footer;
