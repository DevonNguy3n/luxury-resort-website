"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import type { Room } from "@/lib/types";

const AMENITY_ICONS: Record<string, string> = {
  "wifi": "📶", "bồn tắm": "🛁", "ban công": "🌅", "hồ bơi": "🏊",
  "butler": "🛎", "minibar": "🍸", "bếp": "🍳", "tv": "📺",
  "âm thanh": "🔊", "đưa đón": "🚗", "giặt": "👔", "sauna": "🧖",
};

function getIcon(amenity: string): string {
  const lower = amenity.toLowerCase();
  for (const [key, icon] of Object.entries(AMENITY_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return "✓";
}

const today = () => new Date().toISOString().split("T")[0];
const addDays = (d: string, n: number) => {
  const date = new Date(d);
  date.setDate(date.getDate() + n);
  return date.toISOString().split("T")[0];
};
const nightsBetween = (ci: string, co: string) =>
  Math.max(0, Math.round((new Date(co).getTime() - new Date(ci).getTime()) / 86400000));

export default function RoomDetailPage({ params }: { params: { id: string } }) {
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [checkIn, setCheckIn] = useState(addDays(today(), 1));
  const [checkOut, setCheckOut] = useState(addDays(today(), 4));
  const [adults, setAdults] = useState(2);
  const [avail, setAvail] = useState<{ available: boolean; reason?: string } | null>(null);
  const [checking, setChecking] = useState(false);
  const { user } = useAuth();
  const showToast = useToast();
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/rooms/${params.id}`)
      .then((r) => r.json())
      .then(({ room }) => setRoom(room))
      .catch(() => showToast("Không tìm thấy phòng.", "error"))
      .finally(() => setLoading(false));
  }, [params.id]);

  useEffect(() => {
    if (!room || !checkIn || !checkOut || checkIn >= checkOut) { setAvail(null); return; }
    setChecking(true);
    const timer = setTimeout(() => {
      fetch(`/api/bookings/availability?roomId=${room.id}&checkIn=${checkIn}&checkOut=${checkOut}`)
        .then((r) => r.json())
        .then(setAvail)
        .finally(() => setChecking(false));
    }, 500);
    return () => clearTimeout(timer);
  }, [room, checkIn, checkOut]);

  const nights = nightsBetween(checkIn, checkOut);
  const total = room ? room.pricePerNight * nights : 0;

  const handleBook = () => {
    if (!user) { showToast("Vui lòng đăng nhập để đặt phòng.", "info"); return; }
    if (!avail?.available) { showToast(avail?.reason || "Phòng không khả dụng.", "error"); return; }
    const qs = new URLSearchParams({ roomId: room!.id, checkIn, checkOut, adults: String(adults) }).toString();
    router.push(`/booking?${qs}`);
  };

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(p);

  if (loading) {
    return (
      <main className="min-h-screen bg-zinc-50">
        <Navbar />
        <div className="pt-20 animate-pulse">
          <div className="h-96 bg-slate-200 w-full" />
          <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-3 gap-12">
            <div className="col-span-2 space-y-4">
              <div className="h-8 bg-slate-200 rounded w-1/2" />
              <div className="h-4 bg-slate-100 rounded w-full" />
              <div className="h-4 bg-slate-100 rounded w-3/4" />
            </div>
            <div className="h-64 bg-slate-200 rounded" />
          </div>
        </div>
      </main>
    );
  }

  if (!room) {
    return (
      <main className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <Navbar />
        <div className="text-center pt-20">
          <h1 className="text-2xl text-slate-600 mb-4">Không tìm thấy phòng</h1>
          <Link href="/rooms" className="text-amber-600 underline">Xem tất cả phòng</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50">
      <Navbar />

      {/* Image Gallery */}
      <section className="pt-20">
        <div className="relative h-[55vh] min-h-[380px] bg-slate-900 overflow-hidden">
          <Image
            src={room.images[activeImg]}
            alt={room.title}
            fill
            className="object-cover transition-opacity duration-500"
            priority
            sizes="100vw"
          />
          {/* Thumbnail strip */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {room.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-16 h-10 relative overflow-hidden border-2 transition-all duration-200 ${
                  i === activeImg ? "border-amber-400 opacity-100" : "border-white/30 opacity-60 hover:opacity-90"
                }`}
                aria-label={`Ảnh ${i + 1}`}
              >
                <Image src={img} alt="" fill className="object-cover" sizes="64px" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left – Room info */}
        <div className="lg:col-span-2">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-400 uppercase tracking-widest mb-6">
            <Link href="/rooms" className="hover:text-amber-600 transition-colors">Phòng & Suite</Link>
            <span>/</span>
            <span className="text-slate-600">{room.title}</span>
          </nav>

          <p className="text-amber-600 uppercase tracking-[0.3em] text-xs mb-2">{room.category.toUpperCase()} · {room.view}</p>
          <h1 className="text-slate-900 text-4xl md:text-5xl font-light mb-4">{room.title}</h1>

          <div className="flex flex-wrap gap-6 text-sm text-slate-500 mb-8 pb-8 border-b border-slate-100">
            <span>📐 {room.area}m²</span>
            <span>👥 Tối đa {room.capacity} khách</span>
            <span>🛏 {room.beds}</span>
            <span>🏢 {room.floor}</span>
          </div>

          <p className="text-slate-600 leading-loose mb-10">{room.longDescription}</p>

          {/* Highlights */}
          <div className="bg-amber-50 border border-amber-200 rounded-sm p-6 mb-10">
            <h3 className="text-amber-800 font-semibold text-sm uppercase tracking-widest mb-4">Điểm nổi bật</h3>
            <ul className="space-y-2">
              {room.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-amber-700 text-sm">
                  <span className="text-amber-500">★</span> {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Amenities */}
          <h3 className="text-slate-800 text-xl font-light mb-6">Tiện ích phòng</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-12">
            {room.amenities.map((a) => (
              <div key={a} className="flex items-center gap-3 text-slate-600 text-sm py-2 border-b border-slate-100">
                <span className="text-lg">{getIcon(a)}</span>
                {a}
              </div>
            ))}
          </div>

          {/* Cancellation policy */}
          <div className="bg-slate-50 border border-slate-200 rounded-sm p-6">
            <h3 className="text-slate-700 font-semibold text-sm uppercase tracking-widest mb-3">Chính sách hủy</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Miễn phí hủy nếu thông báo trước <strong>72 giờ</strong> so với ngày nhận phòng. Sau thời hạn này, phí hủy tương đương 1 đêm đầu tiên.
            </p>
          </div>
        </div>

        {/* Right – Booking sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-white border border-slate-200 shadow-lg p-6">
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">Giá mỗi đêm</p>
            <p className="text-slate-900 text-3xl font-light mb-6">
              {formatPrice(room.pricePerNight)}
            </p>

            <div className="space-y-4 mb-5">
              <div>
                <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1.5">Nhận phòng</label>
                <input
                  type="date"
                  value={checkIn}
                  min={addDays(today(), 1)}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    if (e.target.value >= checkOut) setCheckOut(addDays(e.target.value, 1));
                  }}
                  className="w-full border border-slate-200 focus:border-slate-900 outline-none px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1.5">Trả phòng</label>
                <input
                  type="date"
                  value={checkOut}
                  min={addDays(checkIn, 1)}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full border border-slate-200 focus:border-slate-900 outline-none px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1.5">Số người lớn</label>
                <select
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-full border border-slate-200 focus:border-slate-900 outline-none px-3 py-2.5 text-sm"
                >
                  {Array.from({ length: room.capacity }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} người lớn</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Availability status */}
            {checking && <p className="text-slate-400 text-xs mb-4 animate-pulse">Đang kiểm tra phòng trống...</p>}
            {!checking && avail && (
              <p className={`text-xs mb-4 px-3 py-2 rounded-sm ${avail.available ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                {avail.available ? "✓ Phòng còn trống cho khoảng thời gian này" : `✕ ${avail.reason}`}
              </p>
            )}

            {/* Price breakdown */}
            {nights > 0 && (
              <div className="border-t border-slate-100 pt-4 mb-5 space-y-2">
                <div className="flex justify-between text-sm text-slate-500">
                  <span>{formatPrice(room.pricePerNight)} × {nights} đêm</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm font-medium text-slate-900">
                  <span>Tổng cộng</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            )}

            <button
              onClick={handleBook}
              disabled={checking || (avail !== null && !avail.available)}
              className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-slate-200 disabled:text-slate-400 text-slate-900 font-bold uppercase tracking-widest text-sm py-4 transition-colors duration-200"
            >
              {!user ? "Đăng nhập để đặt phòng" : "Đặt Phòng Ngay"}
            </button>

            <p className="text-center text-xs text-slate-400 mt-3">Không tính phí đặt phòng</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
