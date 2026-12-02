import React, { useState, useRef, useEffect, memo } from 'react';
import { BookMarked, ChevronDown, Check, Plus, User } from 'lucide-react';
import { CATEGORIES } from '../../data/mockBooks';

/**
 * Thanh lọc danh mục:
 * - Desktop: 4 tab bên trái, tab "Sách của bạn" bên phải (+ nút thêm sách khi đang ở tab Sách của bạn)
 * - Mobile: Dropdown pill danh mục bên trái + nút "Sách của bạn" & "Tài khoản" bên phải
 */
const CategoryTabs = memo(function CategoryTabs({
  activeCategory,
  onSelectCategory,
  onOpenRequestBook,
  onOpenAuth,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const mainCategories = CATEGORIES.filter((c) => c.id !== 'sach-cua-ban');
  const personalCategory = CATEGORIES.find((c) => c.id === 'sach-cua-ban');
  const activeCatObj =
    CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [mobileMenuOpen]);

  return (
    <nav className="w-full max-w-[1380px] mx-auto px-4 md:px-8 pt-2 pb-3 relative z-20">
      {/* ================= DESKTOP CATEGORY BAR ================= */}
      <div className="hidden lg:flex items-center justify-between gap-4 border-b border-[#dfd3be] dark:border-white/5 pb-3">
        <div className="flex items-center gap-2">
          {mainCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#b94a24] text-white dark:bg-[#d9ef68] dark:text-[#0b1526] shadow-xs'
                    : 'text-[#6a5b4d] hover:text-[#231b15] hover:bg-[#ebe1cf]/70 dark:text-[#8fa3bf] dark:hover:text-white dark:hover:bg-white/5'
                }`}
              >
                {cat.label}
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
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#ebe0cc] hover:bg-[#dfd1b8] dark:bg-[#1c2d48] dark:hover:bg-[#253a5c] text-[#231b15] dark:text-[#e2e8f0] transition-colors"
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
                  ? 'bg-[#b94a24] text-white dark:bg-[#d9ef68] dark:text-[#0b1526]'
                  : 'text-[#6a5b4d] hover:text-[#231b15] hover:bg-[#ebe1cf]/70 dark:text-[#8fa3bf] dark:hover:text-white dark:hover:bg-white/5'
              }`}
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>{personalCategory.label}</span>
            </button>
          )}
        </div>
      </div>

      {/* ================= MOBILE CATEGORY BAR ================= */}
      <div className="flex lg:hidden items-center justify-between gap-2">
        {/* Dropdown chọn danh mục */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#b94a24] text-white dark:bg-[#d9ef68] dark:text-[#0b1526] shadow-xs"
          >
            <span>{activeCatObj.label}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${
                mobileMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {mobileMenuOpen && (
            <div className="absolute left-0 top-11 z-50 w-56 rounded-2xl surface-card p-1.5 shadow-2xl animate-fade-in">
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                      isSelected
                        ? 'bg-[#b94a24]/15 text-[#b94a24] dark:bg-[#d9ef68]/20 dark:text-[#d9ef68] font-semibold'
                        : 'text-[#231b15] dark:text-[#e2e8f0] hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{cat.label}</span>
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Nút nhanh bên phải trên Mobile: Sách của bạn & Tài khoản */}
        <div className="flex items-center gap-2">
          {activeCategory === 'sach-cua-ban' && onOpenRequestBook && (
            <button
              type="button"
              onClick={onOpenRequestBook}
              aria-label="Thêm sách vào kệ"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[#ebe0cc] dark:bg-[#17263d] border border-[#d6c9b3] dark:border-white/10 text-[#231b15] dark:text-[#d9ef68]"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onSelectCategory('sach-cua-ban')}
            title="Sách của bạn"
            aria-label="Sách của bạn"
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
              activeCategory === 'sach-cua-ban'
                ? 'bg-[#b94a24] text-white border-transparent dark:bg-[#d9ef68] dark:text-[#0b1526]'
                : 'bg-[#e9dfcd] dark:bg-[#17263d] border-[#d6c9b3] dark:border-white/10 text-[#6a5b4d] dark:text-[#b7c7de]'
            }`}
          >
            <BookMarked className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            title="Đăng nhập / Tài khoản"
            aria-label="Đăng nhập hoặc đăng ký tài khoản"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#e9dfcd] dark:bg-[#17263d] border border-[#d6c9b3] dark:border-white/10 text-[#6a5b4d] dark:text-[#b7c7de]"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
});

export default CategoryTabs;
