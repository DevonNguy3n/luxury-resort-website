"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";

/* ─── Scroll-reveal hook ─── */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

/* ─── Reveal Wrapper ─── */
function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ─── Data ─── */
const rooms = [
  {
    id: "deluxe-ocean-view",
    title: "Deluxe Ocean View",
    description:
      "Phòng tiêu chuẩn cao cấp với tầm nhìn trực diện ra biển, ban công riêng và bồn tắm đứng.",
    area: "45m²",
    capacity: "2 khách",
    pricePerNight: "3,800,000",
    image: "/room-deluxe.png",
  },
  {
    id: "executive-suite",
    title: "Executive Suite",
    description:
      "Phòng suite rộng rãi với phòng khách riêng biệt, bồn tắm oval nhìn ra bầu trời và dịch vụ butler cá nhân.",
    area: "80m²",
    capacity: "3 khách",
    pricePerNight: "7,200,000",
    image: "/room-suite.png",
  },
  {
    id: "beachfront-villa",
    title: "Beachfront Villa",
    description:
      "Villa biệt lập trực tiếp trên bãi biển với hồ bơi riêng, sân vườn nhiệt đới và lối ra biển độc quyền.",
    area: "180m²",
    capacity: "4 khách",
    pricePerNight: "18,500,000",
    image: "/room-villa.png",
  },
];

const experiences = [
  {
    title: "Ẩm Thực Tinh Hoa",
    subtitle: "OCEAN VIEW RESTAURANT",
    description:
      "Thưởng thức hải sản tươi ngon nhất vùng biển Nha Trang được chế biến bởi đội ngũ bếp trưởng quốc tế, ngay bên làn sóng nhẹ nhàng vỗ vào bờ cát.",
    cta: "Khám phá thực đơn",
    href: "/dining",
    image: "/dining.png",
    align: "left",
  },
  {
    title: "Spa & Sức Khỏe",
    subtitle: "HAVEN SPA",
    description:
      "Buông bỏ mọi lo toan và đắm mình trong liệu pháp trị liệu truyền thống Á Đông kết hợp tinh dầu thiên nhiên bản địa, tái tạo sức sống cho thân tâm.",
    cta: "Đặt lịch Spa",
    href: "/spa-wellness",
    image: "/spa.png",
    align: "right",
  },
];

const testimonials = [
  {
    name: "Nguyễn Thị Lan Anh",
    country: "Hà Nội, Việt Nam",
    rating: 5,
    text: "Kỳ nghỉ tuyệt vời nhất trong đời. Từ phòng đến dịch vụ, tất cả đều vượt xa mong đợi. Đội ngũ nhân viên cực kỳ chuyên nghiệp và tận tâm.",
    initial: "L",
  },
  {
    name: "James Harrington",
    country: "Sydney, Australia",
    rating: 5,
    text: "Arguably the most beautiful resort I've visited in Southeast Asia. The beachfront villa was breathtaking, and the breakfast spread was world-class.",
    initial: "J",
  },
  {
    name: "Trần Minh Khoa",
    country: "TP. Hồ Chí Minh, Việt Nam",
    rating: 5,
    text: "Hồ bơi tràn bờ nhìn ra biển, spa đẳng cấp và ẩm thực tuyệt hảo. Chúng tôi sẽ quay lại đây cho kỳ kỷ niệm năm sau.",
    initial: "K",
  },
];

