import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import PhilosophySection from "@/components/PhilosophySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (sectionId: string, onComplete?: () => void) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    const target = el.parentElement?.classList.contains("pin-spacer")
      ? el.parentElement
      : el;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: 0,
        onComplete,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
      if (onComplete) {
        window.setTimeout(onComplete, 700);
      }
    }
  };

  return (
    <div className="min-h-screen surface-dark relative">
      <Navigation onNavigate={scrollToSection} />

      <main id="main-content" tabIndex={-1}>
        <HeroSection
          onExplore={() => scrollToSection("projects")}
          onContact={() => scrollToSection("contact")}
        />
        <AboutSection />
        <ExpertiseSection />
        <ProjectsSection />
        <ExperienceSection />
        <PhilosophySection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
