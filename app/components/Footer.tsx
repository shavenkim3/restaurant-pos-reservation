export default function Footer() {
  return (
    <footer id="contact" className="border-t border-orange-900/30 bg-[#0b0806] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <div>
          <h3 className="text-2xl font-bold text-orange-50">
            Ember<span className="text-orange-500">Grill</span>
          </h3>

          <p className="mt-2 text-sm text-stone-500">
            Steak House POS & Reservation System
          </p>
        </div>

        <div className="text-sm text-stone-500">
          © 2026 EmberGrill. All rights reserved.
        </div>
      </div>
    </footer>
  );
}