import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_DATA } from "@/data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="surface-light py-24 md:py-32 border-t border-black/10"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="about-reveal flex items-center justify-between pb-6 mb-12 border-b border-black/15">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-light-muted)]">
              01 / {ABOUT_DATA.eyebrow}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] theme-accent-light">
              {ABOUT_DATA.roleLine}
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Editorial Display Statement */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="about-reveal font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-[1.08] tracking-tight text-[var(--ink-light)]">
                {ABOUT_DATA.headline}
              </h2>

              <p className="about-reveal text-lg sm:text-xl text-[var(--ink-light)]/85 leading-relaxed">
                {ABOUT_DATA.summary}
              </p>

              <p className="about-reveal text-base text-[var(--ink-light-muted)] leading-relaxed max-w-2xl">
                {ABOUT_DATA.focusNote}
              </p>
            </div>

            {/* Structured Architecture & Facts */}
            <div className="lg:col-span-5 space-y-8">
              <div className="about-reveal grid grid-cols-2 gap-px bg-black/15 border border-black/15 rounded-xl overflow-hidden">
                {ABOUT_DATA.facts.map((fact) => (
                  <div key={fact.label} className="surface-light p-6">
                    <div className="font-mono text-xs uppercase tracking-wider text-[var(--ink-light-muted)] mb-2">
                      {fact.label}
                    </div>
                    <div className="font-display font-bold text-2xl sm:text-3xl text-[var(--ink-light)]">
                      {fact.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Clean Technical Flow Visual */}
              <div className="about-reveal rounded-xl border border-black/15 surface-light-card p-6 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[var(--ink-light-muted)]">
                  <span>System Architecture Focus</span>
                  <span className="theme-accent-light">End-to-End</span>
                </div>
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between py-2 border-b border-black/10">
                    <span className="text-[var(--ink-light)] font-medium">Client Layer</span>
                    <span className="text-[var(--ink-light-muted)]">Angular • React • TypeScript</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-black/10">
                    <span className="text-[var(--ink-light)] font-medium">API &amp; Auth</span>
                    <span className="text-[var(--ink-light-muted)]">Node.js • Express • REST • JWT</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-[var(--ink-light)] font-medium">Persistence &amp; Cloud</span>
                    <span className="text-[var(--ink-light-muted)]">MongoDB Atlas • Firebase • Vercel</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
