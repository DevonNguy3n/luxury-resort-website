"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";

const restaurants = [
  {
    id: "ocean-view",
    name: "Ocean View Restaurant",
    tag: "Nhà Hàng Chính",
    description: "Thưởng thức tinh hoa ẩm thực hải sản tươi ngon nhất vùng biển Nha Trang, được chế biến bởi đội ngũ bếp trưởng quốc tế. Không gian mở thoáng đãng, view biển 180°, phục vụ cả ngày từ bữa sáng buffet đến bữa tối fine dining.",
    openHours: "06:00 – 22:30",
    type: "Việt Nam · Quốc tế · Hải sản",
    image: "/dining.png",
    align: "left",
    menu: ["Buffet sáng (06:00–10:00)", "À la carte trưa & tối", "Wine & cocktail list"],
  },
  {
    id: "sunset-bar",
    name: "Sunset Bar & Lounge",
    tag: "Bar & Lounge",
    description: "Khi ánh mặt trời chạm đường chân trời, Sunset Bar chính là nơi hoàn hảo để thưởng thức ly cocktail đặc chế và ngắm hoàng hôn huyền ảo trên vịnh Nha Trang. DJ live set vào cuối tuần.",
    openHours: "14:00 – 01:00",
    type: "Cocktails · Wine · Tapas",
    image: "/hero.png",
    align: "right",
    menu: ["Signature cocktails", "Wine cellar 200+ nhãn", "Light bites & tapas"],
  },
];

export default function DiningPage() {
  return (
    <main className="min-h-screen bg-zinc-50">
      <Navbar />

      {/* Hero */}
      <section className="relative h-80 md:h-96 flex items-end overflow-hidden bg-slate-900">
        <Image src="/dining.png" alt="Dining hero" fill className="object-cover opacity-60" />
        <div className="relative z-10 px-6 md:px-12 pb-12 max-w-7xl mx-auto w-full">
          <p className="text-amber-400 uppercase tracking-[0.3em] text-xs mb-2">Ẩm Thực</p>
          <h1 className="text-white text-5xl font-light">Trải Nghiệm Ẩm Thực</h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 px-6 max-w-3xl mx-auto text-center">
        <p className="text-slate-500 text-lg leading-relaxed">
          Từ bữa sáng buffet phong phú đến bữa tối fine dining bên ánh nến, mỗi khoảnh khắc ẩm thực tại Boma Resort là một hành trình khám phá hương vị độc đáo của biển cả Việt Nam và tinh hoa quốc tế.
        </p>
      </section>

      {/* Restaurants */}
      <section className="py-16 px-6 max-w-7xl mx-auto space-y-28">
        {restaurants.map((r) => (
          <div key={r.id}
            className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${r.align === "right" ? "md:[&>*:first-child]:order-2" : ""}`}
          >
            <div className="relative overflow-hidden aspect-[4/3]">
              <Image src={r.image} alt={r.name} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="50vw" />
            </div>
            <div className={r.align === "right" ? "md:pr-6" : "md:pl-6"}>
              <p className="text-amber-600 text-xs uppercase tracking-[0.3em] mb-2">{r.tag}</p>
              <h2 className="text-slate-900 text-3xl md:text-4xl font-light mb-4">{r.name}</h2>
              <p className="text-slate-500 leading-relaxed mb-6">{r.description}</p>
              <div className="space-y-2 mb-8">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <span className="text-amber-500">🕐</span> {r.openHours}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <span className="text-amber-500">🍽</span> {r.type}
                </div>
              </div>
              <div className="mb-8">
                <h4 className="text-xs uppercase tracking-widest text-slate-400 mb-3">Thực đơn</h4>
                <ul className="space-y-1.5">
                  {r.menu.map((item) => (
                    <li key={item} className="text-slate-600 text-sm flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/booking"
                className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-3 uppercase tracking-widest text-xs font-bold hover:bg-amber-500 hover:text-slate-900 transition-colors duration-300">
                Đặt bàn ngay →
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="bg-amber-500 py-16 px-6 text-center">
        <h2 className="text-slate-900 text-3xl font-light mb-4">Đặt bàn cho buổi tối đặc biệt</h2>
        <p className="text-slate-700 mb-8">Chúng tôi có thể chuẩn bị setup riêng cho sinh nhật, kỷ niệm hay bữa tối lãng mạn.</p>
        <Link href="/booking"
          className="inline-block bg-slate-900 text-white px-10 py-4 uppercase tracking-widest text-sm font-bold hover:bg-slate-800 transition-colors">
          Liên hệ ngay
        </Link>
      </section>

      <Footer />
    </main>
  );
}
