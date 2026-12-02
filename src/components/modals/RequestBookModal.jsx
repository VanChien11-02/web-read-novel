import React, { useState } from 'react';
import { X, BookPlus, Sparkles } from 'lucide-react';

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
  const [year, setYear] = useState(new Date().getFullYear());
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    const chosenPalette = PALETTES[paletteIndex];
    const newBook = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      author: author.trim(),
      category: 'sach-cua-ban',
      genre: 'TỦ SÁCH RIÊNG',
      bookType: 'Truyện dài',
      tagline: 'SÁCH CỦA BẠN',
      year: Number(year) || new Date().getFullYear(),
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#faf7f0] dark:bg-[#1a2333] rounded-2xl shadow-2xl border border-stone-300/60 dark:border-white/10 overflow-hidden flex flex-col z-10">
        {/* Header Modal */}
        <div className="px-6 py-4 border-b border-stone-200/80 dark:border-white/10 flex items-center justify-between bg-stone-100/50 dark:bg-stone-900/40">
          <div className="flex items-center gap-2 text-stone-800 dark:text-stone-100 font-serif font-semibold">
            <BookPlus className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Yêu cầu thêm sách</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Tên cuốn sách <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ví dụ: Bảy bước tới mùa hè"
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Tác giả <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Nguyễn Nhật Ánh"
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Năm xuất bản
              </label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2015"
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
            </div>
          </div>

          {/* Chọn gam màu gáy sách */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-2">
              Màu sắc gáy sách
            </label>
            <div className="flex items-center gap-2.5">
              {PALETTES.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPaletteIndex(idx)}
                  className={`w-7 h-7 rounded-full transition-transform border-2 ${
                    paletteIndex === idx
                      ? 'scale-125 border-emerald-600 shadow-md ring-2 ring-emerald-400/40'
                      : 'border-transparent hover:scale-110'
                  }`}
                  style={{ backgroundColor: p.spine }}
                  title={p.name}
                />
              ))}
            </div>
          </div>

          {/* Ghi chú hoặc lời nhắn */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Cảm nghĩ / Tóm tắt ngắn (tùy chọn)
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Cuốn sách này gắn liền với kỷ niệm tuổi thơ của tôi..."
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-emerald-500/40 resize-none"
            />
          </div>

          {/* Nút Submit */}
          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-white/10"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-md active:scale-95 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Thêm vào kệ sách
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
