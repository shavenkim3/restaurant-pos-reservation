"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CalendarDays,
  CheckCircle,
  Clock3,
  Eye,
  EyeOff,
  Flame,
  Lock,
  Mail,
  ShieldCheck,
  Star,
  UtensilsCrossed,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0f0b08] px-4 py-10 sm:px-6 lg:px-8">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-orange-700/20 blur-3xl" />
      <div className="absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-orange-900/20 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/5 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden lg:block">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-3xl font-bold text-orange-50"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-700 text-white shadow-lg shadow-orange-950/40">
              <Flame size={24} />
            </span>
            Ember<span className="text-orange-500">Grill</span>
          </Link>

          <div className="mt-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-800/50 bg-orange-950/40 px-4 py-2 text-sm font-semibold text-orange-300">
              <UtensilsCrossed size={16} />
              Steak House Reservation
            </span>

            <h1 className="mt-6 max-w-xl text-5xl font-bold leading-tight text-orange-50">
              จองโต๊ะมื้อพิเศษ
              <br />
              ได้สะดวกในไม่กี่คลิก
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-8 text-stone-400">
              เข้าสู่ระบบเพื่อจองโต๊ะ ดูประวัติการจอง และรับโปรโมชั่นพิเศษจาก
              EmberGrill Steak House & Grill
            </p>
          </div>

          <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-orange-900/40 bg-[#17110d]/90 p-5">
              <CalendarDays className="text-orange-400" size={24} />
              <h3 className="mt-4 text-2xl font-bold text-orange-50">24/7</h3>
              <p className="mt-1 text-sm text-stone-500">จองออนไลน์</p>
            </div>

            <div className="rounded-3xl border border-orange-900/40 bg-[#17110d]/90 p-5">
              <Star className="text-orange-400" size={24} />
              <h3 className="mt-4 text-2xl font-bold text-orange-50">4.9</h3>
              <p className="mt-1 text-sm text-stone-500">คะแนนรีวิว</p>
            </div>

            <div className="rounded-3xl border border-orange-900/40 bg-[#17110d]/90 p-5">
              <Clock3 className="text-orange-400" size={24} />
              <h3 className="mt-4 text-2xl font-bold text-orange-50">10-22</h3>
              <p className="mt-1 text-sm text-stone-500">เวลาเปิดร้าน</p>
            </div>
          </div>

          <div className="mt-6 max-w-xl rounded-[32px] border border-orange-900/40 bg-[url('https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center p-6 shadow-2xl shadow-black/40">
            <div className="rounded-3xl bg-black/55 p-5 backdrop-blur">
              <p className="flex items-center gap-2 text-sm font-medium text-orange-300">
                <CheckCircle size={17} />
                โต๊ะว่างวันนี้
              </p>

              <div className="mt-3 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-4xl font-bold text-orange-50">
                    12 โต๊ะ
                  </h3>
                  <p className="mt-1 text-sm text-stone-300">
                    พร้อมให้จองสำหรับมื้อเย็นนี้
                  </p>
                </div>

                <span className="rounded-full bg-orange-700 px-4 py-2 text-sm font-semibold text-white">
                  เปิดอยู่
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-md">
          <div className="mb-8 text-center lg:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-3xl font-bold text-orange-50"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-700 text-white shadow-lg shadow-orange-950/40">
                <Flame size={24} />
              </span>
              Ember<span className="text-orange-500">Grill</span>
            </Link>

            <p className="mt-3 text-sm text-stone-500">
              Steak House & Grill Reservation
            </p>
          </div>

          <div className="rounded-[36px] border border-orange-900/40 bg-[#17110d]/95 p-6 shadow-2xl shadow-black/50 backdrop-blur sm:p-8">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-700/20 text-orange-400">
                <UtensilsCrossed size={26} />
              </div>

              <h1 className="mt-5 text-3xl font-bold text-orange-50">
                เข้าสู่ระบบ
              </h1>

              <p className="mt-2 text-sm leading-6 text-stone-400">
                เข้าสู่ระบบเพื่อจองโต๊ะ ดูประวัติการจอง
                และจัดการข้อมูลของคุณ
              </p>
            </div>

            <form className="mt-8 space-y-5">
              <div>
                <label className="text-sm font-medium text-stone-300">
                  อีเมล
                </label>

                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-orange-900/50 bg-[#0f0b08] px-4 py-3 focus-within:border-orange-500">
                  <Mail size={18} className="text-stone-500" />

                  <input
                    type="email"
                    placeholder="กรอกอีเมลของคุณ"
                    className="w-full bg-transparent text-sm text-orange-50 outline-none placeholder:text-stone-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-stone-300">
                  รหัสผ่าน
                </label>

                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-orange-900/50 bg-[#0f0b08] px-4 py-3 focus-within:border-orange-500">
                  <Lock size={18} className="text-stone-500" />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="กรอกรหัสผ่าน"
                    className="w-full bg-transparent text-sm text-orange-50 outline-none placeholder:text-stone-600"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-stone-500 transition hover:text-orange-400"
                    aria-label="แสดงหรือซ่อนรหัสผ่าน"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <label className="flex items-center gap-2 text-sm text-stone-400">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-orange-900 bg-[#0f0b08] accent-orange-700"
                  />
                  จดจำฉัน
                </label>

                <Link
                  href="/forgot-password"
                  className="text-sm font-semibold text-orange-400 transition hover:text-orange-300"
                >
                  ลืมรหัสผ่าน?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-orange-700 py-3.5 font-semibold text-white shadow-lg shadow-orange-950/40 transition hover:bg-orange-600"
              >
                เข้าสู่ระบบ
              </button>
            </form>

            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-orange-900/30 bg-[#0f0b08] p-4 text-sm text-stone-400">
              <ShieldCheck size={19} className="text-orange-400" />
              ข้อมูลบัญชีของคุณจะถูกใช้สำหรับการจองโต๊ะและประวัติการจองเท่านั้น
            </div>

            <div className="mt-6 rounded-2xl border border-orange-900/30 bg-[#0f0b08] p-4 text-center">
              <p className="text-sm text-stone-400">ยังไม่มีบัญชี?</p>

              <Link
                href="/register"
                className="mt-3 inline-flex w-full items-center justify-center rounded-2xl border border-orange-800/50 px-5 py-3 text-sm font-semibold text-orange-100 transition hover:bg-orange-950"
              >
                สมัครบัญชีใหม่
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}