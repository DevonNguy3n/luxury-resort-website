"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import type { Booking } from "@/lib/types";

const formatPrice = (p: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(p);

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("vi-VN", { day: "2-digit", month: "short", year: "numeric" });

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-emerald-100 text-emerald-700",
  canceled: "bg-red-100 text-red-700",
  completed: "bg-slate-100 text-slate-600",
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  canceled: "Đã hủy",
  completed: "Hoàn thành",
};

export default function AccountPage() {
  const { user, signOut, loading } = useAuth();
  const router = useRouter();
  const showToast = useToast();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [fetchingBookings, setFetchingBookings] = useState(false);
  const [cancelingId, setCancelingId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (!user) return;
    setFetchingBookings(true);
    fetch(`/api/bookings?userId=${user.uid}`)
      .then((r) => r.json())
      .then(({ bookings }) => setBookings(bookings || []))
      .finally(() => setFetchingBookings(false));
  }, [user]);

  const handleCancel = async (bookingId: string) => {
    if (!user) return;
    if (!confirm("Bạn có chắc muốn hủy đặt phòng này không?")) return;
    setCancelingId(bookingId);
    try {
      const res = await fetch(`/api/bookings?bookingId=${bookingId}&userId=${user.uid}`, { method: "DELETE" });
      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => b.id === bookingId ? { ...b, status: "canceled" as const } : b)
        );
        showToast("Hủy đặt phòng thành công.");
      } else {
        const d = await res.json();
        showToast(d.error || "Không thể hủy đặt phòng.", "error");
      }
    } catch {
      showToast("Lỗi kết nối.", "error");
    } finally {
      setCancelingId(null);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-zinc-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full" />
        </div>
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-zinc-50">
      <Navbar />

      <div className="pt-28 pb-20 px-6 max-w-5xl mx-auto">
        {/* User header */}
        <div className="flex items-center gap-6 mb-12 pb-8 border-b border-slate-200">
          <div className="w-16 h-16 rounded-full bg-amber-500 flex items-center justify-center text-slate-900 font-bold text-2xl shrink-0">
            {(user.displayName?.[0] || user.email[0]).toUpperCase()}
          </div>
          <div>
            <p className="text-amber-600 uppercase tracking-[0.3em] text-xs mb-1">Tài khoản</p>
            <h1 className="text-slate-900 text-2xl font-light">{user.displayName || "Khách hàng"}</h1>
            <p className="text-slate-500 text-sm">{user.email}</p>
          </div>
          <button
            onClick={() => { signOut(); router.push("/"); }}
            className="ml-auto text-xs text-slate-400 hover:text-red-500 uppercase tracking-widest border border-slate-200 hover:border-red-300 px-4 py-2 transition-colors"
          >
            Đăng xuất
          </button>
        </div>

        {/* Bookings */}
        <h2 className="text-slate-800 text-xl font-light mb-6">Lịch sử đặt phòng</h2>

        {fetchingBookings ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse bg-white border border-slate-100 p-6 h-32 rounded-sm" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-white border border-slate-100 p-12 text-center">
            <p className="text-4xl mb-4">🛎</p>
            <p className="text-slate-500 mb-6">Bạn chưa có đặt phòng nào.</p>
            <a href="/rooms"
              className="inline-block bg-amber-500 text-slate-900 font-bold uppercase tracking-widest text-xs px-8 py-3 hover:bg-amber-400 transition-colors">
              Khám phá phòng
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-white border border-slate-100 shadow-sm overflow-hidden">
                <div className="flex flex-col sm:flex-row">
                  {/* Room image */}
                  <div className="relative w-full sm:w-48 h-40 shrink-0">
                    <Image src={b.roomImage} alt={b.roomTitle} fill className="object-cover" sizes="192px" />
                  </div>
                  {/* Info */}
                  <div className="flex-1 p-5">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="text-slate-800 font-medium text-lg">{b.roomTitle}</h3>
                        <p className="text-slate-400 text-xs font-mono mt-0.5">ID: {b.id}</p>
                      </div>
                      <span className={`shrink-0 text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_STYLES[b.status]}`}>
                        {STATUS_LABELS[b.status]}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                      <div>
                        <p className="text-slate-400 text-[10px] uppercase tracking-wider">Nhận phòng</p>
                        <p className="text-slate-700 text-sm font-medium">{formatDate(b.checkIn)}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-[10px] uppercase tracking-wider">Trả phòng</p>
                        <p className="text-slate-700 text-sm font-medium">{formatDate(b.checkOut)}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-[10px] uppercase tracking-wider">Khách</p>
                        <p className="text-slate-700 text-sm font-medium">{b.adults} người lớn{b.children > 0 ? ` + ${b.children} trẻ em` : ""}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-[10px] uppercase tracking-wider">Tổng tiền</p>
                        <p className="text-amber-600 text-sm font-semibold">{formatPrice(b.totalPrice)}</p>
                      </div>
                    </div>
                    {b.specialRequests && (
                      <p className="text-slate-400 text-xs italic mb-3">"{b.specialRequests}"</p>
                    )}
                    {(b.status === "pending" || b.status === "confirmed") && (
                      <button
                        onClick={() => handleCancel(b.id)}
                        disabled={cancelingId === b.id}
                        className="text-xs text-red-500 hover:text-red-700 uppercase tracking-widest border border-red-200 hover:border-red-400 px-3 py-1.5 transition-colors disabled:opacity-50"
                      >
                        {cancelingId === b.id ? "Đang hủy..." : "Hủy đặt phòng"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
