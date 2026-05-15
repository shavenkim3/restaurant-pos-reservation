"use client";

import { useMemo, useState } from "react";
import { Search, ShoppingCart, Utensils, X } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { categories, menus } from "../data/menus";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [search, setSearch] = useState("");

  const filteredMenus = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return menus.filter((menu) => {
      const matchCategory =
        selectedCategory === "ทั้งหมด" || menu.category === selectedCategory;

      const matchSearch =
        menu.name.toLowerCase().includes(keyword) ||
        menu.category.toLowerCase().includes(keyword) ||
        menu.description.toLowerCase().includes(keyword);

      return matchCategory && matchSearch;
    });
  }, [selectedCategory, search]);

  return (
    <main className="min-h-screen bg-[#0f0b08] text-orange-50">
      <Navbar />

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[28px] border border-orange-900/40 bg-[#17110d] p-5 shadow-xl shadow-black/20 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-orange-600/15 px-4 py-2 text-sm font-semibold text-orange-300">
                  <Utensils size={16} />
                  Menu
                </div>

                <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">
                  เมนูอาหารทั้งหมด
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-400">
                  ค้นหาเมนูได้ง่าย กรองตามหมวดหมู่ และแสดงเมนูทั้งหมดแบบเป็นระเบียบ
                </p>
              </div>

              <div className="w-full lg:max-w-md">
                <div className="flex items-center gap-3 rounded-2xl border border-orange-900/60 bg-[#0f0b08] px-4 py-3 focus-within:border-orange-500">
                  <Search size={18} className="text-orange-300" />

                  <input
                    type="text"
                    placeholder="ค้นหาเมนู เช่น สเต๊ก พาสต้า..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-stone-500"
                  />

                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="rounded-full p-1 text-stone-400 hover:bg-orange-950 hover:text-white"
                      aria-label="ล้างคำค้นหา"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                    selectedCategory === category
                      ? "bg-orange-600 text-white"
                      : "border border-orange-900/50 bg-black/20 text-stone-300 hover:bg-orange-950 hover:text-orange-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between">
            <p className="text-sm text-stone-400">
              พบ{" "}
              <span className="font-bold text-orange-400">
                {filteredMenus.length}
              </span>{" "}
              เมนู
            </p>

            <p className="text-sm text-stone-500">
              หมวดหมู่:{" "}
              <span className="font-semibold text-orange-300">
                {selectedCategory}
              </span>
            </p>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMenus.map((menu) => (
              <article
                key={menu.id}
                className="group overflow-hidden rounded-[26px] border border-orange-900/30 bg-[#17110d] transition hover:-translate-y-1 hover:border-orange-600/70"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={menu.image}
                    alt={menu.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-orange-200 backdrop-blur">
                    {menu.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="line-clamp-1 text-lg font-bold text-white">
                      {menu.name}
                    </h3>

                    <p className="shrink-0 text-lg font-extrabold text-orange-400">
                      ฿{menu.price}
                    </p>
                  </div>

                  <p className="mt-2 line-clamp-2 min-h-[48px] text-sm leading-6 text-stone-400">
                    {menu.description}
                  </p>

                  <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-orange-500">
                    <ShoppingCart size={16} />
                    เพิ่มเมนู
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredMenus.length === 0 && (
            <div className="mt-10 rounded-[28px] border border-orange-900/40 bg-[#17110d] p-8 text-center">
              <h3 className="text-2xl font-bold text-white">
                ไม่พบเมนูที่ค้นหา
              </h3>

              <p className="mt-3 text-stone-400">
                ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่อื่นอีกครั้ง
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}