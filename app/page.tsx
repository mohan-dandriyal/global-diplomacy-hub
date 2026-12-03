import SectionScrollAnimations from "@/components/common/SectionScrollAnimations";
import AboutSection from "@/components/common/AboutSection";
import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import ContactSection from "@/components/sections/ContactSection";
import EmbassiesSection from "@/components/sections/EmbassiesSection";
import FAQSection from "@/components/sections/FaqSection";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSections";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";

export default function Home() {
  return (
    <>
      <div className="bg-[#f4f5fe]">
        <Header />
        <HeroSection />
      </div>

      <main id="home" className="min-h-screen scroll-mt-24 bg-white">
        <AboutSection />
        <ServicesSection />
        <EmbassiesSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <SectionScrollAnimations />
    </>
  );
}
