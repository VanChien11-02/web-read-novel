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
