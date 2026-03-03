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
import Reveal from "../components/ui/Reveal";

export default function LandingPage() {
  return (
    <>
      {/* Hero fica acima da dobra — sem animação de entrada */}
      <HeroSection />

      <Reveal>
        <FeaturedProjectsSection />
      </Reveal>

      <Reveal delay={60}>
        <TestimonialsSection />
      </Reveal>

      <Reveal delay={60}>
        <ServicesSection />
      </Reveal>

      <Reveal delay={60}>
        <AboutSection />
      </Reveal>

      <Reveal delay={60}>
        <ManifestoSection />
      </Reveal>

      <Reveal delay={60}>
        <CTASection />
      </Reveal>
    </>
  );
}
