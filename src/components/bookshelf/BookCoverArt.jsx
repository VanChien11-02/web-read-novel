import React, { memo } from 'react';

/**
 * Component tạo bìa sách nghệ thuật bằng SVG/CSS tinh xảo,
 * tối ưu responsive cho cả Mobile và Desktop, dùng React.memo để tránh render thừa.
 */
const BookCoverArt = memo(function BookCoverArt({ book, isSpine = false }) {
  if (!book) return null;

  if (book.coverUrl) {
    return (
      <img
        src={book.coverUrl}
        alt={book.title}
        className="w-full h-full object-cover rounded-sm"
        loading="lazy"
      />
    );
  }

  if (isSpine) {
    return (
      <div className="w-full h-full flex items-center justify-center p-0.5 overflow-hidden rounded-xs bg-white/75">
        <SpineThumbnailSvg type={book.illustrationType} />
      </div>
    );
  }

  return (
    <div
      className="w-full h-full relative rounded-r-md rounded-l-xs overflow-hidden flex flex-col justify-between p-3 md:p-5 select-none shadow-inner"
      style={{
        backgroundColor: book.coverBg || '#fbf9f4',
        color: book.coverTextColor || '#1f2937',
      }}
    >
      {/* Nếp gấp gáy sách bên mép trái tạo độ dày 3D */}
      <div className="absolute top-0 bottom-0 left-0 w-2.5 md:w-3.5 bg-gradient-to-r from-black/25 via-black/10 to-transparent pointer-events-none z-20" />
      <div className="absolute top-0 bottom-0 left-2.5 md:left-3 w-px bg-white/40 pointer-events-none z-20" />

      {/* Header bìa sách: Tên tác giả & Giải thưởng */}
      <div className="relative z-10 text-center pt-0.5 md:pt-1">
        <h3 className="font-serif text-xs sm:text-sm md:text-lg tracking-wide lowercase font-semibold text-stone-800">
          {book.author}
        </h3>
        {book.badge && (
          <div className="mt-0.5 md:mt-1 inline-block">
            <span className="text-[7px] md:text-[9px] uppercase tracking-wider px-1.5 md:px-2 py-0.5 border border-stone-400/60 rounded-full text-stone-600 font-sans line-clamp-1">
              {book.badge}
            </span>
          </div>
        )}
      </div>

      {/* Phần hình minh họa trung tâm */}
      <div className="relative z-10 my-auto flex items-center justify-center py-1 md:py-2">
        <CoverIllustrationSvg type={book.illustrationType} />
      </div>

      {/* Footer bìa sách: Tên tác phẩm nghệ thuật & Logo NXB */}
      <div className="relative z-10 text-center pb-0.5 md:pb-1">
        {book.id === 'cho-toi-xin-mot-ve-di-tuoi-tho' ? (
          <div>
            <div className="font-serif text-base sm:text-lg md:text-2xl font-bold leading-tight">
              <span className="text-emerald-700">cho </span>
              <span className="text-green-600">tôi </span>
              <span className="text-rose-600">xin </span>
              <span className="text-amber-600">một </span>
              <span className="text-emerald-800">vé</span>
              <br />
              <span className="text-teal-700">đi </span>
              <span className="text-emerald-600">tuổi </span>
              <span className="text-green-800">thơ</span>
            </div>
            <div className="text-[9px] md:text-[11px] italic text-stone-500 mt-0.5 md:mt-1 font-serif">
              truyện
            </div>
            <div className="hidden sm:block text-[8px] md:text-[9px] tracking-widest uppercase text-stone-400 mt-0.5">
              In lần thứ năm mươi ba
            </div>
          </div>
        ) : (
          <div>
            <h2 className="font-serif text-sm sm:text-base md:text-xl font-bold leading-tight line-clamp-2 px-1">
              {book.title}
            </h2>
            <div className="text-[9px] md:text-[10px] tracking-wider text-stone-500 mt-0.5 md:mt-1 font-serif italic">
              {book.publisher} · {book.year}
            </div>
          </div>
        )}

        {/* Biểu tượng NXB chân trang */}
        <div className="mt-1.5 md:mt-3 flex items-center justify-center gap-1 md:gap-1.5 opacity-60">
          <svg className="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
            <path d="M6 2v20" />
          </svg>
          <span className="text-[8px] md:text-[9px] font-sans font-semibold tracking-wider uppercase">
            {book.publisher || 'NXB TRẺ'}
          </span>
        </div>
      </div>
    </div>
  );
});

export default BookCoverArt;

