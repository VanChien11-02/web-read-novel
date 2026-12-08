import React, { useState, useEffect } from 'react';
import {
  X,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  KeyRound,
  ArrowLeft,
  CloudCog,
} from 'lucide-react';

/**
 * Modal giao diện Đăng nhập, Đăng ký và Quên mật khẩu (OTP Email).
 * Chỉ xử lý giao diện & chuyển đổi trạng thái UI phía Frontend (chưa gắn nghiệp vụ Backend).
 */
export default function AuthModal({ isOpen, initialMode = 'login', onClose, onNotify }) {
  const [mode, setMode] = useState(initialMode); // 'login' | 'register' | 'forgot'
  const [otpSent, setOtpSent] = useState(false);

  // Form states (UI only)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Đồng bộ tab khi mở Modal từ nút Đăng nhập hoặc Đăng ký
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setOtpSent(false);
      setShowPassword(false);
    }
  }, [isOpen, initialMode]);

  // Đóng Modal bằng phím ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#faf7f0] dark:bg-[#1a2333] rounded-2xl shadow-2xl border border-stone-300/60 dark:border-white/10 overflow-hidden flex flex-col z-10">
        {/* ================= HEADER MODAL ================= */}
        <div className="px-6 py-4 border-b border-stone-200/80 dark:border-white/10 flex items-center justify-between bg-stone-100/50 dark:bg-stone-900/40">
          <div className="flex items-center gap-2 text-stone-800 dark:text-stone-100 font-serif font-semibold">
            {mode === 'forgot' ? (
              <KeyRound className="w-5 h-5 text-[#1b3574] dark:text-blue-400" />
            ) : (
              <User className="w-5 h-5 text-[#1b3574] dark:text-blue-400" />
            )}
            <span>
              {mode === 'login' && 'Đăng nhập tài khoản'}
              {mode === 'register' && 'Đăng ký tài khoản'}
              {mode === 'forgot' && 'Quên mật khẩu'}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ tài khoản"
            className="p-1 rounded-full text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ================= NỘI DUNG CHÍNH ================= */}
        <div className="p-6 space-y-5">
          {/* Tab chuyển đổi Đăng nhập / Đăng ký */}
          {mode !== 'forgot' ? (
            <div className="grid grid-cols-2 p-1 rounded-xl bg-stone-200/70 dark:bg-stone-800/80 border border-stone-300/50 dark:border-white/5">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`py-2 text-xs font-semibold rounded-lg transition-colors ${
                  mode === 'login'
                    ? 'bg-white dark:bg-[#1a2333] text-[#1b3574] dark:text-blue-300 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`py-2 text-xs font-semibold rounded-lg transition-colors ${
                  mode === 'register'
                    ? 'bg-white dark:bg-[#1a2333] text-[#1b3574] dark:text-blue-300 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                Đăng ký
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => switchMode('login')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-[#1b3574] dark:hover:text-blue-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay lại đăng nhập</span>
            </button>
          )}

          {/* ================= FORM ĐĂNG NHẬP ================= */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Email <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ban-doc@example.com"
                    className="w-full pl-9 pr-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    Mật khẩu <span className="text-rose-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="text-[11px] font-medium text-[#1b3574] dark:text-blue-400 hover:underline"
                  >
                    Quên mật khẩu?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Nhập mật khẩu của bạn"
                    className="w-full pl-9 pr-10 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#1b3574] hover:bg-[#14285a] dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs md:text-sm font-semibold shadow-md active:scale-[0.99] transition-all"
              >
                Đăng nhập
              </button>
            </form>
          )}

          {/* ================= FORM ĐĂNG KÝ ================= */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Tên hiển thị <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ví dụ: Minh Anh"
                    className="w-full pl-9 pr-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Email <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ban-doc@example.com"
                    className="w-full pl-9 pr-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Mật khẩu <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Tối thiểu 8 ký tự"
                    className="w-full pl-9 pr-10 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#1b3574] hover:bg-[#14285a] dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs md:text-sm font-semibold shadow-md active:scale-[0.99] transition-all"
              >
                Tạo tài khoản
              </button>
            </form>
          )}

          {/* ================= FORM QUÊN MẬT KHẨU (OTP EMAIL) ================= */}
          {mode === 'forgot' && !otpSent && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Nhập email đã đăng ký tài khoản. Hệ thống sẽ gửi mã OTP gồm 6 chữ số để bạn đặt lại mật khẩu mới.
              </p>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Email nhận mã OTP <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ban-doc@example.com"
                    className="w-full pl-9 pr-3.5 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#1b3574] hover:bg-[#14285a] dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs md:text-sm font-semibold shadow-md active:scale-[0.99] transition-all"
              >
                Gửi mã OTP
              </button>
            </form>
          )}

          {mode === 'forgot' && otpSent && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="px-3.5 py-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/50 text-xs text-blue-800 dark:text-blue-200">
                Mã OTP 6 chữ số đã được gửi tới <span className="font-semibold">{email}</span>.
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Mã OTP (6 chữ số) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  className="w-full px-3.5 py-2 text-center font-mono text-base tracking-[0.4em] rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-blue-500/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Mật khẩu mới <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Tối thiểu 8 ký tự"
                    className="w-full pl-9 pr-10 py-2 text-sm rounded-lg border border-stone-300 dark:border-white/10 bg-white dark:bg-stone-800/80 text-stone-900 dark:text-stone-100 outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={() => onNotify?.('Đã gửi lại mã OTP mới.')}
                  className="text-[#1b3574] dark:text-blue-400 hover:underline font-medium"
                >
                  Gửi lại mã OTP
                </button>
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
                >
                  Đổi email khác
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#1b3574] hover:bg-[#14285a] dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs md:text-sm font-semibold shadow-md active:scale-[0.99] transition-all"
              >
                Xác nhận đổi mật khẩu
              </button>
            </form>
          )}

          {/* Ghi chú Guest-First */}
          <div className="pt-3 border-t border-stone-200/80 dark:border-white/10 flex items-start gap-2 text-[11px] text-stone-500 dark:text-stone-400 leading-relaxed">
            <CloudCog className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>
              Bạn vẫn có thể đọc và nghe truyện bình thường mà không cần đăng nhập. Tài khoản chỉ giúp đồng bộ tiến trình nghe giữa máy tính và điện thoại.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
