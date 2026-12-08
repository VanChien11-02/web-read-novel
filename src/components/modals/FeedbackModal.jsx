import React, { useState } from 'react';
import { Send } from 'lucide-react';
import SideSheet from '../common/SideSheet';

const FEEDBACK_TYPES = [
  { id: 'request-book', label: 'Đề xuất thêm sách' },
  { id: 'ui-ux', label: 'Góp ý giao diện' },
  { id: 'report-error', label: 'Báo lỗi nội dung' },
  { id: 'other', label: 'Ý kiến khác' },
];

const MAX_CONTENT_LENGTH = 500;

export default function FeedbackModal({ isOpen, onClose, onSubmitFeedback }) {
  const [name, setName] = useState('');
  const [feedbackType, setFeedbackType] = useState('request-book');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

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
    <SideSheet
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="Góp ý & phản hồi"
      title="Gửi lời nhắn cho phòng đọc"
      description="Đề xuất cuốn sách bạn muốn thấy trên kệ, góp ý về trải nghiệm đọc hoặc báo lỗi nhỏ."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Phân loại góp ý */}
        <div className="space-y-2">
          <span className="sheet-label">Chủ đề góp ý</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Chủ đề góp ý">
            {FEEDBACK_TYPES.map((t) => {
              const isSelected = feedbackType === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setFeedbackType(t.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    isSelected
                      ? 'bg-[#b94a24] border-[#b94a24] text-[#fffaf2] dark:bg-[#d9ef68] dark:border-[#d9ef68] dark:text-[#0b1526]'
                      : 'surface-pill border-[#d6c8b0]/80 dark:border-white/10 hover:opacity-90'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tên & Tiêu đề: 1 cột trên mobile, 2 cột từ sm trở lên */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <label htmlFor="feedback-name" className="sheet-label">
              Tên / Bút danh <span className="font-normal opacity-65">(tùy chọn)</span>
            </label>
            <input
              id="feedback-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Bạn đọc..."
              className="sheet-input px-3.5 py-2.5"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="feedback-title" className="sheet-label">
              {feedbackType === 'request-book' ? 'Tên cuốn sách' : 'Tiêu đề'}{' '}
              <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
            </label>
            <input
              id="feedback-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={feedbackType === 'request-book' ? 'Bảy bước tới mùa hè' : 'Ý kiến của bạn'}
              className="sheet-input px-3.5 py-2.5"
            />
          </div>
        </div>

        {/* Nội dung chi tiết + đếm ký tự */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="feedback-content" className="sheet-label">
              Nội dung góp ý <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
            </label>
            <span className="font-mono text-[11px] text-[#857566] dark:text-[#7c90ad]">
              {content.length}/{MAX_CONTENT_LENGTH}
            </span>
          </div>
          <textarea
            id="feedback-content"
            rows={4}
            required
            maxLength={MAX_CONTENT_LENGTH}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Chia sẻ cảm nghĩ, đề xuất tính năng hoặc lý do bạn yêu thích cuốn sách này..."
            className="sheet-input px-3.5 py-2.5 resize-none"
          />
        </div>

        {/* Hàng nút hành động */}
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
            <Send className="size-3.5" aria-hidden="true" />
            <span>Gửi góp ý</span>
          </button>
        </div>
      </form>
    </SideSheet>
  );
}
