import { Code, Globe, Users, Zap, GraduationCap } from "lucide-react";
import { ABOUT_DATA } from "@/data/portfolioData";

const highlights = [
  {
    icon: Code,
    title: "Angular 19+ Architecture",
    description: "Signals, Standalone Components & Zoneless reactivity",
  },
  {
    icon: Globe,
    title: "Full-Stack Delivery",
    description: "Node.js, Express.js, MongoDB & Firebase",
  },
  {
    icon: Users,
    title: "Global Agile Teams",
    description: "US, UAE & Pakistan engineering collaboration",
  },
  {
    icon: Zap,
    title: "Performance & UX",
    description: "OnPush, @defer views & responsive interfaces",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">{ABOUT_DATA.heading}</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              {ABOUT_DATA.subtitle}
            </p>
          </div>

          <div className="glass-card p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold mb-3 text-primary">
                    {ABOUT_DATA.journeyHeading}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {ABOUT_DATA.expandedBio}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-muted/50 border border-primary/15 flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div className="text-sm">
                    <div className="font-semibold text-foreground">
                      {ABOUT_DATA.education.degree}
                    </div>
                    <div className="text-muted-foreground">
                      {ABOUT_DATA.education.institution}
                    </div>
                    <div className="text-xs font-mono text-primary mt-1">
                      {ABOUT_DATA.education.period} • CGPA {ABOUT_DATA.education.cgpa}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3.5 rounded-lg bg-muted/50 hover:bg-muted/70 transition-smooth"
                  >
                    <div className="flex-shrink-0 w-9 h-9 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {ABOUT_DATA.stats.map((stat) => (
              <div key={stat.label} className="text-center glass-card p-6">
                <div className="text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
