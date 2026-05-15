import { CalendarDays } from "lucide-react";

export default function ReservationSection() {
  return (
    <section id="reservation" className="bg-[#0f0b08] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[36px] border border-orange-900/40 bg-[#17110d] p-10 text-white shadow-2xl shadow-black/40 lg:p-16">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-700/20 px-4 py-2 text-sm font-semibold text-orange-300">
            <CalendarDays size={16} />
            Online Reservation
          </span>

          <h2 className="mt-5 text-4xl font-bold text-orange-50">
            จองโต๊ะล่วงหน้าสำหรับมื้อพิเศษ
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-stone-400">
            เลือกวัน เวลา และจำนวนที่นั่งได้ง่ายผ่านระบบออนไลน์
            เหมาะสำหรับร้าน Steak House ที่ต้องการจัดการโต๊ะและคิวลูกค้าอย่างเป็นระบบ
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <input
            type="text"
            placeholder="ชื่อผู้จอง"
            className="rounded-2xl border border-orange-900/50 bg-[#0f0b08] px-5 py-4 text-white outline-none transition placeholder:text-stone-500 focus:border-orange-500"
          />

          <input
            type="tel"
            placeholder="เบอร์โทรศัพท์"
            className="rounded-2xl border border-orange-900/50 bg-[#0f0b08] px-5 py-4 text-white outline-none transition placeholder:text-stone-500 focus:border-orange-500"
          />

          <input
            type="date"
            className="rounded-2xl border border-orange-900/50 bg-[#0f0b08] px-5 py-4 text-white outline-none transition focus:border-orange-500"
          />

          <input
            type="time"
            className="rounded-2xl border border-orange-900/50 bg-[#0f0b08] px-5 py-4 text-white outline-none transition focus:border-orange-500"
          />

          <select className="rounded-2xl border border-orange-900/50 bg-[#0f0b08] px-5 py-4 text-white outline-none transition focus:border-orange-500 md:col-span-2">
            <option>จำนวนลูกค้า</option>
            <option>1 - 2 คน</option>
            <option>3 - 4 คน</option>
            <option>5 - 6 คน</option>
            <option>มากกว่า 6 คน</option>
          </select>
        </div>

        <button className="mt-8 w-full rounded-2xl bg-orange-700 px-6 py-4 text-lg font-semibold text-white shadow-lg shadow-orange-950/40 transition hover:bg-orange-600">
          ยืนยันการจองโต๊ะ
        </button>
      </div>
    </section>
  );
}