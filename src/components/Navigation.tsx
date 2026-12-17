import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const getSectionTarget = (id: string): HTMLElement | null => {
  const el = document.getElementById(id);
  if (!el) return null;
  // GSAP ScrollTrigger wraps pinned sections in a .pin-spacer container whose
  // bounding rect reflects the true document flow position and pinned height.
  if (el.parentElement?.classList.contains("pin-spacer")) {
    return el.parentElement;
  }
  return el;
};

interface NavigationProps {
  onNavigate?: (sectionId: string, onComplete?: () => void) => void;
}

const Navigation = ({ onNavigate }: NavigationProps) => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const clickLockUntilRef = useRef<number>(0);

  const updateScrollState = useCallback(() => {
    const y = window.scrollY;
    setIsScrolled(y > 32);

    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    setScrollProgress(
      docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0
    );

    if (Date.now() < clickLockUntilRef.current) {
      return;
    }

    const isAtBottom =
      window.innerHeight + y >= document.documentElement.scrollHeight - 48;
    if (isAtBottom) {
      setActiveSection("contact");
      return;
    }

    const triggerLine = 160;
    for (let i = navItems.length - 1; i >= 0; i--) {
      const target = getSectionTarget(navItems[i].id);
      if (target && target.getBoundingClientRect().top <= triggerLine) {
        setActiveSection(navItems[i].id);
        return;
      }
    }

    setActiveSection("home");
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const navigateTo = (id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    clickLockUntilRef.current = Date.now() + 1250;

    const unlock = () => {
      clickLockUntilRef.current = 0;
      updateScrollState();
    };

    if (onNavigate) {
      onNavigate(id, unlock);
      return;
    }

    const target = getSectionTarget(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      window.setTimeout(unlock, 900);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
      style={
        isScrolled
          ? { backgroundColor: "color-mix(in srgb, var(--surface-dark) 88%, transparent)" }
          : undefined
      }
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-[60] bg-primary text-primary-foreground px-4 py-2 rounded font-medium text-sm"
      >
        Skip to content
      </a>

      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] bg-primary transition-[width] duration-75"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      <div className="container mx-auto px-6">
        <div className="h-16 md:h-20 flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("home");
            }}
            className="font-display font-bold tracking-tight text-lg text-[#f4f2ec] flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-primary" />
            <span>Saud Saeed</span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  className={`relative text-sm tracking-wide transition-colors py-1.5 ${
                    isActive
                      ? "text-[#f4f2ec] font-medium"
                      : "text-[#a1a8b6] hover:text-[#f4f2ec]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-primary origin-left transition-all duration-300 ${
                      isActive
                        ? "scale-x-100 opacity-100"
                        : "scale-x-0 opacity-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("contact");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono uppercase tracking-wider border border-white/20 text-[#f4f2ec] hover:border-primary hover:text-primary transition-colors rounded-full"
            >
              Let’s Talk
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden text-[#f4f2ec] p-2 -mr-2 rounded-md hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile"
          className="md:hidden bg-[#0b0e14]/95 backdrop-blur-xl border-t border-white/10 px-6 py-6 space-y-2"
        >
          {navItems.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.id);
                }}
                className={`flex items-center justify-between py-3 px-3 rounded-lg text-base transition-colors ${
                  isActive
                    ? "text-primary bg-primary/10 font-medium"
                    : "text-[#d0d5df] hover:text-white hover:bg-white/5"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs opacity-50">
                  0{idx + 1}
                </span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Navigation;
