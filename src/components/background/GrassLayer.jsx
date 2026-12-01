import React, { memo } from 'react';

const GrassLayer = memo(function GrassLayer({ isDarkMode }) {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden select-none -z-5 h-32 md:h-64"
      style={{ contain: 'layout style paint' }}
    >
      {/* Vầng sáng cỏ mờ đáy màn hình (gradient thuần, bỏ blur-2xl tốn GPU) */}
      <div
        className={`absolute bottom-0 inset-x-0 h-28 md:h-36 transition-colors duration-700 ${
          isDarkMode
            ? 'bg-gradient-to-t from-emerald-950/65 via-slate-900/30 to-transparent'
            : 'bg-gradient-to-t from-[#8cb96d]/65 via-[#b6dba1]/25 to-transparent'
        }`}
      />

      {/* Lớp ngọn cỏ SVG mỹ thuật đa tầng */}
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="grassGradBack" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isDarkMode ? '#064e3b' : '#a9cf82'}
              stopOpacity={isDarkMode ? '0.35' : '0.55'}
            />
            <stop
              offset="100%"
              stopColor={isDarkMode ? '#022c22' : '#69994c'}
              stopOpacity={isDarkMode ? '0.6' : '0.85'}
            />
          </linearGradient>

          <linearGradient id="grassGradFront" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isDarkMode ? '#047857' : '#95c669'}
              stopOpacity={isDarkMode ? '0.5' : '0.75'}
            />
            <stop
              offset="100%"
              stopColor={isDarkMode ? '#064e3b' : '#55833b'}
              stopOpacity={isDarkMode ? '0.8' : '0.95'}
            />
          </linearGradient>

          <linearGradient id="mistGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDarkMode ? '#0f172a' : '#fcfaf2'} stopOpacity="0" />
            <stop offset="100%" stopColor={isDarkMode ? '#022c22' : '#88b868'} stopOpacity="0.4" />
          </linearGradient>
        </defs>

        <path
          d="M0,220 
             C60,190 90,260 140,210 
             C190,170 230,240 280,195 
             C340,150 380,230 440,180 
             C500,140 550,220 620,185 
             C690,150 740,230 800,190 
             C860,150 910,230 970,175 
             C1030,130 1080,220 1150,180 
             C1220,140 1280,230 1340,190 
             C1390,160 1420,210 1440,200 
             L1440,320 L0,320 Z"
          fill="url(#grassGradBack)"
        />

        <g fill="url(#grassGradFront)">
          <path d="M40,320 Q55,200 70,170 Q75,230 90,320 Z" opacity="0.6" />
          <path d="M60,320 Q80,180 105,150 Q105,230 120,320 Z" opacity="0.75" />
          <path d="M95,320 Q120,210 135,185 Q135,245 150,320 Z" opacity="0.6" />
          <path d="M220,320 Q240,175 260,140 Q270,220 290,320 Z" opacity="0.7" />
          <path d="M250,320 Q275,190 300,165 Q310,230 325,320 Z" opacity="0.8" />
          <path d="M410,320 Q430,180 455,145 Q465,220 480,320 Z" opacity="0.7" />
          <path d="M445,320 Q475,160 500,135 Q515,210 530,320 Z" opacity="0.85" />
          <path d="M485,320 Q515,195 535,170 Q545,230 560,320 Z" opacity="0.6" />
          <path d="M670,320 Q690,170 715,135 Q730,220 750,320 Z" opacity="0.8" />
          <path d="M710,320 Q735,190 755,160 Q770,235 785,320 Z" opacity="0.65" />
          <path d="M890,320 Q915,165 940,130 Q955,215 970,320 Z" opacity="0.85" />
          <path d="M930,320 Q955,185 980,155 Q990,225 1010,320 Z" opacity="0.7" />
          <path d="M1120,320 Q1145,170 1170,140 Q1185,215 1205,320 Z" opacity="0.8" />
          <path d="M1160,320 Q1190,195 1215,165 Q1230,230 1245,320 Z" opacity="0.65" />
          <path d="M1320,320 Q1345,180 1370,150 Q1385,220 1405,320 Z" opacity="0.75" />
          <path d="M1365,320 Q1390,200 1415,175 Q1425,235 1440,320 Z" opacity="0.8" />
        </g>

        <rect x="0" y="240" width="1440" height="80" fill="url(#mistGrad)" />
      </svg>
    </div>
  );
});

export default GrassLayer;
