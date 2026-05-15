import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MenuPreview from "./components/MenuPreview";
import ReservationSection from "./components/ReservationSection";
import Footer from "./components/Footer";
import PromotionSection from "./components/PromotionSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0b08] text-stone-100">
<Navbar />
<HeroSection />
<MenuPreview />
<PromotionSection />
<ReservationSection />
<Footer />
    </main>
  );
}