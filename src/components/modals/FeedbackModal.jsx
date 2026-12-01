import React, { useState } from 'react';
import { X, MessageSquareQuote, Send, Sparkles } from 'lucide-react';

const FEEDBACK_TYPES = [
  { id: 'request-book', label: 'Đề xuất thêm sách' },
  { id: 'ui-ux', label: 'Góp ý giao diện' },
  { id: 'report-error', label: 'Báo lỗi nội dung' },
  { id: 'other', label: 'Ý kiến khác' },
];

export default function FeedbackModal({ isOpen, onClose, onSubmitFeedback }) {
  const [name, setName] = useState('');
  const [feedbackType, setFeedbackType] = useState('request-book');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const feedbackData = {
      id: `feedback-${Date.now()}`,
      name: name.trim() || 'Bạn đọc ẩn danh',
      type: feedbackType,
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    onSubmitFeedback(feedbackData);
    setName('');
    setTitle('');
    setContent('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#faf7f0] dark:bg-[#1a2333] rounded-2xl shadow-2xl border border-stone-300/60 dark:border-white/10 overflow-hidden flex flex-col z-10">
        {/* Header Modal */}
        <div className="px-6 py-4 border-b border-stone-200/80 dark:border-white/10 flex items-center justify-between bg-stone-100/50 dark:bg-stone-900/40">
          <div className="flex items-center gap-2 text-stone-800 dark:text-stone-100 font-serif font-semibold">
            <MessageSquareQuote className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Góp ý & Phản hồi</span>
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
          {/* Phân loại góp ý */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              Chủ đề góp ý
            </label>
            <div className="grid grid-cols-2 gap-2">
              {FEEDBACK_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFeedbackType(t.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border text-left transition-colors ${
                    feedbackType === t.id
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-semibold'
                      : 'border-stone-300 dark:border-white/10 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Tên / Nickname (tùy chọn)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Bạn đọc..."
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                {feedbackType === 'request-book' ? 'Tên cuốn sách' : 'Tiêu đề'} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={feedbackType === 'request-book' ? 'Bảy bước tới mùa hè' : 'Ý kiến của bạn'}
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
            </div>
          </div>

          {/* Nội dung chi tiết */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Nội dung góp ý / Lời nhắn <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={3}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Chia sẻ cảm nghĩ, đề xuất tính năng hoặc lý do bạn yêu thích cuốn sách này..."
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
              <Send className="w-3.5 h-3.5" />
              Gửi góp ý
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
