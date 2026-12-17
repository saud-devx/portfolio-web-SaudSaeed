import { ArrowUp } from "lucide-react";
import { CONTACT_DATA, HERO_DATA } from "@/data/portfolioData";

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="surface-dark border-t border-white/10 py-10">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8d95a5]">
          <div className="flex items-center gap-3">
            <span className="text-[#f4f2ec] font-semibold">
              {HERO_DATA.fullName}
            </span>
            <span aria-hidden="true">/</span>
            <span>MEAN Stack Developer</span>
          </div>

          <div>
            © {year} {HERO_DATA.fullName}. {CONTACT_DATA.location}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#b4bcc9] hover:text-primary transition-colors py-1"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