/* ─── MAIN PAGE ─── */
export default function LandingPage() {
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="bg-zinc-50 overflow-x-hidden">
      <Navbar transparent />

      {/* ══════════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════════ */}
      <section className="relative h-screen min-h-[680px] flex flex-col items-center justify-center overflow-hidden">
        {/* Background image */}
        <Image
          src="/hero.png"
          alt="Boma Resort Nha Trang – panorama bãi biển"
          fill
          priority
          className="object-cover object-center scale-105"
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/30 to-slate-900/70 z-10" />

        {/* Content */}
        <div
          className={`relative z-20 text-center px-6 transition-all duration-1000 ease-out ${
            heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-amber-300 uppercase tracking-[0.35em] text-sm font-medium mb-5">
            Nha Trang · Việt Nam
          </p>
          <h1 className="text-white font-light text-5xl md:text-7xl lg:text-8xl leading-tight mb-6 [text-shadow:0_2px_20px_rgba(0,0,0,0.4)]">
            Nơi Biển Xanh <br className="hidden md:block" />
            <span className="italic text-amber-200">Gặp Sự Bình Yên</span>
          </h1>
          <p className="text-zinc-200 text-lg md:text-xl max-w-xl mx-auto mb-10 font-light leading-relaxed">
            Trải nghiệm nghỉ dưỡng đẳng cấp 5 sao giữa lòng thiên nhiên Nha
            Trang tuyệt đẹp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold uppercase tracking-widest text-sm px-10 py-4 transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_rgba(245,158,11,0.5)]"
            >
              Đặt Phòng Ngay
            </Link>
            <Link
              href="/rooms"
              className="inline-block border border-white/60 text-white hover:bg-white/10 uppercase tracking-widest text-sm px-10 py-4 transition-all duration-300 backdrop-blur-sm"
            >
              Khám Phá Phòng
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 z-20 flex flex-col items-center gap-2">
          <span className="text-white/60 text-xs uppercase tracking-widest">
            Cuộn xuống
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent animate-bounce" />
        </div>
      </section>

      {/* ══════════════════════════════════════════
          QUICK BOOKING BAR
      ══════════════════════════════════════════ */}
      <section className="bg-slate-900 py-5 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-px bg-slate-700 rounded overflow-hidden w-full">
            <label className="flex flex-col bg-slate-800 px-5 py-3 cursor-pointer hover:bg-slate-750 transition-colors">
              <span className="text-amber-400 text-[10px] uppercase tracking-widest mb-1">
                Nhận phòng
              </span>
              <input
                type="date"
                className="bg-transparent text-white text-sm focus:outline-none"
                aria-label="Ngày nhận phòng"
              />
            </label>
            <label className="flex flex-col bg-slate-800 px-5 py-3 cursor-pointer hover:bg-slate-750 transition-colors">
              <span className="text-amber-400 text-[10px] uppercase tracking-widest mb-1">
                Trả phòng
              </span>
              <input
                type="date"
                className="bg-transparent text-white text-sm focus:outline-none"
                aria-label="Ngày trả phòng"
              />
            </label>
            <label className="flex flex-col bg-slate-800 px-5 py-3 cursor-pointer">
              <span className="text-amber-400 text-[10px] uppercase tracking-widest mb-1">
                Số khách
              </span>
              <select
                className="bg-transparent text-white text-sm focus:outline-none"
                aria-label="Số lượng khách"
              >
                <option value="1" className="text-slate-900">
                  1 người lớn
                </option>
                <option value="2" className="text-slate-900">
                  2 người lớn
                </option>
                <option value="3" className="text-slate-900">
                  2 người lớn + 1 trẻ em
                </option>
                <option value="4" className="text-slate-900">
                  4 người lớn
                </option>
              </select>
            </label>
          </div>
          <Link
            href="/booking"
            className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold uppercase tracking-widest text-sm px-10 py-[14px] transition-all duration-200 whitespace-nowrap hover:shadow-lg shrink-0"
          >
            Kiểm Tra Phòng
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          ABOUT / INTRO SECTION
      ══════════════════════════════════════════ */}
      <section className="py-28 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal>
            <p className="text-amber-600 uppercase tracking-[0.3em] text-xs font-semibold mb-5">
              Về Chúng Tôi
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-slate-800 text-4xl md:text-5xl font-light leading-snug mb-8">
              Một Thiên Đường Riêng tư
              <br />
              <span className="italic text-slate-500">Ngay Tại Nha Trang</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-slate-500 text-lg leading-relaxed max-w-3xl mx-auto mb-12">
              Boma Resort là sự giao thoa hoàn hảo giữa kiến trúc nhiệt đới bản
              địa và tiêu chuẩn nghỉ dưỡng quốc tế. Nằm ngay trên bãi biển
              riêng dài hơn 300 mét, chúng tôi mang đến không gian thanh tịnh
              và dịch vụ tinh tế khiến mỗi khoảnh khắc lưu trú trở thành ký ức
              không thể phai.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              {[
                { value: "300m", label: "Bãi biển riêng" },
                { value: "5★", label: "Tiêu chuẩn quốc tế" },
                { value: "128", label: "Phòng & Villa" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-amber-500 text-3xl md:text-4xl font-light mb-1">
                    {stat.value}
                  </p>
                  <p className="text-slate-500 text-xs uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          ACCOMMODATION SECTION
      ══════════════════════════════════════════ */}
      <section className="py-24 bg-slate-900 px-6" id="accommodation">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-amber-400 uppercase tracking-[0.3em] text-xs font-semibold mb-4">
                Chỗ Nghỉ
              </p>
              <h2 className="text-white text-4xl md:text-5xl font-light">
                Phòng &amp; Suite
              </h2>
              <div className="w-16 h-px bg-amber-500 mx-auto mt-6" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rooms.map((room, i) => (
              <Reveal key={room.id} delay={i * 120}>
                <Link href={`/rooms/${room.id}`} className="group block">
                  {/* Image container */}
                  <div className="relative overflow-hidden aspect-[3/4] mb-5">
                    <Image
                      src={room.image}
                      alt={room.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    {/* Dark overlay on hover */}
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-all duration-500 z-10" />
                    {/* Price badge */}
                    <div className="absolute bottom-4 right-4 z-20 bg-amber-500 text-slate-900 text-xs font-bold uppercase tracking-wider px-3 py-1.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Từ {room.pricePerNight} ₫/đêm
                    </div>
                  </div>
                  {/* Info */}
                  <div>
                    <p className="text-amber-400 text-xs uppercase tracking-widest mb-1">
                      {room.area} · {room.capacity}
                    </p>
                    <h3 className="text-white text-xl font-light mb-2 group-hover:text-amber-200 transition-colors duration-300">
                      {room.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                      {room.description}
                    </p>
                    <span className="inline-block mt-4 text-xs text-amber-400 uppercase tracking-widest border-b border-amber-400/40 pb-0.5 group-hover:border-amber-400 transition-colors duration-300">
                      Xem chi tiết →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={400}>
            <div className="text-center mt-14">
              <Link
                href="/rooms"
                className="inline-block border border-zinc-600 text-zinc-300 hover:border-amber-500 hover:text-amber-400 uppercase tracking-widest text-xs px-10 py-4 transition-all duration-300"
              >
                Xem Tất Cả Hạng Phòng
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          EXPERIENCES / EDITORIAL SECTION
      ══════════════════════════════════════════ */}
      <section className="py-28 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-20">
              <p className="text-amber-600 uppercase tracking-[0.3em] text-xs font-semibold mb-4">
                Trải Nghiệm
              </p>
              <h2 className="text-slate-800 text-4xl md:text-5xl font-light">
                Hơn Cả Một Kỳ Nghỉ
              </h2>
              <div className="w-16 h-px bg-amber-500 mx-auto mt-6" />
            </div>
          </Reveal>

          <div className="space-y-28">
            {experiences.map((exp, i) => (
              <div
                key={exp.title}
                className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                  exp.align === "right" ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <Reveal delay={0}>
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <Image
                      src={exp.image}
                      alt={exp.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </Reveal>
                {/* Text */}
                <Reveal delay={150}>
                  <div className={exp.align === "right" ? "md:pr-8" : "md:pl-8"}>
                    <p className="text-amber-600 text-xs uppercase tracking-[0.3em] mb-3">
                      {exp.subtitle}
                    </p>
                    <h3 className="text-slate-800 text-3xl md:text-4xl font-light mb-6 leading-snug">
                      {exp.title}
                    </h3>
                    <p className="text-slate-500 leading-relaxed mb-8">
                      {exp.description}
                    </p>
                    <Link
                      href={exp.href}
                      className="inline-flex items-center gap-3 text-slate-800 hover:text-amber-600 uppercase tracking-widest text-xs font-semibold transition-colors duration-300 border-b border-slate-300 hover:border-amber-500 pb-1"
                    >
                      {exp.cta}
                      <span className="text-base">→</span>
                    </Link>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          AMENITIES STRIP
      ══════════════════════════════════════════ */}
      <section className="bg-amber-500 py-14 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-slate-900">
          {[
            { icon: "🏖️", title: "Bãi Biển Riêng", sub: "300m độc quyền" },
            { icon: "🍽️", title: "3 Nhà Hàng", sub: "Việt Nam & Quốc tế" },
            { icon: "🧖", title: "Haven Spa", sub: "15 phòng trị liệu" },
            { icon: "🏊", title: "Hồ Bơi Tràn Bờ", sub: "Nhìn thẳng ra biển" },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div>
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="font-semibold text-sm uppercase tracking-wider mb-1">
                  {item.title}
                </h4>
                <p className="text-slate-700 text-xs">{item.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section className="py-28 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-amber-400 uppercase tracking-[0.3em] text-xs font-semibold mb-4">
                Đánh Giá Khách Hàng
              </p>
              <h2 className="text-white text-4xl font-light">
                Cảm Nhận Từ Quý Khách
              </h2>
              <div className="w-16 h-px bg-amber-500 mx-auto mt-6" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <div className="bg-slate-800 p-8 border border-slate-700 hover:border-amber-500/40 transition-colors duration-300 group">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <span key={si} className="text-amber-400 text-sm">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-8 italic text-sm">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-slate-900 font-bold text-sm shrink-0">
                      {t.initial}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{t.name}</p>
                      <p className="text-slate-500 text-xs">{t.country}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════ */}
      <section className="relative py-36 px-6 overflow-hidden">
        <Image
          src="/hero.png"
          alt="Boma Resort – đặt phòng ngay"
          fill
          className="object-cover object-bottom"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-slate-900/65" />
        <Reveal>
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <p className="text-amber-400 uppercase tracking-[0.3em] text-xs mb-5">
              Ưu đãi đặc biệt
            </p>
            <h2 className="text-white text-4xl md:text-5xl font-light mb-6 leading-snug">
              Đặt Sớm – Giảm Đến{" "}
              <span className="text-amber-400">30%</span>
            </h2>
            <p className="text-zinc-300 mb-10 text-lg font-light">
              Áp dụng cho đặt phòng trước 30 ngày. Không hoàn lại.
            </p>
            <Link
              href="/booking"
              className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold uppercase tracking-widest text-sm px-12 py-5 transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_40px_rgba(245,158,11,0.45)]"
            >
              Đặt Phòng Ngay
            </Link>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
