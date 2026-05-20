"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";

const services = [
  {
    id: "massage",
    icon: "🌿",
    title: "Massage Trị Liệu",
    duration: "60 – 120 phút",
    price: "Từ 1,200,000 ₫",
    description: "Kết hợp tinh tế giữa kỹ thuật massage Á Đông truyền thống và phương pháp thư giãn cơ sâu của Thụy Điển, sử dụng tinh dầu thiên nhiên bản địa từ hoa ngọc lan, quế và gừng núi.",
  },
  {
    id: "facial",
    icon: "✨",
    title: "Chăm Sóc Da Mặt",
    duration: "45 – 90 phút",
    price: "Từ 950,000 ₫",
    description: "Liệu trình phục hồi và tái tạo da chuyên sâu sử dụng các sản phẩm cao cấp từ La Mer và Sisley, phù hợp với mọi loại da đặc biệt sau khi tiếp xúc nắng biển.",
  },
  {
    id: "yoga",
    icon: "🧘",
    title: "Yoga & Thiền Định",
    duration: "60 phút",
    price: "Từ 600,000 ₫",
    description: "Các lớp yoga buổi sáng tổ chức ngoài trời bên bãi biển, với huấn luyện viên được chứng nhận quốc tế. Bắt đầu ngày mới với sự tĩnh lặng và năng lượng tươi mới.",
  },
  {
    id: "hammam",
    icon: "💧",
    title: "Hammam & Scrub",
    duration: "75 phút",
    price: "Từ 1,500,000 ₫",
    description: "Trải nghiệm tắm hơi Hammam kiểu Ottoman kết hợp tẩy tế bào chết toàn thân với muối biển Nha Trang và đất sét khoáng, làm mềm mịn và sáng da tức thì.",
  },
  {
    id: "hydrotherapy",
    icon: "🌊",
    title: "Thủy Liệu Pháp",
    duration: "45 phút",
    price: "Từ 800,000 ₫",
    description: "Liệu trình ngâm bồn nước khoáng nóng pha tinh chất thảo mộc, kết hợp massage vòi nước áp lực để thư giãn cơ bắp và cải thiện tuần hoàn máu.",
  },
  {
    id: "couple",
    icon: "💑",
    title: "Gói Couple Spa",
    duration: "120 phút",
    price: "Từ 3,800,000 ₫ / cặp",
    description: "Không gian riêng tư sang trọng dành cho hai người với bồn tắm hoa hồng, rượu champagne, massage couple và bữa nhẹ sau liệu trình – món quà hoàn hảo cho những dịp đặc biệt.",
  },
];

export default function SpaWellnessPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7]">
      <Navbar />

      {/* Hero */}
      <section className="relative h-96 md:h-[60vh] flex items-end overflow-hidden bg-slate-900">
        <Image src="/spa.png" alt="Spa hero" fill className="object-cover opacity-70" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
        <div className="relative z-10 px-6 md:px-12 pb-12 max-w-7xl mx-auto w-full">
          <p className="text-amber-400 uppercase tracking-[0.3em] text-xs mb-2">Haven Spa</p>
          <h1 className="text-white text-5xl font-light">Spa &amp; Sức Khỏe</h1>
          <p className="text-zinc-300 text-lg font-light mt-3 max-w-xl">
            Nơi cơ thể và tâm hồn tìm về trạng thái cân bằng hoàn hảo.
          </p>
        </div>
      </section>

      {/* Intro stats */}
      <section className="bg-slate-900 py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { v: "15", label: "Phòng trị liệu" },
            { v: "30+", label: "Liệu trình độc quyền" },
            { v: "8", label: "Huấn luyện viên quốc tế" },
            { v: "7:00–22:00", label: "Giờ phục vụ" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-amber-400 text-2xl md:text-3xl font-light mb-1">{s.v}</p>
              <p className="text-slate-400 text-xs uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-600 uppercase tracking-[0.3em] text-xs mb-4">Dịch Vụ</p>
          <h2 className="text-slate-800 text-4xl font-light">Các Liệu Trình Cao Cấp</h2>
          <div className="w-16 h-px bg-amber-500 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.id} className="bg-white border border-slate-100 hover:border-amber-300 shadow-sm hover:shadow-md transition-all duration-300 p-8 group">
              <div className="text-4xl mb-5">{s.icon}</div>
              <h3 className="text-slate-800 text-xl font-light mb-2 group-hover:text-amber-700 transition-colors">{s.title}</h3>
              <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                <span>⏱ {s.duration}</span>
                <span>|</span>
                <span className="text-amber-600 font-medium">{s.price}</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">{s.description}</p>
              <Link href="/booking"
                className="text-xs text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-0.5 hover:text-amber-600 hover:border-amber-500 transition-colors">
                Đặt lịch →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Feature editorial */}
      <section className="bg-slate-900 py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src="/spa.png" alt="Spa interior" fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="50vw" />
          </div>
          <div className="text-white">
            <p className="text-amber-400 uppercase tracking-[0.3em] text-xs mb-4">Không gian</p>
            <h2 className="text-4xl font-light mb-6 leading-snug">Thiên Đường Của Sự <em className="italic text-amber-300">Bình Yên</em></h2>
            <p className="text-slate-300 leading-relaxed mb-8">
              Haven Spa được thiết kế theo triết lý "biophilic design" – hòa hợp với thiên nhiên. Từ lối vào với dòng suối nhỏ chảy qua đá granite đến 15 phòng trị liệu riêng biệt đều có vườn nhỏ bên trong, mỗi góc của Haven Spa đều khơi dậy cảm giác bình yên và thoát tục.
            </p>
            <ul className="space-y-3 mb-8">
              {["Hồ ngâm khoáng nóng ngoài trời", "Phòng xông hơi thảo dược", "Khu thiền định riêng biệt", "Rooftop yoga deck"].map((f) => (
                <li key={f} className="flex items-center gap-3 text-slate-300 text-sm">
                  <span className="text-amber-400">✓</span> {f}
                </li>
              ))}
            </ul>
            <Link href="/booking"
              className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold uppercase tracking-widest text-sm px-10 py-4 transition-colors">
              Đặt lịch ngay
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
