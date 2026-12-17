import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERTISE_GROUPS } from "@/data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const ExpertiseSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(EXPERTISE_GROUPS[0].id);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".expertise-row", {
          y: 24,
          opacity: 0,
          duration: 0.65,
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

  const activeGroup =
    EXPERTISE_GROUPS.find((g) => g.id === activeId) || EXPERTISE_GROUPS[0];

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="surface-dark py-24 md:py-32 border-t border-white/10"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-12 border-b border-white/10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary block mb-3">
                02 / Technical Expertise
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#f4f2ec]">
                Engineering Stack
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#9aa3b2] max-w-md">
              Production technologies grouped by architectural layer—focused on
              real project delivery rather than arbitrary scores.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Interactive Architectural Rows */}
            <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
              {EXPERTISE_GROUPS.map((group) => {
                const isActive = group.id === activeId;
                return (
                  <div
                    key={group.id}
                    className={`expertise-row py-6 transition-colors ${
                      isActive ? "bg-white/[0.025]" : "hover:bg-white/[0.015]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(group.id)}
                      onMouseEnter={() => setActiveId(group.id)}
                      aria-expanded={isActive}
                      className="w-full text-left px-2 sm:px-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-sm ${
                            isActive ? "text-primary" : "text-[#6f7785]"
                          }`}
                        >
                          {group.index}
                        </span>
                        <h3
                          className={`font-display text-2xl sm:text-3xl font-bold transition-colors ${
                            isActive ? "text-primary" : "text-[#f4f2ec]"
                          }`}
                        >
                          {group.title}
                        </h3>
                      </div>

                      <span className="font-mono text-xs uppercase tracking-wider text-[#8d95a5]">
                        {group.items.length} Technologies
                      </span>
                    </button>

                    <div className="px-2 sm:px-4 pt-4 pl-10 sm:pl-14">
                      <ul className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-mono border transition-colors ${
                              isActive
                                ? "border-primary/40 bg-primary/10 text-[#f4f2ec]"
                                : "border-white/10 bg-white/[0.03] text-[#b4bcc9]"
                            }`}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Editorial Readout Panel */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-2xl border border-white/15 surface-dark-card p-7 space-y-6">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-[#8d95a5]">
                <span>Active Layer</span>
                <span className="text-primary">{activeGroup.index} / 04</span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-2xl font-bold text-[#f4f2ec]">
                  {activeGroup.title}
                </h3>
                <p className="text-sm text-[#a6aebc] leading-relaxed">
                  {activeGroup.summary}
                </p>
              </div>

              <div className="editorial-rule" />

              <div className="space-y-2">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#7f8796]">
                  Included Capabilities
                </div>
                <ul className="grid grid-cols-2 gap-y-2 gap-x-3 text-xs font-mono text-[#d8dde6]">
                  {activeGroup.items.map((tech) => (
                    <li key={tech} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="truncate">{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
