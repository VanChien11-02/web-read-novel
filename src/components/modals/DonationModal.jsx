import React, { useState } from 'react';
import { Copy, Check, Coffee } from 'lucide-react';
import SideSheet from '../common/SideSheet';

const ACCOUNT_TEXT = '0123456789 - NGUYEN VAN A - MB BANK';

export default function DonationModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(ACCOUNT_TEXT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SideSheet
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="Mời tách trà"
      title="Ủng hộ phòng đọc"
      description="Dự án phi lợi nhuận lưu giữ một góc đọc sách yên tĩnh, hoài niệm dành cho những ai yêu mến văn học Việt Nam."
      footer={(
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 px-4 rounded-xl bg-[#b94a24] hover:bg-[#a23e1c] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] text-[#fffaf2] dark:text-[#0b1526] text-xs font-bold tracking-wide transition-colors"
        >
          Đóng &amp; tiếp tục đọc sách
        </button>
      )}
    >
      <div className="space-y-5">
        {/* Khung thẻ mời tách trà & mã QR biên tập */}
        <div className="rounded-2xl border border-[#dfd3be] dark:border-white/10 bg-[#f2eadb]/85 dark:bg-[#0e192b] p-5 flex flex-col items-center text-center gap-3">
          <div className="w-44 h-44 rounded-xl bg-[#fffdf8] dark:bg-[#16253b] border border-[#d6c8b0] dark:border-white/15 p-3 shadow-sm flex flex-col items-center justify-center gap-2">
            <div className="size-11 rounded-full bg-[#b94a24]/12 dark:bg-[#d9ef68]/15 flex items-center justify-center text-[#b94a24] dark:text-[#d9ef68]">
              <Coffee className="size-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-serif text-sm font-semibold text-[#231b15] dark:text-[#f1f5f9]">
                Tặng một tách trà ấm
              </p>
              <p className="mt-0.5 text-[11px] text-[#736557] dark:text-[#8fa3bf]">
                Mã QR MoMo / Ngân hàng
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#5e5043] dark:text-[#b7c7de] max-w-xs">
            Mọi đóng góp nhỏ đều giúp duy trì máy chủ, bổ sung thêm tác phẩm và giữ trang hoàn toàn không quảng cáo.
          </p>
        </div>

        {/* Khối thông tin chuyển khoản kèm nút sao chép rõ ràng */}
        <div className="rounded-xl border border-[#dfd3be] dark:border-white/10 bg-[#f2eadb]/70 dark:bg-[#0e192b] p-3.5 flex items-center justify-between gap-3">
          <div className="min-w-0 text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#857566] dark:text-[#7c90ad]">
              Chuyển khoản ngân hàng
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#231b15] dark:text-[#f1f5f9]">
              MB BANK · 0123456789
            </p>
            <p className="text-[11px] text-[#736557] dark:text-[#8fa3bf]">
              KỆ SÁCH TUỔI THƠ
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex shrink-0 items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
              copied
                ? 'bg-[#b94a24] border-[#b94a24] text-[#fffaf2] dark:bg-[#d9ef68] dark:border-[#d9ef68] dark:text-[#0b1526]'
                : 'surface-pill border-[#d6c8b0] dark:border-white/10 hover:opacity-90'
            }`}
          >
            {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
            <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
          </button>
        </div>
      </div>
    </SideSheet>
  );
}
