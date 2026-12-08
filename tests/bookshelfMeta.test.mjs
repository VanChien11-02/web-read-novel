import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countBooksByCategory,
  buildBookSpinePreview,
  getMobileCategoryActions,
} from '../src/utils/bookshelfMeta.js';

const SAMPLE_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'nguyen-nhat-anh', label: 'Nguyễn Nhật Ánh' },
  { id: 'sach-cua-ban', label: 'Sách của bạn' },
];

test('countBooksByCategory returns total for all, per-category counts, and 0 for empty categories', () => {
  const books = [
    { id: 'b1', category: 'nguyen-nhat-anh' },
    { id: 'b2', category: 'nguyen-nhat-anh' },
  ];
  const counts = countBooksByCategory(books, SAMPLE_CATEGORIES);
  assert.deepEqual(counts, { all: 2, 'nguyen-nhat-anh': 2, 'sach-cua-ban': 0 });
});

test('countBooksByCategory reflects newly added user books without double-counting', () => {
  const books = [
    { id: 'b1', category: 'nguyen-nhat-anh' },
    { id: 'u1', category: 'sach-cua-ban' },
  ];
  const counts = countBooksByCategory(books, SAMPLE_CATEGORIES);
  assert.equal(counts.all, 2);
  assert.equal(counts['sach-cua-ban'], 1);
});

test('buildBookSpinePreview falls back cleanly for blank strings and preserves Vietnamese diacritics', () => {
  const palette = { name: 'Xanh Lá Cây', spine: '#2d6a4f', text: '#f8fafc', cover: '#d4ebd9' };
  const blank = buildBookSpinePreview({ title: '   ', author: '', palette });
  assert.equal(blank.displayTitle, 'Tên cuốn sách của bạn');
  assert.equal(blank.displayAuthor, 'Tác giả');
  assert.equal(blank.spineColor, '#2d6a4f');
  assert.equal(blank.textColor, '#f8fafc');
  assert.equal(blank.coverBg, '#d4ebd9');
  assert.equal(blank.paletteName, 'Xanh Lá Cây');

  const populated = buildBookSpinePreview({
    title: '  Cho tôi xin một vé đi tuổi thơ  ',
    author: ' Nguyễn Nhật Ánh ',
    palette,
  });
  assert.equal(populated.displayTitle, 'Cho tôi xin một vé đi tuổi thơ');
  assert.equal(populated.displayAuthor, 'Nguyễn Nhật Ánh');
});

test('getMobileCategoryActions hides redundant personal chip when already on sach-cua-ban and shows add button', () => {
  assert.deepEqual(getMobileCategoryActions('nguyen-nhat-anh'), {
    showAddBook: false,
    showPersonalShortcut: true,
  });
  assert.deepEqual(getMobileCategoryActions('sach-cua-ban'), {
    showAddBook: true,
    showPersonalShortcut: false,
  });
});
