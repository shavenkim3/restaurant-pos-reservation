import Link from "next/link";
import { ArrowRight } from "lucide-react";

const menus = [
  {
    name: "สเต๊กริบอายพรีเมียม",
    price: "฿690",
    category: "เมนูซิกเนเจอร์",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "ซี่โครงหมูบาร์บีคิว",
    price: "฿590",
    category: "เมนูกริลล์พิเศษ",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "มันบดทรัฟเฟิล",
    price: "฿220",
    category: "เครื่องเคียง",
    image:
      "https://images.unsplash.com/photo-1633436374961-09b92742047b?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function MenuPreview() {
  return (
    <section id="menu" className="bg-[#140f0b] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="inline-flex rounded-full border border-orange-800/50 bg-orange-950/40 px-4 py-2 text-sm font-semibold text-orange-300">
            เมนูแนะนำ
          </span>

          <h2 className="mt-5 text-4xl font-bold text-orange-50">
            เมนูยอดนิยมของ EmberGrill
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-stone-400">
            คัดสรรเมนูสเต๊กและอาหารกริลล์คุณภาพพรีเมียม
            พร้อมเสิร์ฟสำหรับมื้อพิเศษของคุณ
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {menus.map((menu) => (
            <div
              key={menu.name}
              className="overflow-hidden rounded-[32px] border border-orange-900/30 bg-[#1c1510] shadow-xl shadow-black/20 transition hover:-translate-y-2 hover:border-orange-700/70"
            >
              <div
                className="h-64 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${menu.image})`,
                }}
              />

              <div className="p-6">
                <p className="text-sm font-semibold text-orange-400">
                  {menu.category}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-orange-50">
                  {menu.name}
                </h3>

                <div className="mt-5 flex items-center justify-between">
                  <p className="text-3xl font-bold text-orange-500">
                    {menu.price}
                  </p>

                  <button className="rounded-full bg-orange-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-orange-600">
                    เพิ่มลงออเดอร์
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full border border-orange-700/50 bg-orange-950/40 px-7 py-3 text-sm font-semibold text-orange-100 transition hover:border-orange-600 hover:bg-orange-900/40"
          >
            ดูเมนูทั้งหมด
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}