import Link from "next/link";
import { Flame, Star, UtensilsCrossed } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(194,65,12,0.28),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(120,53,15,0.22),_transparent_30%)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-700/40 bg-orange-950/50 px-4 py-2 text-sm font-semibold text-orange-300">
            <Flame size={16} />
            จองโต๊ะร้านสเต๊กออนไลน์
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight text-orange-50 sm:text-6xl">
            จองโต๊ะร้านสเต๊ก
            <br />
            สำหรับมื้อพิเศษของคุณ
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300">
            สัมผัสบรรยากาศ Steak House & Grill ระดับพรีเมียม
            พร้อมระบบจองโต๊ะออนไลน์ที่ใช้งานง่าย เลือกวัน เวลา
            และจำนวนที่นั่งได้สะดวกก่อนเข้ารับบริการที่ร้าน
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#reservation"
              className="rounded-full bg-orange-700 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-950/40 transition hover:bg-orange-600"
            >
              จองโต๊ะเลย
            </Link>

            <Link
              href="#menu"
              className="rounded-full border border-orange-800/60 bg-stone-950 px-7 py-3 text-sm font-semibold text-orange-100 transition hover:bg-orange-950"
            >
              ดูเมนูสเต๊ก
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 rounded-3xl border border-orange-900/40 bg-stone-950/80 p-6 shadow-xl shadow-black/30">
            <div>
              <h3 className="text-3xl font-bold text-orange-400">40+</h3>

              <p className="mt-1 text-sm text-stone-400">
                เมนูพรีเมียม
              </p>
            </div>

            <div>
              <h3 className="flex items-center gap-1 text-3xl font-bold text-orange-400">
                4.9 <Star size={20} />
              </h3>

              <p className="mt-1 text-sm text-stone-400">
                คะแนนรีวิว
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-orange-400">24/7</h3>

              <p className="mt-1 text-sm text-stone-400">
                จองออนไลน์
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="h-[520px] rounded-[36px] border border-orange-900/40 bg-[url('https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center shadow-2xl shadow-black/60" />

          <div className="absolute inset-0 rounded-[36px] bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <div className="absolute bottom-6 left-6 rounded-3xl border border-orange-900/40 bg-[#17110d]/95 p-5 shadow-xl backdrop-blur">
            <p className="flex items-center gap-2 text-sm text-stone-400">
              <UtensilsCrossed size={16} />
              โต๊ะว่างวันนี้
            </p>

            <h3 className="mt-2 text-3xl font-bold text-orange-100">
              12 โต๊ะ
            </h3>

            <p className="mt-1 text-sm text-orange-400">
              เปิดให้จองแล้วตอนนี้
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}