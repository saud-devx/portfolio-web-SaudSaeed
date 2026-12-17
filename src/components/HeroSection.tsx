import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Download, Loader2, MapPin } from "lucide-react";
import profileImage from "@/assets/profile-image.jpg";
import { HERO_DATA } from "@/data/portfolioData";
import { downloadResume } from "@/lib/downloadResume";
import { toast } from "sonner";

const HeroCanvas3D = lazy(() => import("@/components/HeroCanvas3D"));

interface HeroSectionProps {
  onExplore?: () => void;
  onContact?: () => void;
}

const HeroSection = ({ onExplore, onContact }: HeroSectionProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        gsap.from(".hero-portrait-frame", {
          scale: 0.94,
          opacity: 0,
          duration: 1,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string, cb?: () => void) => {
    if (cb) {
      cb();
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleDownloadCV = async () => {
    try {
      setIsDownloading(true);
      await downloadResume();
      toast.success("Resume downloaded");
    } catch {
      toast.error("Failed to download resume");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      ref={rootRef}
      id="home"
      className="surface-dark relative min-h-[100dvh] flex flex-col justify-between pt-24 pb-10 overflow-hidden"
    >
      {/* Interactive 3D wireframe + node field */}
      <Suspense fallback={null}>
        <HeroCanvas3D />
      </Suspense>

      {/* Subtle ambient vignette for crisp text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 30%, var(--hero-glow), transparent 55%), linear-gradient(to bottom, transparent, var(--surface-dark))",
        }}
      />

      <div className="container mx-auto px-6 relative z-10 my-auto py-8 md:py-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Editorial left column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="hero-stagger flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#a1a8b6]">
              <span className="inline-flex items-center gap-1.5 text-primary">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Available for Full-Stack Roles
              </span>
              <span aria-hidden="true" className="opacity-40">/</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                {HERO_DATA.location}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="hero-stagger font-display font-extrabold tracking-[-0.03em] leading-[0.94] text-[clamp(3rem,8vw,6.75rem)] text-[#f4f2ec]">
                SAUD SAEED
              </h1>
              <p className="hero-stagger font-mono text-sm sm:text-base md:text-lg tracking-[0.22em] uppercase text-primary font-medium">
                {HERO_DATA.roleTitle}
              </p>
            </div>

            <p className="hero-stagger text-lg sm:text-xl md:text-2xl text-[#d1d5de] max-w-2xl leading-relaxed font-normal">
              {HERO_DATA.tagline}
            </p>

            {/* Clear CTA actions */}
            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollTo("projects", onExplore)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full theme-btn-primary font-semibold text-sm tracking-wide transition-colors"
              >
                Explore My Work
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact", onContact)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-[#f4f2ec] font-medium text-sm tracking-wide hover:border-primary hover:text-primary transition-colors"
              >
                Contact Me
              </button>

              <button
                type="button"
                onClick={handleDownloadCV}
                disabled={isDownloading}
                className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-mono text-[#a1a8b6] hover:text-primary transition-colors disabled:opacity-60"
              >
                {isDownloading ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="w-4 h-4" aria-hidden="true" />
                )}
                {isDownloading ? "Downloading..." : "Resume PDF"}
              </button>
            </div>

            {/* Subtle stack indicators */}
            <div className="hero-stagger pt-6 border-t border-white/10 max-w-xl">
              <ul
                aria-label="Core MEAN Stack technologies"
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono uppercase tracking-[0.16em] text-[#98a0af]"
              >
                {HERO_DATA.stackIndicators.map((tech, index) => (
                  <li key={tech} className="flex items-center gap-2">
                    <span className="text-primary/80">0{index + 1}</span>
                    <span className="text-[#e3e6ed]">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Editorial portrait frame */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="hero-portrait-frame relative w-64 sm:w-72 lg:w-full max-w-[320px]">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 surface-dark-card shadow-2xl">
                <img
                  src={profileImage}
                  alt="Saud Saeed, MEAN Stack Developer"
                  width={320}
                  height={384}
                  fetchPriority="high"
                  className="w-full aspect-[4/4.6] object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, var(--surface-dark) 0%, transparent 55%)",
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-xs font-mono">
                  <div>
                    <div className="text-[#f4f2ec] font-medium">4+ Years</div>
                    <div className="text-[#9aa3b2]">Production Delivery</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-primary/15 border border-primary/40 text-primary">
                    2022–Present
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="container mx-auto px-6 relative z-10 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#8f97a6]">
        <span>Full-Stack Web Engineering</span>
        <button
          type="button"
          onClick={() => scrollTo("about")}
          className="inline-flex items-center gap-2 hover:text-primary transition-colors py-1"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