function SpineThumbnailSvg({ type }) {
  switch (type) {
    case 'cogaidentuhomqua':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full text-stone-700">
          <circle cx="20" cy="14" r="7" fill="currentColor" opacity="0.3" />
          <path d="M10,36 C10,25 30,25 30,36" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      );
    case 'nusinh':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full text-indigo-900">
          <circle cx="15" cy="14" r="5" fill="#4338ca" opacity="0.8" />
          <circle cx="26" cy="15" r="5" fill="#6366f1" opacity="0.6" />
          <path d="M8,36 C10,24 22,24 24,36" stroke="#4338ca" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'chuberacroi':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full text-emerald-800">
          <circle cx="20" cy="15" r="6" fill="currentColor" opacity="0.6" />
          <path d="M16,12 Q20,6 24,12" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M12,36 C12,25 28,25 28,36" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'hoavangcoxanh':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full text-emerald-700">
          <rect width="40" height="40" fill="#2d6a4f" rx="2" />
          <circle cx="18" cy="22" r="3" fill="#facc15" />
          <circle cx="25" cy="18" r="2.5" fill="#fde047" />
          <path d="M10,38 Q18,25 24,38" stroke="#a7f3d0" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'ngoikhoctrencay':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <rect width="40" height="40" fill="#3b6978" rx="2" />
          <circle cx="20" cy="14" r="4" fill="#e0f2fe" />
          <path d="M12,38 L20,24 L28,38" stroke="#bae6fd" strokeWidth="2" fill="none" />
        </svg>
      );
    case 'conchonho':
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full text-amber-900">
          <circle cx="18" cy="18" r="7" fill="#d97706" opacity="0.8" />
          <path d="M12,14 Q8,18 12,22" fill="#b45309" />
          <circle cx="26" cy="24" r="3" fill="#f43f5e" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 40 40" className="w-full h-full text-stone-600">
          <circle cx="20" cy="16" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path d="M10,36 C12,26 28,26 30,36" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      );
  }
}

function CoverIllustrationSvg({ type }) {
  if (type === 'tuoitho') {
    return (
      <div className="w-24 h-20 sm:w-28 sm:h-24 md:w-36 md:h-36 relative flex items-center justify-center">
        <svg viewBox="0 0 160 140" className="w-full h-full" fill="none">
          <path
            d="M50,85 L80,68 L110,85 L80,102 Z"
            fill="#a7d7b5"
            stroke="#2d6a4f"
            strokeWidth="2"
          />
          <path d="M80,68 L80,102" stroke="#2d6a4f" strokeWidth="1.5" />
          <path
            d="M80,36 C70,36 62,44 62,54 C62,60 66,66 72,69"
            stroke="#2d6a4f"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M60,45 L54,38 M68,36 L66,28 M76,34 L80,26 M84,36 L92,30"
            stroke="#2d6a4f"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M72,69 L74,78 L80,78"
            stroke="#2d6a4f"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M62,54 Q50,48 40,58 Q34,65 32,80"
            stroke="#2d6a4f"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M32,80 Q25,70 20,55 Q16,50 14,56 Q16,68 26,86"
            stroke="#2d6a4f"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M28,84 Q22,76 18,65 Q14,60 12,66"
            stroke="#2d6a4f"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    );
  }

  if (type === 'hoavangcoxanh') {
    return (
      <div className="w-20 h-20 md:w-32 md:h-32 relative flex items-center justify-center">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="50" fill="#2d6a4f" opacity="0.15" />
          <path d="M20,100 Q40,40 60,95 Q80,30 100,100" stroke="#2d6a4f" strokeWidth="2.5" fill="none" />
          <circle cx="45" cy="55" r="7" fill="#eab308" />
          <circle cx="75" cy="48" r="8" fill="#facc15" />
          <circle cx="60" cy="70" r="5" fill="#fde047" />
        </svg>
      </div>
    );
  }

  if (type === 'hoangtube') {
    return (
      <div className="w-20 h-20 md:w-32 md:h-32 relative flex items-center justify-center">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="75" r="35" fill="#1e293b" opacity="0.2" />
          <circle cx="60" cy="35" r="8" fill="#f59e0b" />
          <path d="M54,43 L66,43 L68,65 L52,65 Z" fill="#3b82f6" />
          <path d="M50,45 Q40,55 35,50" stroke="#ef4444" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="85" cy="25" r="3" fill="#facc15" />
          <circle cx="30" cy="30" r="2" fill="#facc15" />
        </svg>
      </div>
    );
  }

  if (type === 'demen') {
    return (
      <div className="w-20 h-20 md:w-32 md:h-32 relative flex items-center justify-center">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <ellipse cx="60" cy="60" rx="14" ry="24" fill="#365314" transform="rotate(-20 60 60)" />
          <circle cx="68" cy="42" r="8" fill="#4d7c0f" />
          <path d="M68,36 Q80,20 95,22 M72,38 Q85,25 90,15" stroke="#365314" strokeWidth="2" fill="none" />
          <path d="M52,65 Q35,75 25,60 M55,75 Q42,90 38,105" stroke="#365314" strokeWidth="2.5" fill="none" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-16 h-16 md:w-28 md:h-28 relative flex items-center justify-center">
      <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-stone-300/30 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-12 md:h-12 text-stone-600" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      </div>
    </div>
  );
}
