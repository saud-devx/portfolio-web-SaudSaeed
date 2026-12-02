import { useState } from "react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>(
    SKILL_CATEGORIES[0].id
  );

  const selected =
    SKILL_CATEGORIES.find((cat) => cat.id === activeCategory) ||
    SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Technical Stack</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Core technologies and architecture patterns
            </p>
          </div>

          <div className="glass-card p-6 sm:p-8">
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {SKILL_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-smooth ${
                    activeCategory === category.id
                      ? "bg-gradient-primary text-primary-foreground shadow-glow-cyan"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-muted/40 border border-primary/15 p-6">
              <h3 className="text-lg font-semibold text-primary mb-4 text-center">
                {selected.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-2.5">
                {selected.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-foreground border border-primary/20 hover:border-primary/50 hover:bg-primary/15 transition-smooth"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
