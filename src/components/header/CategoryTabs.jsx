import React, { useState, useRef, useEffect, memo } from 'react';
import { BookMarked, ChevronDown, Check, Plus, MessageSquare } from 'lucide-react';
import { CATEGORIES } from '../../data/mockBooks';
import { getMobileCategoryActions } from '../../utils/bookshelfMeta';

/**
 * Thanh lọc danh mục kiểu biên tập:
 * - Desktop: Các tab danh mục kèm số lượng sách bên trái, Sách của bạn (+ Thêm sách) bên phải
 * - Mobile: Dropdown danh mục kèm số lượng bên trái, chip Sách của bạn + Góp ý bên phải
 */
const CategoryTabs = memo(function CategoryTabs({
  activeCategory,
  onSelectCategory,
  onOpenRequestBook,
  onOpenFeedback,
  categoryCounts = {},
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const mainCategories = CATEGORIES.filter((c) => c.id !== 'sach-cua-ban');
  const personalCategory = CATEGORIES.find((c) => c.id === 'sach-cua-ban');
  const activeCatObj =
    CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];
  const personalCount = categoryCounts['sach-cua-ban'];
  const mobileActions = getMobileCategoryActions(activeCategory);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleOutside);
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [mobileMenuOpen]);

  return (
    <nav
      aria-label="Danh mục sách"
      className="w-full max-w-[1380px] mx-auto px-4 md:px-8 pt-1.5 pb-2.5 relative z-20"
    >
      {/* ================= DESKTOP CATEGORY BAR ================= */}
      <div className="hidden lg:flex items-center justify-between gap-4 border-b border-[#dfd3be]/75 dark:border-white/10 pb-2.5">
        <div className="flex items-center gap-1.5">
          {mainCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count = categoryCounts[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#b94a24] text-[#fffaf2] dark:bg-[#d9ef68] dark:text-[#0b1526] shadow-xs'
                    : 'text-[#6a5b4d] hover:text-[#231b15] hover:bg-[#ebe1cf]/75 dark:text-[#8fa3bf] dark:hover:text-white dark:hover:bg-white/5'
                }`}
              >
                <span>{cat.label}</span>
                {typeof count === 'number' && (
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'opacity-85' : 'opacity-60'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bên phải: Sách của bạn + nút Thêm sách */}
        <div className="flex items-center gap-2">
          {activeCategory === 'sach-cua-ban' && onOpenRequestBook && (
            <button
              type="button"
              onClick={onOpenRequestBook}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#ebe0cc] hover:bg-[#dfd1b8] dark:bg-[#1c2d48] dark:hover:bg-[#253a5c] text-[#231b15] dark:text-[#e2e8f0] border border-[#d6c8b0] dark:border-white/10 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm sách</span>
            </button>
          )}

          {personalCategory && (
            <button
              type="button"
              onClick={() => onSelectCategory(personalCategory.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                activeCategory === personalCategory.id
                  ? 'bg-[#b94a24] text-[#fffaf2] dark:bg-[#d9ef68] dark:text-[#0b1526]'
                  : 'text-[#6a5b4d] hover:text-[#231b15] hover:bg-[#ebe1cf]/75 dark:text-[#8fa3bf] dark:hover:text-white dark:hover:bg-white/5'
              }`}
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>{personalCategory.label}</span>
              {typeof personalCount === 'number' && (
                <span
                  className={`font-mono text-[10px] ${
                    activeCategory === personalCategory.id ? 'opacity-85' : 'opacity-60'
                  }`}
                >
                  {personalCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      {/* ================= MOBILE CATEGORY BAR ================= */}
      <div className="flex lg:hidden items-center justify-between gap-2">
        {/* Dropdown chọn danh mục (tự co giãn theo chiều rộng còn lại) */}
        <div ref={dropdownRef} className="relative min-w-0 flex-1">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 max-w-full items-center gap-1.5 px-3.5 rounded-full text-xs font-semibold bg-[#b94a24] text-[#fffaf2] dark:bg-[#d9ef68] dark:text-[#0b1526] shadow-xs"
          >
            <span className="truncate">{activeCatObj.label}</span>
            {typeof categoryCounts[activeCatObj.id] === 'number' && (
              <span className="font-mono text-[10px] opacity-80 shrink-0">
                ({categoryCounts[activeCatObj.id]})
              </span>
            )}
            <ChevronDown
              className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                mobileMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {mobileMenuOpen && (
            <div className="absolute left-0 top-11 z-50 w-60 max-w-[calc(100vw-2rem)] rounded-2xl folio-card p-1.5 shadow-2xl animate-fade-in">
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat.id;
                const count = categoryCounts[cat.id];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                      isSelected
                        ? 'bg-[#b94a24]/15 text-[#b94a24] dark:bg-[#d9ef68]/20 dark:text-[#d9ef68] font-semibold'
                        : 'text-[#231b15] dark:text-[#e2e8f0] hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <span className="truncate">{cat.label}</span>
                    <span className="inline-flex items-center gap-1.5 shrink-0">
                      {typeof count === 'number' && (
                        <span className="font-mono text-[10px] opacity-65">{count}</span>
                      )}
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Bên phải Mobile: lối mở Sách của bạn (ẩn khi đang ở đúng tab đó) hoặc nút Thêm sách + Góp ý */}
        <div className="flex shrink-0 items-center gap-1.5">
          {mobileActions.showAddBook && onOpenRequestBook && (
            <button
              type="button"
              onClick={onOpenRequestBook}
              aria-label="Thêm sách vào kệ"
              title="Thêm sách vào kệ"
              className="inline-flex h-9 items-center gap-1 px-2.5 sm:px-3 rounded-full text-xs font-semibold bg-[#efe5d3] dark:bg-[#17263d] border border-[#d6c8b0] dark:border-white/10 text-[#231b15] dark:text-[#d9ef68]"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Thêm sách</span>
            </button>
          )}

          {mobileActions.showPersonalShortcut && (
            <button
              type="button"
              onClick={() => onSelectCategory('sach-cua-ban')}
              aria-label="Sách của bạn"
              title="Sách của bạn"
              className="inline-flex h-9 items-center gap-1.5 px-2.5 sm:px-3 rounded-full text-xs font-semibold bg-[#efe5d3] dark:bg-[#17263d] border border-[#d6c8b0] dark:border-white/10 text-[#4f4033] dark:text-[#cbd5e1] transition-colors"
            >
              <BookMarked className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Sách của bạn</span>
            </button>
          )}

          {onOpenFeedback && (
            <button
              type="button"
              onClick={onOpenFeedback}
              className="inline-flex h-9 items-center gap-1 px-2.5 sm:px-3 rounded-full text-xs font-semibold bg-[#efe5d3] dark:bg-[#17263d] border border-[#d6c8b0] dark:border-white/10 text-[#4f4033] dark:text-[#cbd5e1]"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#b94a24] dark:text-[#d9ef68] shrink-0" />
              <span>Góp ý</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
});

export default CategoryTabs;
