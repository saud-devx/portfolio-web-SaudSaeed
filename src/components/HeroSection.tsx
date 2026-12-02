import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, MapPin, Code2, Loader2 } from "lucide-react";
import profileImage from "@/assets/profile-image.jpg";
import { toast } from "sonner";
import { downloadResume } from "@/lib/downloadResume";
import { HERO_DATA } from "@/data/portfolioData";

const HeroSection = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const fullText = HERO_DATA.primaryHeadline;

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 55);

    return () => clearInterval(timer);
  }, [fullText]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDownloadCV = async () => {
    try {
      setIsDownloading(true);
      await downloadResume();
      toast.success("Resume downloaded ✅");
    } catch {
      toast.error("Failed to download resume");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in-up">
            <div className="relative w-36 h-36 mx-auto mb-6">
              <img
                src={profileImage}
                alt={HERO_DATA.fullName}
                className="w-full h-full rounded-full object-cover object-top border-4 border-primary glow-effect"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-15 animate-pulse pointer-events-none" />
            </div>
          </div>

          <div
            className="space-y-5 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              <span className="gradient-text">{HERO_DATA.fullName}</span>
            </h1>

            <div className="flex items-center justify-center px-3">
              <h2 className="text-lg sm:text-xl md:text-2xl text-foreground font-mono text-center leading-snug">
                <span className="typewriter">{displayText || "\u00A0"}</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-primary/90 font-medium">
              {HERO_DATA.shortTagline}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-primary" />
                {HERO_DATA.location}
              </span>
              <span className="hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5 text-primary font-mono">
                <Code2 className="w-4 h-4" />
                {HERO_DATA.experienceLabel}
              </span>
            </div>

            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed pt-2">
              {HERO_DATA.conciseBio}
            </p>
          </div>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center mt-8 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Button
              onClick={() => scrollToSection("contact")}
              size="lg"
              className="bg-gradient-primary hover:shadow-glow-cyan transition-smooth"
            >
              Get In Touch
            </Button>
            <Button
              onClick={() => scrollToSection("projects")}
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
            >
              View Projects
            </Button>
            <Button
              onClick={handleDownloadCV}
              disabled={isDownloading}
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
            >
              {isDownloading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              {isDownloading ? "Downloading..." : "Download CV"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
