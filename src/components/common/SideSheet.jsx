import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import {
  bodyScrollLock,
  FOCUSABLE_SELECTOR,
  resolveFocusTrapTarget,
  shouldCloseOnEscape,
} from '../../utils/sheetAccessibility';

/**
 * Khung Side Sheet (desktop trượt từ cạnh phải) / Bottom Sheet (mobile trượt từ cạnh dưới)
 * dùng chung cho 4 form trong phòng đọc.
 */
export default function SideSheet({
  isOpen,
  onClose,
  eyebrow,
  title,
  description,
  footer,
  children,
  maxWidthClass = 'md:max-w-[440px]',
}) {
  const titleId = useId();
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    bodyScrollLock.lock(document.body);

    const handleKeyDown = (event) => {
      if (shouldCloseOnEscape(event, true)) {
        event.preventDefault();
        onClose?.();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);
        const nextTarget = resolveFocusTrapTarget(
          focusables,
          document.activeElement,
          event.shiftKey
        );
        if (nextTarget) {
          event.preventDefault();
          nextTarget.focus();
        } else if (focusables.length === 0) {
          event.preventDefault();
          panelRef.current.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    panelRef.current?.focus({ preventScroll: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      bodyScrollLock.unlock(document.body);
      const prev = previousFocusRef.current;
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) {
        prev.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center md:items-stretch md:justify-end bg-[#140f0a]/55 dark:bg-[#050a14]/70 backdrop-blur-[2px] select-text"
      role="presentation"
    >
      {/* Nền mờ đóng sheet khi bấm ra ngoài */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Tấm sổ trượt */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`relative z-10 w-full ${maxWidthClass} max-h-[90dvh] md:max-h-none md:h-full flex flex-col overflow-hidden rounded-t-2xl md:rounded-none border-t md:border-t-0 md:border-l sheet-panel animate-sheet-in outline-none`}
      >
        {/* Tay kéo mảnh trên Mobile */}
        <div className="flex justify-center pt-2.5 pb-1 md:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-[#785c38]/25 dark:bg-white/20" />
        </div>

        {/* Đầu bảng kiểu biên tập */}
        <div className="px-6 pt-3 pb-4 md:pt-6 border-b sheet-divider flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            {eyebrow && (
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#b94a24] dark:text-[#d9ef68]">
                {eyebrow}
              </p>
            )}
            <h2
              id={titleId}
              className="mt-1 font-serif text-2xl leading-tight font-normal text-[#231b15] dark:text-[#f1f5f9]"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-1.5 text-xs leading-relaxed text-[#736557] dark:text-[#8fa3bf]">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng"
            className="grid size-9 shrink-0 place-items-center rounded-full surface-pill border border-[#d6c8b0]/70 dark:border-white/10 text-[#5e5043] hover:text-[#231b15] dark:text-[#cbd5e1] dark:hover:text-white transition-colors"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Nội dung cuộn mượt bên trong */}
        <div className="flex-1 overflow-y-auto custom-scroll px-6 py-5">
          {children}
        </div>

        {/* Chân bảng cố định (tùy chọn) */}
        {footer && (
          <div className="px-6 py-4 border-t sheet-divider bg-[#f4ede0]/70 dark:bg-[#0e192b]/75 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
