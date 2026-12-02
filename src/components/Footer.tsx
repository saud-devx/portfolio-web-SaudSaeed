import { CONTACT_DATA, HERO_DATA } from "@/data/portfolioData";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-6">
            <div className="text-2xl font-bold gradient-text">
              &lt;SaudSaeed /&gt;
            </div>

            <p className="text-muted-foreground max-w-2xl mx-auto">
              {HERO_DATA.shortTagline}
            </p>

            <div className="flex justify-center gap-6 text-sm text-muted-foreground">
              <a
                href={CONTACT_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-smooth"
              >
                LinkedIn
              </a>
              <a
                href={CONTACT_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-smooth"
              >
                GitHub
              </a>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="hover:text-primary transition-smooth"
              >
                Email
              </a>
            </div>

            <div className="pt-8 border-t border-border/50">
              <p className="text-sm text-muted-foreground">
                © {year} {HERO_DATA.fullName}. All rights reserved. • {CONTACT_DATA.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
