"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const { signInWithGoogle, signInWithEmail, signUpWithEmail } = useAuth();
  const showToast = useToast();

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setEmail(""); setPassword(""); setName(""); setLoading(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { showToast("Vui lòng nhập email và mật khẩu.", "error"); return; }
    if (mode === "signup" && !name) { showToast("Vui lòng nhập tên của bạn.", "error"); return; }
    setLoading(true);
    try {
      if (mode === "signin") {
        await signInWithEmail(email, password);
        showToast("Đăng nhập thành công! Chào mừng trở lại.");
      } else {
        await signUpWithEmail(email, password, name);
        showToast("Đăng ký thành công! Chào mừng bạn đến với Boma Resort.");
      }
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Đã xảy ra lỗi, vui lòng thử lại.";
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      showToast("Đăng nhập bằng Google thành công!");
      onClose();
    } catch {
      showToast("Không thể đăng nhập bằng Google.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white w-full max-w-md shadow-2xl rounded-sm overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 px-8 py-6 flex justify-between items-center">
          <div>
            <p className="text-amber-400 text-xs uppercase tracking-widest mb-1">Boma Resort</p>
            <h2 className="text-white text-xl font-light">
              {mode === "signin" ? "Đăng nhập" : "Tạo tài khoản"}
            </h2>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white text-2xl leading-none" aria-label="Đóng">×</button>
        </div>

        <div className="px-8 py-8">
          {/* Google Button */}
          <button
            onClick={handleGoogle}
            disabled={loading}
            className="w-full border-2 border-slate-200 hover:border-slate-900 text-slate-700 hover:text-slate-900 py-3 px-4 flex items-center justify-center gap-3 transition-colors duration-200 mb-6 disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Tiếp tục với Google
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-slate-400 text-xs">hoặc</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1.5">Họ và tên</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm transition-colors"
                />
              </div>
            )}
            <div>
              <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1.5">Mật khẩu</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold uppercase tracking-widest text-sm py-3.5 transition-colors duration-200 disabled:opacity-50 mt-2"
            >
              {loading ? "Đang xử lý..." : mode === "signin" ? "Đăng Nhập" : "Tạo Tài Khoản"}
            </button>
          </form>

          {/* Toggle mode */}
          <p className="text-center text-sm text-slate-500 mt-6">
            {mode === "signin" ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
            <button
              onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              className="text-amber-600 hover:text-amber-500 font-medium"
            >
              {mode === "signin" ? "Đăng ký ngay" : "Đăng nhập"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
