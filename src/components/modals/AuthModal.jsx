import React, { useState } from 'react';
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
} from 'lucide-react';
import SideSheet from '../common/SideSheet';

/**
 * Side Sheet Đăng nhập, Đăng ký và Quên mật khẩu (OTP Email)
 * theo ngôn ngữ phòng đọc giấy ngà / xanh đêm.
 */
function AuthSheetBody({ initialMode, onClose, onNotify }) {
  const [mode, setMode] = useState(initialMode); // 'login' | 'register' | 'forgot'
  const [otpSent, setOtpSent] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setOtpSent(false);
    setShowPassword(false);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    onNotify?.('Đã gửi form Đăng nhập (UI sẵn sàng kết nối Backend).');
    onClose();
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    onNotify?.('Đã gửi form Đăng ký tài khoản (UI sẵn sàng kết nối Backend).');
    onClose();
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    setOtpSent(true);
    onNotify?.(`Đã mô phỏng gửi mã OTP 6 số tới ${email || 'email của bạn'}.`);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    onNotify?.('Đã gửi yêu cầu đặt lại mật khẩu bằng OTP (UI sẵn sàng kết nối Backend).');
    switchMode('login');
  };

  const sheetTitle =
    mode === 'login'
      ? 'Chào mừng trở lại'
      : mode === 'register'
        ? 'Tạo tài khoản mới'
        : 'Đặt lại mật khẩu';

  const sheetDescription =
    mode === 'forgot'
      ? 'Khôi phục quyền truy cập nhanh bằng mã OTP 6 chữ số gửi về email đã đăng ký.'
      : 'Đồng bộ kệ sách cá nhân và vị trí nghe truyện giữa máy tính và điện thoại.';

  const primaryBtnClass =
    'w-full py-2.5 px-4 rounded-xl bg-[#b94a24] hover:bg-[#a23e1c] dark:bg-[#d9ef68] dark:hover:bg-[#cbe352] text-[#fffaf2] dark:text-[#0b1526] text-xs md:text-sm font-bold tracking-wide shadow-xs active:scale-[0.99] transition-all';

  return (
    <SideSheet
      isOpen
      onClose={onClose}
      eyebrow="Tài khoản phòng đọc"
      title={sheetTitle}
      description={sheetDescription}
      footer={(
        <div className="border-l-2 border-[#b94a24] dark:border-[#d9ef68] pl-3 text-[11px] leading-relaxed text-[#6b5c4e] dark:text-[#9cb0cc]">
          Bạn vẫn có thể đọc và nghe truyện bình thường mà không cần đăng nhập. Tài khoản chỉ dùng để đồng bộ tiến trình nghe giữa các thiết bị.
        </div>
      )}
    >
      <div className="space-y-5">
        {/* Tab gạch chân kiểu biên tập cho Đăng nhập / Đăng ký */}
        {mode !== 'forgot' ? (
          <div className="flex items-center gap-6 border-b sheet-divider">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`pb-2.5 -mb-px text-xs font-semibold border-b-2 transition-colors ${
                mode === 'login'
                  ? 'border-[#b94a24] text-[#b94a24] dark:border-[#d9ef68] dark:text-[#d9ef68]'
                  : 'border-transparent text-[#736557] hover:text-[#231b15] dark:text-[#8fa3bf] dark:hover:text-white'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`pb-2.5 -mb-px text-xs font-semibold border-b-2 transition-colors ${
                mode === 'register'
                  ? 'border-[#b94a24] text-[#b94a24] dark:border-[#d9ef68] dark:text-[#d9ef68]'
                  : 'border-transparent text-[#736557] hover:text-[#231b15] dark:text-[#8fa3bf] dark:hover:text-white'
              }`}
            >
              Đăng ký
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => switchMode('login')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#736557] hover:text-[#b94a24] dark:text-[#8fa3bf] dark:hover:text-[#d9ef68] transition-colors"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Quay lại đăng nhập</span>
          </button>
        )}

        {/* ================= FORM ĐĂNG NHẬP ================= */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="auth-login-email" className="sheet-label">
                Email <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
              </label>
              <div className="relative">
                <Mail className="size-4 text-[#857566] dark:text-[#7c90ad] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="auth-login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban-doc@example.com"
                  className="sheet-input pl-10 pr-3.5 py-2.5"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="auth-login-password" className="sheet-label">
                  Mật khẩu <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => switchMode('forgot')}
                  className="text-[11px] font-semibold text-[#b94a24] dark:text-[#d9ef68] hover:underline"
                >
                  Quên mật khẩu?
                </button>
              </div>
              <div className="relative">
                <Lock className="size-4 text-[#857566] dark:text-[#7c90ad] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="auth-login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu của bạn"
                  className="sheet-input pl-10 pr-10 py-2.5"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#736557] hover:text-[#231b15] dark:text-[#8fa3bf] dark:hover:text-white"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div className="pt-1">
              <button type="submit" className={primaryBtnClass}>
                Đăng nhập
              </button>
            </div>
          </form>
        )}

        {/* ================= FORM ĐĂNG KÝ ================= */}
        {mode === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="auth-register-name" className="sheet-label">
                Tên hiển thị <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
              </label>
              <div className="relative">
                <User className="size-4 text-[#857566] dark:text-[#7c90ad] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="auth-register-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Minh Anh"
                  className="sheet-input pl-10 pr-3.5 py-2.5"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="auth-register-email" className="sheet-label">
                Email <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
              </label>
              <div className="relative">
                <Mail className="size-4 text-[#857566] dark:text-[#7c90ad] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="auth-register-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban-doc@example.com"
                  className="sheet-input pl-10 pr-3.5 py-2.5"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="auth-register-password" className="sheet-label">
                Mật khẩu <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
              </label>
              <div className="relative">
                <Lock className="size-4 text-[#857566] dark:text-[#7c90ad] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="auth-register-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tối thiểu 8 ký tự"
                  className="sheet-input pl-10 pr-10 py-2.5"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#736557] hover:text-[#231b15] dark:text-[#8fa3bf] dark:hover:text-white"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div className="pt-1">
              <button type="submit" className={primaryBtnClass}>
                Tạo tài khoản
              </button>
            </div>
          </form>
        )}

        {/* ================= FORM QUÊN MẬT KHẨU (OTP EMAIL) ================= */}
        {mode === 'forgot' && !otpSent && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="auth-forgot-email" className="sheet-label">
                Email nhận mã OTP <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
              </label>
              <div className="relative">
                <Mail className="size-4 text-[#857566] dark:text-[#7c90ad] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="auth-forgot-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban-doc@example.com"
                  className="sheet-input pl-10 pr-3.5 py-2.5"
                />
              </div>
            </div>

            <button type="submit" className={primaryBtnClass}>
              Gửi mã OTP
            </button>
          </form>
        )}

        {mode === 'forgot' && otpSent && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div className="px-3.5 py-2.5 rounded-xl bg-[#efe5d3] dark:bg-[#1a2b44] border border-[#d6c8b0] dark:border-white/10 text-xs text-[#3f3124] dark:text-[#e2e8f0]">
              Mã OTP 6 chữ số đã được gửi tới <span className="font-semibold text-[#b94a24] dark:text-[#d9ef68]">{email}</span>.
            </div>

            <div className="space-y-1.5">
              <label htmlFor="auth-otp-code" className="sheet-label">
                Mã OTP (6 chữ số) <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
              </label>
              <input
                id="auth-otp-code"
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                className="sheet-input px-3.5 py-2.5 text-center font-mono text-base tracking-[0.42em]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="auth-new-password" className="sheet-label">
                Mật khẩu mới <span className="text-[#b94a24] dark:text-[#d9ef68]">*</span>
              </label>
              <div className="relative">
                <Lock className="size-4 text-[#857566] dark:text-[#7c90ad] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="auth-new-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Tối thiểu 8 ký tự"
                  className="sheet-input pl-10 pr-10 py-2.5"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#736557] hover:text-[#231b15] dark:text-[#8fa3bf] dark:hover:text-white"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-0.5">
              <button
                type="button"
                onClick={() => onNotify?.('Đã gửi lại mã OTP mới.')}
                className="font-semibold text-[#b94a24] dark:text-[#d9ef68] hover:underline"
              >
                Gửi lại mã OTP
              </button>
              <button
                type="button"
                onClick={() => setOtpSent(false)}
                className="text-[#736557] hover:text-[#231b15] dark:text-[#8fa3bf] dark:hover:text-white"
              >
                Đổi email khác
              </button>
            </div>

            <button type="submit" className={primaryBtnClass}>
              Xác nhận đổi mật khẩu
            </button>
          </form>
        )}
      </div>
    </SideSheet>
  );
}

export default function AuthModal({ isOpen, initialMode = 'login', onClose, onNotify }) {
  if (!isOpen) return null;

  return (
    <AuthSheetBody
      key={initialMode}
      initialMode={initialMode}
      onClose={onClose}
      onNotify={onNotify}
    />
  );
}
