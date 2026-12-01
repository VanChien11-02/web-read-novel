import React, { memo } from 'react';
import { CATEGORIES } from '../../data/mockBooks';

/**
 * Thanh lọc danh mục dạng Segmented Bar liền nhau với viền sắc nét.
 * Mobile: 1 hàng duy nhất cuộn ngang mượt (không rớt dòng chiếm diện tích).
 */
const CategoryTabs = memo(function CategoryTabs({
  activeCategory,
  onSelectCategory,
  isDarkMode,
}) {
  return (
    <nav className="w-full flex justify-center px-3 md:px-4 mt-1.5 md:mt-2 mb-0.5 md:mb-1 z-20">
      <div className="max-w-full overflow-x-auto no-scrollbar">
        <div
          className={`inline-flex flex-nowrap items-center border shadow-xs transition-colors duration-300 ${
            isDarkMode
              ? 'border-white/20 bg-stone-900/75 md:bg-stone-900/45 md:backdrop-blur-sm'
              : 'border-stone-700/60 bg-white/85 md:bg-white/70 md:backdrop-blur-sm'
          }`}
        >
          {CATEGORIES.map((cat, index) => {
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 md:px-5 py-1.5 md:py-2 text-[11px] md:text-sm font-bold tracking-wider uppercase transition-colors duration-200 select-none whitespace-nowrap relative flex-shrink-0 ${
                  index !== 0
                    ? isDarkMode
                      ? 'border-l border-white/20'
                      : 'border-l border-stone-700/60'
                    : ''
                } ${
                  isActive
                    ? isDarkMode
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-[#1b3574] text-white shadow-inner'
                    : isDarkMode
                    ? 'text-stone-300 hover:bg-white/10 hover:text-white'
                    : 'text-stone-800 hover:bg-stone-100 hover:text-black'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
});

export default CategoryTabs;
