import React, { useState } from 'react';
import { BookPlus } from 'lucide-react';
import SideSheet from '../common/SideSheet';
import { buildBookSpinePreview } from '../../utils/bookshelfMeta';

const PALETTES = [
  { name: 'Xanh Lá Cây', spine: '#2d6a4f', text: '#f8fafc', cover: '#d4ebd9' },
  { name: 'Vàng Đất Nắng', spine: '#c48943', text: '#261b0f', cover: '#fae3b3' },
  { name: 'Tím Hoa Cà', spine: '#7a7a97', text: '#f8fafc', cover: '#cbd2e1' },
  { name: 'Xanh Lam Cổ Vịt', spine: '#456a7d', text: '#f8fafc', cover: '#cbe1ec' },
  { name: 'Xám Rêu Cổ Điển', spine: '#8a8d86', text: '#1e293b', cover: '#e5e4de' },
  { name: 'Đỏ Mận Hoài Niệm', spine: '#582444', text: '#fdf2f8', cover: '#dfbfd2' },
];

export default function RequestBookModal({ isOpen, onClose, onSubmitBook }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [note, setNote] = useState('');

  const chosenPalette = PALETTES[paletteIndex] || PALETTES[0];
  const preview = buildBookSpinePreview({ title, author, palette: chosenPalette });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    const currentYear = new Date().getFullYear();
    const parsedYear = Number(year);
    const validYear =
      Number.isFinite(parsedYear) && parsedYear >= 1000 && parsedYear <= currentYear + 1
        ? Math.trunc(parsedYear)
        : currentYear;

    const newBook = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      author: author.trim(),
      category: 'sach-cua-ban',
      genre: 'TỦ SÁCH RIÊNG',
      bookType: 'Truyện dài',
      tagline: 'SÁCH CỦA BẠN',
      year: validYear,
      spineColor: chosenPalette.spine,
      spineTextColor: chosenPalette.text,
      coverBg: chosenPalette.cover,
      coverTextColor: chosenPalette.spine,
      coverAccentColor: '#b94a24',
      coverUrl: null,
      illustrationType: 'custom',
      badge: 'Sách Bạn Đã Thêm',
      shortSynopsis: note.trim() || 'Tác phẩm được thêm vào bộ sưu tập cá nhân của bạn.',
      synopsis: note.trim() || 'Tác phẩm được thêm vào bộ sưu tập cá nhân của bạn.',
      excerpt: '“Những trang sách mở ra chân trời mới, đưa ta qua những miền ký ức ngọt ngào và những giấc mơ không bao giờ tắt...”',
      pages: 180,
      chaptersCount: 10,
      publisher: 'Bộ Sưu Tập Của Bạn',
    };

    onSubmitBook(newBook);
    setTitle('');
    setAuthor('');
    setNote('');
    onClose();
  };

  return (
    <SideSheet
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="Tủ sách riêng"
      title="Thêm sách lên kệ"
      description="Tạo nhanh một cuốn sách cá nhân lưu ngay trên trình duyệt trong mục Sách của bạn."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Khung xem trước gáy sách & bìa mini cập nhật tức thì */}
        <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#f2eadb] dark:bg-[#0e192b] border border-[#dfd3be] dark:border-white/10">
          <div className="flex items-end gap-1.5 shrink-0" aria-hidden="true">
            <div
              className="relative w-7 h-24 rounded-sm overflow-hidden shadow-md flex items-center justify-center"
              style={{ backgroundColor: preview.spineColor, color: preview.textColor }}
            >
              <div className="absolute inset-0 book-spine-sheen pointer-events-none" />
              <span className="relative z-10 writing-vertical text-[8px] font-serif font-semibold truncate max-h-[82px] px-0.5">
                {preview.displayTitle}
              </span>
            </div>
            <div
              className="w-16 h-24 rounded-r-md rounded-l-xs shadow-md border-l-4 p-2 flex flex-col justify-between"
              style={{
                backgroundColor: preview.coverBg,
                borderLeftColor: preview.spineColor,
                color: preview.spineColor,
              }}
            >
              <span className="font-serif text-[9px] font-bold leading-tight line-clamp-3">
                {preview.displayTitle}
              </span>
              <span className="text-[7px] font-sans uppercase tracking-wider opacity-80 truncate">
                {preview.displayAuthor}
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#b94a24] dark:text-[#d9ef68]">
              Xem trước trên kệ
            </p>
            <p className="font-serif text-base leading-snug text-[#231b15] dark:text-[#f1f5f9] truncate">
              {preview.displayTitle}
            </p>
            <p className="text-xs text-[#736557] dark:text-[#8fa3bf] truncate">
              {preview.displayAuthor} · {year || '—'}
            </p>
            <p className="text-[11px] text-[#857566] dark:text-[#7c90ad]">
              Màu gáy: <span className="font-medium text-[#3f3124] dark:text-[#cbd5e1]">{preview.paletteName}</span>
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="request-book-title" className="sheet-label">
            Tên cuốn sách <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
          </label>
          <input
            id="request-book-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ví dụ: Bảy bước tới mùa hè"
            className="sheet-input px-3.5 py-2.5"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <label htmlFor="request-book-author" className="sheet-label">
              Tác giả <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
            </label>
            <input
              id="request-book-author"
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Nguyễn Nhật Ánh"
              className="sheet-input px-3.5 py-2.5"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="request-book-year" className="sheet-label">
              Năm xuất bản
            </label>
            <input
              id="request-book-year"
              type="number"
              min={1000}
              max={2100}
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="2015"
              className="sheet-input px-3.5 py-2.5 font-mono"
            />
          </div>
        </div>

        {/* Chọn gam màu gáy sách */}
        <div className="space-y-2">
          <span className="sheet-label">Màu sắc gáy sách</span>
          <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Chọn màu gáy sách">
            {PALETTES.map((p, idx) => {
              const isSelected = paletteIndex === idx;
              return (
                <button
                  key={p.name}
                  type="button"
                  aria-label={p.name}
                  aria-pressed={isSelected}
                  onClick={() => setPaletteIndex(idx)}
                  className={`size-8 rounded-full transition-transform border-2 ${
                    isSelected
                      ? 'scale-110 border-[#b94a24] dark:border-[#d9ef68] ring-2 ring-[#b94a24]/30 dark:ring-[#d9ef68]/30 shadow-sm'
                      : 'border-white/50 dark:border-white/15 hover:scale-105'
                  }`}
                  style={{ backgroundColor: p.spine }}
                  title={p.name}
                />
              );
            })}
          </div>
        </div>

        {/* Ghi chú hoặc tóm tắt ngắn */}
        <div className="space-y-1.5">
          <label htmlFor="request-book-note" className="sheet-label">
            Cảm nghĩ / Tóm tắt ngắn <span className="font-normal opacity-65">(tùy chọn)</span>
          </label>
          <textarea
            id="request-book-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Cuốn sách này gắn liền với kỷ niệm tuổi thơ của tôi..."
            className="sheet-input px-3.5 py-2.5 resize-none"
          />
        </div>

        {/* Nút hành động */}
        <div className="pt-2 flex items-center justify-end gap-2.5 border-t sheet-divider">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#5e5043] hover:bg-black/5 dark:text-[#cbd5e1] dark:hover:bg-white/10 transition-colors"
          >
            Hủy bỏ
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#b94a24] hover:bg-[#a23e1c] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] text-[#fffaf2] dark:text-[#0b1526] text-xs font-bold tracking-wide shadow-xs active:scale-[0.99] transition-all"
          >
            <BookPlus className="size-3.5" aria-hidden="true" />
            <span>Thêm vào kệ sách</span>
          </button>
        </div>
      </form>
    </SideSheet>
  );
}
