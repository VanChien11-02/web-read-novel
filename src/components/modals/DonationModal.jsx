import React, { useState } from 'react';
import { X, Heart, Copy, Check, Coffee, Sparkles } from 'lucide-react';

export default function DonationModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText('0123456789 - NGUYEN VAN A - MB BANK');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-sm bg-[#faf7f0] dark:bg-[#1a2333] rounded-2xl shadow-2xl border border-stone-300/60 dark:border-white/10 overflow-hidden flex flex-col z-10 text-center p-6 space-y-4">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-full text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Biểu tượng trái tim / tách cà phê */}
        <div className="w-14 h-14 mx-auto rounded-full bg-rose-100 dark:bg-rose-950/40 flex items-center justify-center border border-rose-300/50 shadow-inner">
          <Heart className="w-7 h-7 text-rose-500 fill-rose-500 animate-pulse" />
        </div>

        <div>
          <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
            Ủng hộ web phát triển
          </h3>
          <p className="font-sans text-xs text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed">
            Dự án phi lợi nhuận lưu giữ không gian đọc sách hoài niệm dành cho những ai yêu mến văn học Việt Nam.
          </p>
        </div>

        {/* Mã QR giả lập nghệ thuật */}
        <div className="w-44 h-44 mx-auto bg-white p-3 rounded-xl shadow-md border border-stone-200 flex flex-col items-center justify-center relative group">
          <div className="w-full h-full border-2 border-dashed border-stone-300 rounded-lg flex flex-col items-center justify-center p-2 text-stone-600">
            <Coffee className="w-8 h-8 text-amber-600 mb-1" />
            <span className="font-serif text-xs font-semibold">Tặng 1 tách trà</span>
            <span className="text-[10px] text-stone-400 mt-0.5">Mã QR MoMo / Ngân Hàng</span>
          </div>
        </div>

        {/* Thông tin tài khoản kèm nút sao chép */}
        <div className="bg-stone-100 dark:bg-stone-800/80 p-2.5 rounded-xl flex items-center justify-between text-xs text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-white/5">
          <div className="text-left font-mono">
            <div className="font-semibold text-stone-900 dark:text-stone-100">MB BANK: 0123456789</div>
            <div className="text-[10px] text-stone-500">KỆ SÁCH TUỔI THƠ</div>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 text-stone-800 dark:text-stone-100 font-sans text-xs transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Đã chép' : 'Chép'}</span>
          </button>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2 rounded-xl bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900 font-semibold text-xs transition-colors hover:bg-stone-900"
        >
          Cảm ơn bạn rất nhiều!
        </button>
      </div>
    </div>
  );
}
