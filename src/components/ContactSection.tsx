import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Download,
  Github,
  Globe,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { downloadResume } from "@/lib/downloadResume";
import { apiFetch } from "@/lib/api";
import { CONTACT_DATA } from "@/data/portfolioData";
import { usePortfolioSettings } from "@/hooks/usePortfolioSettings";

const ContactSection = () => {
  const { data: settings } = usePortfolioSettings();
  const [isDownloading, setIsDownloading] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const email = settings?.contact?.email || CONTACT_DATA.email;
  const phone = settings?.contact?.phoneNumbers?.[0] || CONTACT_DATA.phone;
  const location = settings?.contact?.location || CONTACT_DATA.location;
  const portfolioUrl = settings?.contact?.portfolioUrl || CONTACT_DATA.portfolioUrl;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await apiFetch("/api/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        timeoutMs: 15000,
      });

      toast.success("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Failed to send message. Try again later or email directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="surface-dark py-24 md:py-32 border-t border-white/10"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary block">
              06 / Contact
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-[#f4f2ec]">
              {CONTACT_DATA.heading}
              <br />
              <span className="text-primary">{CONTACT_DATA.subheading}</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Contact Details & Links */}
            <div className="lg:col-span-5 space-y-8">
              <div className="divide-y divide-white/10 border-y border-white/10">
                <a
                  href={`mailto:${email}`}
                  className="py-4 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#8d95a5]">
                        Email
                      </div>
                      <div className="text-base text-[#f4f2ec] group-hover:text-primary transition-colors">
                        {email}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8d95a5] group-hover:text-primary" aria-hidden="true" />
                </a>

                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="py-4 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#8d95a5]">
                        Phone
                      </div>
                      <div className="text-base text-[#f4f2ec] group-hover:text-primary transition-colors">
                        {phone}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8d95a5] group-hover:text-primary" aria-hidden="true" />
                </a>

                <a
                  href={portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-primary" aria-hidden="true" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#8d95a5]">
                        Portfolio
                      </div>
                      <div className="text-base text-[#f4f2ec] group-hover:text-primary transition-colors">
                        {CONTACT_DATA.portfolioLabel}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8d95a5] group-hover:text-primary" aria-hidden="true" />
                </a>

                <div className="py-4 flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#8d95a5]">
                      Location
                    </div>
                    <div className="text-base text-[#f4f2ec]">{location}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 text-sm text-[#e4e8f0] hover:border-primary hover:text-primary transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  LinkedIn
                </a>

                <a
                  href={CONTACT_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 text-sm text-[#e4e8f0] hover:border-primary hover:text-primary transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  GitHub
                </a>

                <button
                  type="button"
                  onClick={handleDownloadCV}
                  disabled={isDownloading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#080a0e] font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-60"
                >
                  {isDownloading ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="w-4 h-4" aria-hidden="true" />
                  )}
                  {isDownloading ? "Downloading..." : "Download Resume"}
                </button>
              </div>
            </div>

            {/* Preserved Contact Form */}
            <div className="lg:col-span-7 rounded-2xl border border-white/15 surface-dark-card p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#9aa3b2] mb-2"
                    >
                      Your Name
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      required
                      className="surface-dark border-white/15 text-[#f5f4f0] focus:border-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-[#9aa3b2] mb-2"
                    >
                      Email Address
                    </label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@company.com"
                      required
                      className="surface-dark border-white/15 text-[#f5f4f0] focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9aa3b2] mb-2"
                  >
                    Subject
                  </label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Project scope or role inquiry"
                    required
                    className="surface-dark border-white/15 text-[#f5f4f0] focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9aa3b2] mb-2"
                  >
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about what you're building..."
                    rows={5}
                    required
                    className="surface-dark border-white/15 text-[#f5f4f0] focus:border-primary resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full theme-btn-primary font-semibold text-sm transition-colors disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="w-4 h-4" aria-hidden="true" />
                  )}
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
