"use client";

import Link from "next/link";
import { Flame, KeyRound, Mail, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0f0b08] px-4 py-10">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-orange-700/20 blur-3xl" />
      <div className="absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-orange-900/20 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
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
              <KeyRound size={26} />
            </div>

            <h1 className="mt-5 text-3xl font-bold text-orange-50">
              ลืมรหัสผ่าน
            </h1>

            <p className="mt-2 text-sm leading-6 text-stone-400">
              กรุณากรอกอีเมลที่ใช้สมัครสมาชิก
              เพื่อรับลิงก์สำหรับตั้งรหัสผ่านใหม่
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

            <button
              type="submit"
              className="w-full rounded-2xl bg-orange-700 py-3.5 font-semibold text-white shadow-lg shadow-orange-950/40 transition hover:bg-orange-600"
            >
              ส่งลิงก์รีเซ็ตรหัสผ่าน
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-orange-900/30 bg-[#0f0b08] p-4 text-center">
            <p className="text-sm text-stone-400">
              จำรหัสผ่านได้แล้ว?
            </p>

            <Link
              href="/login"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-orange-800/50 px-5 py-3 text-sm font-semibold text-orange-100 transition hover:bg-orange-950"
            >
              <ArrowLeft size={16} />
              กลับไปเข้าสู่ระบบ
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}