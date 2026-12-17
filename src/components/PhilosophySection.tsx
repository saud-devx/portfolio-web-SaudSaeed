import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { PHILOSOPHY_ITEMS } from "@/data/portfolioData";

const marqueeWords = [
  "Clean & Maintainable Code",
  "Scalable Architecture",
  "Practical Problem-Solving",
  "Responsive Experiences",
  "Reliable Backend Systems",
  "Business-Focused Engineering",
  "Continuous Learning",
];

const PhilosophySection = () => {
  const [isRunning, setIsRunning] = useState(true);

  return (
    <section
      id="philosophy"
      className="surface-dark py-24 md:py-28 border-t border-white/10 overflow-hidden"
    >
      {/* Kinetic Editorial Typography Strip with Pause/Play Control */}
      <div className="border-y border-white/10 py-5 mb-16 relative">
        <div className="container mx-auto px-6 flex items-center justify-between mb-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            Engineering Mindset
          </span>
          <button
            type="button"
            onClick={() => setIsRunning((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 text-xs font-mono text-[#a1a8b6] hover:text-white hover:border-white/35 transition-colors"
          >
            {isRunning ? (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" />
                Pause ticker
              </>
            ) : (
              <>
                <Play className="w-3 h-3" aria-hidden="true" />
                Play ticker
              </>
            )}
          </button>
        </div>

        <div className="overflow-hidden" aria-hidden="true">
          <div
            className="marquee-track flex items-center gap-10"
            data-running={isRunning ? "true" : "false"}
          >
            {[...marqueeWords, ...marqueeWords].map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-white/20 whitespace-nowrap flex items-center gap-10"
              >
                <span className="hover:text-primary transition-colors">{word}</span>
                <span className="text-primary/50 text-xl">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Principles Editorial List */}
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 items-start mb-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary block mb-3">
                05 / Approach
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] text-[#f4f2ec]">
                How I Engineer Software
              </h2>
            </div>
            <p className="lg:col-span-7 text-base sm:text-lg text-[#a1a8b6] leading-relaxed">
              Every project starts with understanding the underlying business
              workflow—then choosing simple, composable patterns across Angular,
              Node.js, Express, and MongoDB that stay maintainable long after launch.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12 divide-y divide-white/10 border-t border-white/10">
            {PHILOSOPHY_ITEMS.map((item) => (
              <div
                key={item.code}
                className="py-6 flex items-baseline gap-5 group border-b border-white/10"
              >
                <span className="font-mono text-xs text-primary shrink-0">
                  {item.code}
                </span>
                <div>
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-[#f4f2ec] group-hover:text-primary transition-colors mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9aa3b2] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
