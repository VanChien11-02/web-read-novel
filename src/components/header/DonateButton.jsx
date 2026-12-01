import React from 'react';
import { Heart } from 'lucide-react';

export default function DonateButton({ onOpenDonate }) {
  return (
    <button
      onClick={onOpenDonate}
      className="group relative inline-flex items-center gap-2 px-3.5 py-1.5 md:px-4 md:py-2 rounded-full glass-panel text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 shadow-glow-pill hover:shadow-yellow-300/60 border border-amber-300/70 text-stone-800 dark:text-stone-100"
    >
      {/* Icon trái tim với hiệu ứng đập nhẹ */}
      <span className="relative flex h-3.5 w-3.5 md:h-4 md:w-4 items-center justify-center">
        <Heart className="w-3.5 h-3.5 md:w-4 md:h-4 text-rose-500 fill-rose-500 group-hover:scale-125 transition-transform" />
      </span>
      <span>ỦNG HỘ WEB PHÁT TRIỂN</span>
    </button>
  );
}
