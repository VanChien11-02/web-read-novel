export function createScrollLockManager() {
  let count = 0;
  let savedOverflow = '';

  return {
    lock(target) {
      if (!target?.style) return;
      if (count === 0) {
        savedOverflow = target.style.overflow || '';
        target.style.overflow = 'hidden';
      }
      count += 1;
    },
    unlock(target) {
      if (count <= 0) return;
      count -= 1;
      if (count === 0 && target?.style) {
        target.style.overflow = savedOverflow;
        savedOverflow = '';
      }
    },
    getCount() {
      return count;
    },
  };
}

export const bodyScrollLock = createScrollLockManager();

export function shouldCloseOnEscape(event, isOpen) {
  return Boolean(isOpen && event && event.key === 'Escape' && !event.defaultPrevented);
}

export const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function resolveFocusTrapTarget(focusableElements, activeElement, shiftKey) {
  const list = Array.isArray(focusableElements) ? focusableElements : [];
  if (list.length === 0) return activeElement || null;

  const first = list[0];
  const last = list[list.length - 1];
  const currentIndex = list.indexOf(activeElement);

  if (shiftKey) {
    if (currentIndex <= 0) return last;
    return null;
  }

  if (currentIndex === -1) return first;
  if (currentIndex === list.length - 1) return first;
  return null;
}
