"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import type { Room } from "@/lib/types";

const nightsBetween = (ci: string, co: string) =>
  Math.max(0, Math.round((new Date(co).getTime() - new Date(ci).getTime()) / 86400000));

const formatPrice = (p: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(p);

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("vi-VN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });

type Step = 1 | 2 | 3;

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const showToast = useToast();

  const roomId = searchParams.get("roomId") || "";
  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [adults, setAdults] = useState(Number(searchParams.get("adults") || 2));

  const [room, setRoom] = useState<Room | null>(null);
  const [step, setStep] = useState<Step>(1);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    firstName: user?.displayName?.split(" ")[0] || "",
    lastName: user?.displayName?.split(" ").slice(1).join(" ") || "",
    email: user?.email || "",
    phone: "",
    specialRequests: "",
    children: 0,
  });

  // Update form when user changes
  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        firstName: user.displayName?.split(" ")[0] || f.firstName,
        lastName: user.displayName?.split(" ").slice(1).join(" ") || f.lastName,
        email: user.email || f.email,
      }));
    }
  }, [user]);

  useEffect(() => {
    if (!roomId) return;
    fetch(`/api/rooms/${roomId}`)
      .then((r) => r.json())
      .then(({ room }) => setRoom(room));
  }, [roomId]);

  const nights = nightsBetween(checkIn, checkOut);
  const total = room ? room.pricePerNight * nights : 0;

  const handleFormChange = (field: string, value: string | number) => {
    setForm((f) => ({ ...f, [field]: value }));
  };

  const validateStep1 = () => {
    if (!checkIn || !checkOut) { showToast("Vui lòng chọn ngày nhận và trả phòng.", "error"); return false; }
    if (checkIn >= checkOut) { showToast("Ngày trả phòng phải sau ngày nhận phòng.", "error"); return false; }
    return true;
  };

  const validateStep2 = () => {
    if (!form.firstName.trim()) { showToast("Vui lòng nhập tên.", "error"); return false; }
    if (!form.lastName.trim()) { showToast("Vui lòng nhập họ.", "error"); return false; }
    if (!form.email.includes("@")) { showToast("Email không hợp lệ.", "error"); return false; }
    if (form.phone.length < 9) { showToast("Số điện thoại không hợp lệ.", "error"); return false; }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;
    if (!user) { showToast("Vui lòng đăng nhập để hoàn tất đặt phòng.", "error"); return; }
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomId: room!.id,
          checkIn,
          checkOut,
          adults,
          children: form.children,
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          specialRequests: form.specialRequests,
          userId: user.uid,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Đặt phòng thất bại, vui lòng thử lại.", "error");
        return;
      }
      setConfirmedBookingId(data.booking.id);
      setStep(3);
      showToast("Đặt phòng thành công! Cảm ơn bạn đã chọn Boma Resort.", "success");
    } catch {
      showToast("Lỗi kết nối, vui lòng thử lại.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50">
      <Navbar />

      <div className="pt-24 pb-20 px-6 max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-amber-600 uppercase tracking-[0.3em] text-xs mb-2">Đặt Phòng</p>
          <h1 className="text-slate-900 text-3xl font-light">Hoàn tất đặt phòng</h1>
        </div>

        {/* Step indicator */}
        {step < 3 && (
          <div className="flex items-center gap-0 mb-10">
            {(["Chọn ngày", "Thông tin", "Xác nhận"] as const).map((label, i) => (
              <div key={label} className="flex items-center gap-0 flex-1">
                <div className={`flex items-center gap-2 ${i + 1 <= step ? "text-amber-600" : "text-slate-300"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                    i + 1 < step ? "bg-amber-500 border-amber-500 text-white" :
                    i + 1 === step ? "border-amber-500 text-amber-600" :
                    "border-slate-200 text-slate-300"
                  }`}>
                    {i + 1 < step ? "✓" : i + 1}
                  </div>
                  <span className="text-xs uppercase tracking-wider hidden sm:block">{label}</span>
                </div>
                {i < 2 && <div className={`flex-1 h-px mx-4 ${i + 1 < step ? "bg-amber-400" : "bg-slate-200"}`} />}
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main form area */}
          <div className="lg:col-span-2">

            {/* STEP 1: Date & guests */}
            {step === 1 && (
              <div className="bg-white border border-slate-100 p-8 shadow-sm">
                <h2 className="text-slate-800 text-xl font-light mb-6">Chọn ngày lưu trú</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs text-slate-500 uppercase tracking-wider mb-2">Nhận phòng</label>
                    <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 uppercase tracking-wider mb-2">Trả phòng</label>
                    <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 uppercase tracking-wider mb-2">Người lớn</label>
                    <select value={adults} onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm">
                      {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} người</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 uppercase tracking-wider mb-2">Trẻ em</label>
                    <select value={form.children} onChange={(e) => handleFormChange("children", Number(e.target.value))}
                      className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm">
                      {[0, 1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                </div>
                <button onClick={() => validateStep1() && setStep(2)}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold uppercase tracking-widest text-sm py-4 transition-colors">
                  Tiếp tục →
                </button>
              </div>
            )}

            {/* STEP 2: Guest info */}
            {step === 2 && (
              <div className="bg-white border border-slate-100 p-8 shadow-sm">
                <h2 className="text-slate-800 text-xl font-light mb-6">Thông tin khách lưu trú</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs text-slate-500 uppercase tracking-wider mb-2">Tên *</label>
                    <input type="text" value={form.firstName} onChange={(e) => handleFormChange("firstName", e.target.value)}
                      placeholder="Văn A"
                      className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 uppercase tracking-wider mb-2">Họ *</label>
                    <input type="text" value={form.lastName} onChange={(e) => handleFormChange("lastName", e.target.value)}
                      placeholder="Nguyễn"
                      className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 uppercase tracking-wider mb-2">Email *</label>
                    <input type="email" value={form.email} onChange={(e) => handleFormChange("email", e.target.value)}
                      placeholder="email@example.com"
                      className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 uppercase tracking-wider mb-2">Số điện thoại *</label>
                    <input type="tel" value={form.phone} onChange={(e) => handleFormChange("phone", e.target.value)}
                      placeholder="0901 234 567"
                      className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm" />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-xs text-slate-500 uppercase tracking-wider mb-2">Yêu cầu đặc biệt</label>
                  <textarea value={form.specialRequests} onChange={(e) => handleFormChange("specialRequests", e.target.value)}
                    rows={3} placeholder="Phòng tầng cao, gối mềm, nước khoáng không gas..."
                    className="w-full border border-slate-200 focus:border-slate-900 outline-none px-4 py-3 text-sm resize-none" />
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)}
                    className="flex-1 border border-slate-300 text-slate-600 hover:border-slate-900 uppercase tracking-widest text-sm py-4 transition-colors">
                    ← Quay lại
                  </button>
                  <button onClick={handleSubmit} disabled={submitting}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 disabled:bg-slate-200 text-slate-900 font-bold uppercase tracking-widest text-sm py-4 transition-colors">
                    {submitting ? "Đang xử lý..." : "Xác Nhận Đặt Phòng"}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Confirmation */}
            {step === 3 && (
              <div className="bg-white border border-slate-100 p-8 shadow-sm text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-emerald-600 text-3xl">✓</span>
                </div>
                <h2 className="text-slate-800 text-2xl font-light mb-3">Đặt phòng thành công!</h2>
                <p className="text-slate-500 mb-2">Mã xác nhận: <strong className="text-slate-800 font-mono">{confirmedBookingId}</strong></p>
                <p className="text-slate-500 text-sm mb-8">
                  Email xác nhận đã được gửi đến <strong>{form.email}</strong>.<br />
                  Đội ngũ Boma Resort sẽ liên hệ với bạn trong vòng 24 giờ.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => router.push("/account")}
                    className="bg-slate-900 text-white px-8 py-3 uppercase tracking-widest text-sm hover:bg-slate-800 transition-colors">
                    Xem lịch sử đặt phòng
                  </button>
                  <button onClick={() => router.push("/")}
                    className="border border-slate-300 text-slate-600 px-8 py-3 uppercase tracking-widest text-sm hover:border-slate-900 transition-colors">
                    Về trang chủ
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          {room && step < 3 && (
            <div className="lg:col-span-1">
              <div className="bg-slate-900 text-white p-6 sticky top-28">
                <p className="text-amber-400 text-xs uppercase tracking-widest mb-4">Tóm tắt đặt phòng</p>
                <div className="relative aspect-[16/9] mb-4 overflow-hidden">
                  <Image src={room.images[0]} alt={room.title} fill className="object-cover opacity-80" sizes="300px" />
                </div>
                <h3 className="text-lg font-light mb-1">{room.title}</h3>
                <p className="text-slate-400 text-xs mb-5">{room.view} · {room.area}m²</p>
                <div className="space-y-2 text-sm border-t border-slate-700 pt-4">
                  <div className="flex justify-between text-slate-300">
                    <span>Nhận phòng</span>
                    <span>{checkIn ? formatDate(checkIn) : "—"}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Trả phòng</span>
                    <span>{checkOut ? formatDate(checkOut) : "—"}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Số đêm</span>
                    <span>{nights} đêm</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Khách</span>
                    <span>{adults} người lớn{form.children > 0 ? ` + ${form.children} trẻ em` : ""}</span>
                  </div>
                </div>
                {nights > 0 && (
                  <div className="border-t border-slate-700 mt-4 pt-4 flex justify-between font-medium">
                    <span>Tổng cộng</span>
                    <span className="text-amber-400 text-lg">{formatPrice(total)}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full" />
      </main>
    }>
      <BookingContent />
    </Suspense>
  );
}
