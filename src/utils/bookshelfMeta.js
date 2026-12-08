const DEFAULT_PALETTE = {
  name: 'Xanh Lá Cây',
  spine: '#2d6a4f',
  text: '#f8fafc',
  cover: '#d4ebd9',
};

export function countBooksByCategory(books = [], categories = []) {
  const safeBooks = Array.isArray(books) ? books : [];
  const safeCategories = Array.isArray(categories) ? categories : [];
  const counts = {};

  for (const cat of safeCategories) {
    if (!cat?.id) continue;
    counts[cat.id] = cat.id === 'all' ? safeBooks.length : 0;
  }

  for (const book of safeBooks) {
    if (book?.category && Object.prototype.hasOwnProperty.call(counts, book.category) && book.category !== 'all') {
      counts[book.category] += 1;
    }
  }

  return counts;
}

export function buildBookSpinePreview({ title = '', author = '', palette } = {}) {
  const activePalette = { ...DEFAULT_PALETTE, ...(palette || {}) };
  const cleanTitle = typeof title === 'string' ? title.trim() : '';
  const cleanAuthor = typeof author === 'string' ? author.trim() : '';

  return {
    displayTitle: cleanTitle || 'Tên cuốn sách của bạn',
    displayAuthor: cleanAuthor || 'Tác giả',
    spineColor: activePalette.spine,
    textColor: activePalette.text,
    coverBg: activePalette.cover,
    paletteName: activePalette.name,
  };
}

export function getMobileCategoryActions(activeCategory) {
  const isPersonal = activeCategory === 'sach-cua-ban';
  return {
    showAddBook: isPersonal,
    showPersonalShortcut: !isPersonal,
  };
}
