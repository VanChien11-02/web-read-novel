import React, { memo } from 'react';

const BOKEH_DOTS = [
  { top: '22%', left: '15%', size: 'w-2 h-2' },
  { top: '35%', left: '8%', size: 'w-2.5 h-2.5' },
  { top: '48%', left: '22%', size: 'w-2 h-2' },
  { top: '28%', left: '45%', size: 'w-2 h-2' },
  { top: '42%', left: '60%', size: 'w-2.5 h-2.5' },
  { top: '32%', left: '78%', size: 'w-2 h-2' },
  { top: '45%', left: '88%', size: 'w-2 h-2' },
];

const AmbientAtmosphere = memo(function AmbientAtmosphere({ isDarkMode }) {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10"
      style={{ contain: 'strict' }}
    >
      {/* Lớp nền Gradient tổng thể */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isDarkMode
            ? 'bg-gradient-to-b from-[#09111e] via-[#101b2d] to-[#0e241b]'
            : 'bg-gradient-to-b from-[#ebf3fa] via-[#fdfbf6] to-[#d8ebc8]'
        }`}
      />

      {/* Ánh sáng vầng thái dương / mặt trăng bằng radial-gradient thuần (0% tốn GPU blur) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDarkMode
            ? 'radial-gradient(ellipse 65% 45% at 50% 35%, rgba(99, 102, 241, 0.14) 0%, rgba(20, 184, 166, 0.06) 45%, transparent 75%)'
            : 'radial-gradient(ellipse 65% 45% at 50% 35%, rgba(253, 230, 138, 0.42) 0%, rgba(254, 215, 170, 0.2) 45%, transparent 75%)',
        }}
      />

      {/* Các hạt bụi nắng bokeh nhẹ (ẩn trên Mobile để tiết kiệm GPU & gọn màn hình) */}
      <div className="hidden md:block absolute inset-0">
        {BOKEH_DOTS.map((particle, idx) => (
          <div
            key={idx}
            className={`absolute rounded-full pointer-events-none ${
              isDarkMode ? 'bg-cyan-200/25' : 'bg-amber-200/65'
            } ${particle.size}`}
            style={{
              top: particle.top,
              left: particle.left,
            }}
          />
        ))}
      </div>
    </div>
  );
});

export default AmbientAtmosphere;
