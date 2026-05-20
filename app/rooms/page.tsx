"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import type { Room } from "@/lib/types";

const CATEGORIES = [
  { value: "all", label: "Tất Cả" },
  { value: "deluxe", label: "Deluxe" },
  { value: "suite", label: "Suite" },
  { value: "villa", label: "Villa" },
  { value: "penthouse", label: "Penthouse" },
];

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");
  const [capacityFilter, setCapacityFilter] = useState(0);

  useEffect(() => {
    fetch("/api/rooms")
      .then((r) => r.json())
      .then(({ rooms }) => setRooms(rooms))
      .finally(() => setLoading(false));
  }, []);

  const filtered = rooms.filter((r) => {
    const catMatch = category === "all" || r.category === category;
    const capMatch = capacityFilter === 0 || r.capacity >= capacityFilter;
    return catMatch && capMatch;
  });

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(p);

  return (
    <main className="min-h-screen bg-zinc-50">
      <Navbar />

      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-end bg-slate-900 overflow-hidden">
        <Image src="/hero.png" alt="Rooms hero" fill className="object-cover opacity-50" />
        <div className="relative z-10 px-6 md:px-12 pb-10 max-w-7xl mx-auto w-full">
          <p className="text-amber-400 uppercase tracking-[0.3em] text-xs mb-2">Lưu Trú</p>
          <h1 className="text-white text-4xl md:text-5xl font-light">Phòng &amp; Suite</h1>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-slate-100 sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap gap-4 items-center">
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`px-4 py-1.5 text-xs uppercase tracking-widest border transition-colors duration-200 ${
                  category === cat.value
                    ? "bg-slate-900 text-white border-slate-900"
                    : "border-slate-300 text-slate-600 hover:border-slate-900"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <label className="text-xs text-slate-500 uppercase tracking-wider">Số khách tối thiểu:</label>
            <select
              value={capacityFilter}
              onChange={(e) => setCapacityFilter(Number(e.target.value))}
              className="border border-slate-300 text-sm px-3 py-1.5 focus:outline-none focus:border-slate-900"
            >
              <option value={0}>Tất cả</option>
              <option value={2}>2+</option>
              <option value={3}>3+</option>
              <option value={4}>4+</option>
            </select>
          </div>
        </div>
      </section>

      {/* Room Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/3] bg-slate-200 mb-4 rounded-sm" />
                <div className="h-4 bg-slate-200 rounded w-2/3 mb-2" />
                <div className="h-3 bg-slate-100 rounded w-full mb-1" />
                <div className="h-3 bg-slate-100 rounded w-4/5" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-slate-400 text-lg">Không có phòng phù hợp với bộ lọc hiện tại.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filtered.map((room) => (
              <Link key={room.id} href={`/rooms/${room.slug}`} className="group block">
                <div className="relative overflow-hidden aspect-[4/3] mb-5">
                  <Image
                    src={room.images[0]}
                    alt={room.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-amber-500 text-slate-900 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1">
                    {room.category.toUpperCase()}
                  </div>
                  {!room.available && (
                    <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
                      <span className="text-white uppercase tracking-widest text-sm font-medium">Đã đặt đầy</span>
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-3 text-slate-400 text-xs uppercase tracking-wider mb-2">
                    <span>{room.area}m²</span>
                    <span>·</span>
                    <span>{room.capacity} khách</span>
                    <span>·</span>
                    <span>{room.beds}</span>
                  </div>
                  <h2 className="text-slate-800 text-xl font-light mb-2 group-hover:text-amber-600 transition-colors">
                    {room.title}
                  </h2>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-4">{room.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 uppercase tracking-wider">Từ </span>
                      <span className="text-lg font-medium text-slate-900">{formatPrice(room.pricePerNight)}</span>
                      <span className="text-xs text-slate-400"> /đêm</span>
                    </div>
                    <span className="text-xs text-amber-600 uppercase tracking-widest border-b border-amber-500/40 pb-0.5 group-hover:border-amber-500 transition-colors">
                      Xem chi tiết →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
