"use client";

import Link from "next/link";
import { useState } from "react";
import { Flame, Menu, UtensilsCrossed, X, Phone } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    {
      name: "หน้าแรก",
      href: "/",
    },
    {
      name: "เมนูอาหาร",
      href: "/#menu",
    },
    {
      name: "จองโต๊ะ",
      href: "/#reservation",
    },
    {
      name: "โปรโมชั่น",
      href: "/#promotion",
    },
    {
      name: "ติดต่อ",
      href: "/#contact",
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-orange-900/30 bg-[#0f0b08]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 text-2xl font-bold text-orange-50"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-700 text-white shadow-lg shadow-orange-950/40">
            <Flame size={22} />
          </div>

          <div className="flex flex-col leading-none">
            <span>
              Ember<span className="text-orange-500">Grill</span>
            </span>

            <span className="mt-1 text-xs font-medium text-stone-500">
              Steak House & Grill
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-stone-300 transition hover:text-orange-400"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-full bg-orange-700 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-950/40 transition hover:bg-orange-600"
          >
            <UtensilsCrossed size={16} />
            Sign In
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-900/40 bg-[#17110d] text-orange-100 transition hover:bg-orange-950 lg:hidden"
          aria-label={menuOpen ? "ปิดเมนู" : "เปิดเมนู"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-orange-900/30 bg-[#120d09] lg:hidden">
          <div className="space-y-2 px-4 py-5">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center rounded-2xl px-4 py-3 text-sm font-medium text-stone-200 transition hover:bg-orange-950/60 hover:text-orange-300"
              >
                {item.name}
              </Link>
            ))}

            <div className="mt-4 space-y-3 border-t border-orange-900/30 pt-4">
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                <UtensilsCrossed size={18} />
                เข้าสู่ระบบ
              </Link>

              <div className="flex items-center justify-center gap-2 pt-2 text-sm text-stone-500">
                <Phone size={15} />
                02-123-4567
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}