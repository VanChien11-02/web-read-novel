import React, { memo } from 'react';

const ArchedWindowBackdrop = memo(function ArchedWindowBackdrop({ isDarkMode }) {
  return (
    <div
      className="absolute inset-x-0 top-0 -bottom-3 lg:-top-8 lg:-bottom-16 flex items-end justify-center pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      <div className="reading-room-panel hidden lg:block absolute left-0 top-[13%] bottom-[5%] w-[32%]" />
      <div className="reading-room-panel hidden md:block absolute right-0 top-0 bottom-[5%] w-[20%] lg:-top-[9%]" />

      {/* Cửa sổ vòm chính ở giữa-lệch phải nhẹ */}
      <svg
        viewBox="0 0 380 340"
        className="relative h-full w-auto max-w-full lg:translate-x-[8%] lg:scale-x-[.86]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Trời ngoài cửa sổ - Light mode */}
          <linearGradient id="winLightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b8cdd0" />
            <stop offset="54%" stopColor="#e0e9db" />
            <stop offset="100%" stopColor="#f3dfaa" />
          </linearGradient>

          {/* Trời ngoài cửa sổ - Dark mode */}
          <linearGradient id="winNightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#445476" />
            <stop offset="58%" stopColor="#354461" />
            <stop offset="100%" stopColor="#63777e" />
          </linearGradient>

          <linearGradient id="windowTrim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isDarkMode ? '#415a70' : '#fff4d6'} />
            <stop offset="55%" stopColor={isDarkMode ? '#243b4c' : '#d6bd90'} />
            <stop offset="100%" stopColor={isDarkMode ? '#395767' : '#f3dfb5'} />
          </linearGradient>

          {/* Tia nắng / ánh trăng xiên qua kính */}
          <linearGradient id="sunBeam" x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0%"
              stopColor={isDarkMode ? '#93c5fd' : '#fffdf5'}
              stopOpacity={isDarkMode ? '0.16' : '0.38'}
            />
            <stop
              offset="100%"
              stopColor={isDarkMode ? '#93c5fd' : '#fffdf5'}
              stopOpacity="0"
            />
          </linearGradient>

          {/* Bóng hắt chiều sâu hốc cửa sổ */}
          <linearGradient id="windowRecessShade" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isDarkMode ? '#040914' : '#5e4626'}
              stopOpacity={isDarkMode ? '0.42' : '0.2'}
            />
            <stop
              offset="28%"
              stopColor={isDarkMode ? '#040914' : '#5e4626'}
              stopOpacity="0"
            />
          </linearGradient>

          <clipPath id="windowGlassClip">
            <path d="M68,312 V136 C68,72 118,26 190,26 C262,26 312,72 312,136 V312 Z" />
          </clipPath>
        </defs>

        {/* Bóng đổ của khung cửa sổ lên tường */}
        <path
          d="M44,322 V134 C44,56 108,3 190,3 C272,3 336,56 336,134 V322 Z"
          fill={isDarkMode ? '#080f2390' : '#a0825038'}
        />

        {/* Khung vòm ngoài (Outer molding) */}
        <path
          d="M50,320 V134 C50,60 112,9 190,9 C268,9 330,60 330,134 V320 Z"
          fill="url(#windowTrim)"
          stroke={isDarkMode ? '#5c79904d' : '#fffae8'}
          strokeWidth="2"
        />

        {/* Viền vát khung trong */}
        <path
          d="M60,315 V135 C60,66 116,19 190,19 C264,19 320,66 320,135 V315 Z"
          fill={isDarkMode ? '#132638' : '#9d8b68'}
        />

        {/* Kính cửa sổ & Phong cảnh bên ngoài */}
        <g clipPath="url(#windowGlassClip)">
          {/* Bầu trời */}
          <rect
            x="60"
            y="20"
            width="260"
            height="300"
            fill={isDarkMode ? 'url(#winNightSky)' : 'url(#winLightSky)'}
          />

          {/* Mây / Vầng sáng trời */}
          {!isDarkMode ? (
            <g opacity="0.16">
              <ellipse cx="145" cy="95" rx="58" ry="22" fill="#ffffff" />
              <ellipse cx="235" cy="118" rx="46" ry="18" fill="#ffffff" />
            </g>
          ) : (
            <g>
              {/* Vầng hào quang mặt trăng */}
              <circle cx="238" cy="95" r="38" fill="#93c5fd" opacity="0.09" />
              {/* Trăng lưỡi liềm dịu mắt */}
              <path
                d="M242,78 A18,18 0 1,0 256,105 A14,14 0 1,1 242,78 Z"
                fill="#e2e8f0"
                opacity="0.72"
              />
              {/* Đốm sao nhỏ */}
              <circle cx="115" cy="82" r="1.5" fill="#d9ef68" opacity="0.7" />
              <circle cx="148" cy="64" r="1.2" fill="#e2e8f0" opacity="0.65" />
              <circle cx="182" cy="96" r="1.4" fill="#e2e8f0" opacity="0.5" />
              <circle cx="272" cy="126" r="1.2" fill="#e2e8f0" opacity="0.55" />
              <circle cx="128" cy="130" r="1" fill="#e2e8f0" opacity="0.45" />
            </g>
          )}

          {/* Đồi cây / Đồi cỏ xa mờ qua khung cửa sổ */}
          <path
            d="M60,252 Q125,204 192,230 Q255,250 320,219 V320 H60 Z"
            fill={isDarkMode ? '#354e61' : '#a8bda2'}
            opacity="0.85"
          />
          <path
            d="M60,283 Q128,244 199,270 Q255,291 320,256 V320 H60 Z"
            fill={isDarkMode ? '#243b50' : '#7f9e91'}
          />
          <path
            d="M60,320 V286 L82,241 L104,289 L119,258 L144,308 L161,281 L184,320 Z M218,320 L243,284 L258,303 L284,252 L303,290 L320,276 V320 Z"
            fill={isDarkMode ? '#1d3448' : '#5a8a83'}
          />

          {/* Tia nắng / Ánh trăng xiên nhẹ trên mặt kính */}
          <polygon points="75,25 136,25 287,312 220,312" fill="url(#sunBeam)" />
          <polygon points="164,25 195,25 320,248 286,248" fill="url(#sunBeam)" />

          {/* Bóng hắt đỉnh vòm tạo cảm giác cửa sổ thụt sâu vào tường */}
          <rect x="60" y="20" width="260" height="120" fill="url(#windowRecessShade)" />
        </g>

        {/* Thanh chia đố cửa sổ (Sash bars) */}
        <line
          x1="190"
          y1="24"
          x2="190"
          y2="314"
          stroke={isDarkMode ? '#263b55' : '#c7b695'}
          strokeWidth="6"
        />
        <line
          x1="66"
          y1="146"
          x2="314"
          y2="146"
          stroke={isDarkMode ? '#263b55' : '#c7b695'}
          strokeWidth="5"
        />

        {/* Bệ cửa vát, lộ ra dưới thanh kệ sách */}
        <path d="M68,312 H312 L340,328 H40 Z" fill="url(#windowTrim)" />
        <rect x="40" y="328" width="300" height="8" rx="2" fill={isDarkMode ? '#1f3548' : '#c4a77b'} />
        <path d="M52,337 H328" stroke={isDarkMode ? '#070f20' : '#a38960'} strokeOpacity=".35" />
      </svg>
    </div>
  );
});

export default ArchedWindowBackdrop;
