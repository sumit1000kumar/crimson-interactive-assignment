import Topbar from "../components/Topbar";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import CouponSection from "../components/CouponSection";
import Plans from '../components/Plans';
import TestimonialSection from "../components/TestimonialSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f2ee] text-[#1d1d1d]">
      <header>
        <Topbar />
        <Navbar />
      </header>
      <HeroSection />
      <CouponSection code="JUNTENDO" />
      <Plans />
      <TestimonialSection />
    </div>
  );
}
