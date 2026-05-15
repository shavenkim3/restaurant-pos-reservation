"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle,
  Eye,
  EyeOff,
  Flame,
  Gift,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Star,
  User,
  UtensilsCrossed,
} from "lucide-react";

export default function RegisterPage() {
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
              Member Reservation
            </span>

            <h1 className="mt-6 max-w-xl text-5xl font-bold leading-tight text-orange-50">
              สมัครสมาชิก
              <br />
              เพื่อจองโต๊ะได้ง่ายขึ้น
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-8 text-stone-400">
              สร้างบัญชีสำหรับจองโต๊ะออนไลน์ ดูประวัติการจอง
              และรับสิทธิพิเศษสำหรับลูกค้าของ EmberGrill Steak House & Grill
            </p>
          </div>

          <div className="mt-10 grid max-w-xl gap-4">
            <div className="flex items-start gap-4 rounded-3xl border border-orange-900/40 bg-[#17110d]/90 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-700/20 text-orange-400">
                <CheckCircle size={24} />
              </div>

              <div>
                <h3 className="font-bold text-orange-50">
                  จองโต๊ะออนไลน์ได้รวดเร็ว
                </h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">
                  เลือกวัน เวลา และจำนวนที่นั่งได้สะดวกก่อนเข้ารับบริการที่ร้าน
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-3xl border border-orange-900/40 bg-[#17110d]/90 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-700/20 text-orange-400">
                <Gift size={24} />
              </div>

              <div>
                <h3 className="font-bold text-orange-50">
                  รับโปรโมชั่นสำหรับสมาชิก
                </h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">
                  เข้าถึงโปรโมชันเมนูสเต๊ก เครื่องดื่ม และสิทธิพิเศษประจำเดือน
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-3xl border border-orange-900/40 bg-[#17110d]/90 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-700/20 text-orange-400">
                <Star size={24} />
              </div>

              <div>
                <h3 className="font-bold text-orange-50">
                  บันทึกประวัติการจอง
                </h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">
                  ตรวจสอบรายการจองที่ผ่านมาและสถานะการจองล่าสุดได้ในบัญชีของคุณ
                </p>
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
                <User size={26} />
              </div>

              <h1 className="mt-5 text-3xl font-bold text-orange-50">
                สมัครสมาชิก
              </h1>

              <p className="mt-2 text-sm leading-6 text-stone-400">
                สร้างบัญชีเพื่อจองโต๊ะ ดูประวัติการจอง
                และรับโปรโมชั่นพิเศษจากร้าน
              </p>
            </div>

            <form className="mt-8 space-y-5">
              <div>
                <label className="text-sm font-medium text-stone-300">
                  ชื่อผู้ใช้งาน
                </label>

                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-orange-900/50 bg-[#0f0b08] px-4 py-3 focus-within:border-orange-500">
                  <User size={18} className="text-stone-500" />

                  <input
                    type="text"
                    placeholder="กรอกชื่อของคุณ"
                    className="w-full bg-transparent text-sm text-orange-50 outline-none placeholder:text-stone-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-stone-300">
                  อีเมล
                </label>

                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-orange-900/50 bg-[#0f0b08] px-4 py-3 focus-within:border-orange-500">
                  <Mail size={18} className="text-stone-500" />

                  <input
                    type="email"
                    placeholder="กรอกอีเมล"
                    className="w-full bg-transparent text-sm text-orange-50 outline-none placeholder:text-stone-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-stone-300">
                  เบอร์โทรศัพท์
                </label>

                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-orange-900/50 bg-[#0f0b08] px-4 py-3 focus-within:border-orange-500">
                  <Phone size={18} className="text-stone-500" />

                  <input
                    type="tel"
                    placeholder="กรอกเบอร์โทรศัพท์"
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

              <div className="flex items-start gap-2 rounded-2xl border border-orange-900/30 bg-[#0f0b08] p-4 text-sm leading-6 text-stone-400">
                <ShieldCheck size={19} className="mt-0.5 shrink-0 text-orange-400" />
                สมัครสมาชิกเพื่อใช้สำหรับการจองโต๊ะและประวัติการจองเท่านั้น
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-orange-700 py-3.5 font-semibold text-white shadow-lg shadow-orange-950/40 transition hover:bg-orange-600"
              >
                สมัครสมาชิก
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-orange-900/30 bg-[#0f0b08] p-4 text-center">
              <p className="text-sm text-stone-400">มีบัญชีอยู่แล้ว?</p>

              <Link
                href="/login"
                className="mt-3 inline-flex w-full items-center justify-center rounded-2xl border border-orange-800/50 px-5 py-3 text-sm font-semibold text-orange-100 transition hover:bg-orange-950"
              >
                เข้าสู่ระบบ
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}