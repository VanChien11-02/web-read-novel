import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, isVisible, onClose }) {
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-stone-900/90 dark:bg-stone-100/95 text-white dark:text-stone-900 shadow-2xl backdrop-blur-md border border-white/20 animate-bounce-subtle text-xs md:text-sm font-medium">
      <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 flex-shrink-0" />
      <span>{message}</span>
      <button
        onClick={onClose}
        className="ml-2 p-0.5 text-stone-400 hover:text-white dark:hover:text-black transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
