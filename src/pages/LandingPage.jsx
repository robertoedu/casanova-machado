// ============================================================
// LandingPage — one-page home com todas as seções
// Ordem: Hero → Vitrine → Prova Social → Serviços → Quem somos → Manifesto → CTA
// ============================================================
import HeroSection from "../components/home/HeroSection";
import FeaturedProjectsSection from "../components/home/FeaturedProjectsSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import ServicesSection from "../components/home/ServicesSection";
import AboutSection from "../components/home/AboutSection";
import ManifestoSection from "../components/home/ManifestoSection";
import CTASection from "../components/home/CTASection";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection />
      <TestimonialsSection />
      <ServicesSection />
      <AboutSection />
      <ManifestoSection />
      <CTASection />
    </>
  );
}
