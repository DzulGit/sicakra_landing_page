import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import StatsSection from "@/components/landing/StatsSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import PaketSection from "@/components/landing/PaketSection";
import ShowcaseSection from "@/components/landing/ShowcaseSection";
import CaraDaftarSection from "@/components/landing/CaraDaftarSection";
import FormDaftarSection from "@/components/landing/FormDaftarSection";
import TestimoniSection from "@/components/landing/TestimoniSection";
import FaqSection from "@/components/landing/FaqSection";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Global background */}
      <div className="fixed inset-0 bg-[#050816] -z-10" />
      <div className="fixed inset-0 bg-grid -z-10 animate-grid-fade" />

      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <PaketSection />
      <ShowcaseSection />
      <CaraDaftarSection />
      <FormDaftarSection />
      <TestimoniSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
