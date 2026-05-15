import { Flame, Gift, Clock3 } from "lucide-react";

const promotions = [
  {
    title: "ลด 20% สำหรับ Ribeye Steak",
    description:
      "พิเศษสำหรับลูกค้าที่จองโต๊ะออนไลน์ รับส่วนลดเมนู Ribeye Steak ทันที",
    badge: "Best Seller",
    icon: Flame,
  },
  {
    title: "ฟรี Truffle Fries",
    description:
      "เมื่อสั่งสเต๊กครบ 2 จาน รับฟรี Truffle Fries 1 ที่",
    badge: "Limited",
    icon: Gift,
  },
  {
    title: "Happy Hour 17:00 - 19:00",
    description:
      "รับส่วนลดเครื่องดื่มและเมนู Grill สูงสุด 15% ในช่วงเวลา Happy Hour",
    badge: "Today",
    icon: Clock3,
  },
];

export default function PromotionSection() {
  return (
    <section
      id="promotion"
      className="bg-[#110c08] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="inline-flex rounded-full border border-orange-800/40 bg-orange-950/40 px-4 py-2 text-sm font-semibold text-orange-300">
            Special Promotion
          </span>

          <h2 className="mt-5 text-4xl font-bold text-orange-50">
            โปรโมชั่นพิเศษประจำเดือน
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-stone-400">
            โปรโมชั่นสุดคุ้มสำหรับลูกค้าที่มารับประทานอาหารที่ EmberGrill
            Steak House & Grill
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {promotions.map((promotion) => {
            const Icon = promotion.icon;

            return (
              <div
                key={promotion.title}
                className="group rounded-[32px] border border-orange-900/30 bg-[#1a140f] p-7 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-2 hover:border-orange-700/70"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-700 text-white shadow-lg shadow-orange-950/40">
                    <Icon size={26} />
                  </div>

                  <span className="rounded-full border border-orange-800/40 bg-orange-950/40 px-3 py-1 text-xs font-semibold text-orange-300">
                    {promotion.badge}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-bold text-orange-50">
                  {promotion.title}
                </h3>

                <p className="mt-4 leading-7 text-stone-400">
                  {promotion.description}
                </p>

                <button className="mt-8 rounded-full bg-orange-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
                  รับโปรโมชั่น
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}