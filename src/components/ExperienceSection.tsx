import { useQuery } from "@tanstack/react-query";
import { MapPin, Calendar, Building } from "lucide-react";
import { apiFetch } from "@/lib/api";
import {
  EXPERIENCES_FALLBACK,
  type ExperienceItem,
} from "@/data/portfolioData";

interface RawExperience {
  _id: string;
  company: string;
  title: string;
  location?: string;
  startDate?: string;
  endDate?: string | null;
  current?: boolean;
  periodLabel?: string;
  description?: string[] | string;
  technologies?: string[];
}

const formatMonthYear = (dateStr?: string | null): string => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
};

const normalizeExperiences = (items: RawExperience[]): ExperienceItem[] =>
  items.map((exp) => {
    const startLabel = formatMonthYear(exp.startDate);
    const endLabel =
      exp.current || !exp.endDate ? "Present" : formatMonthYear(exp.endDate);
    const periodLabel =
      exp.periodLabel || (startLabel ? `${startLabel} – ${endLabel}` : "");

    const description = Array.isArray(exp.description)
      ? exp.description
      : typeof exp.description === "string" && exp.description.trim()
        ? exp.description
            .split("\n")
            .map((line) => line.replace(/^[-•]\s*/, "").trim())
            .filter(Boolean)
        : [];

    return {
      _id: exp._id,
      title: exp.title,
      company: exp.company,
      location: exp.location || "",
      startDate: exp.startDate || "",
      endDate: exp.endDate || null,
      current: Boolean(exp.current || !exp.endDate),
      periodLabel,
      description,
      technologies: Array.isArray(exp.technologies) ? exp.technologies : [],
    };
  });

const ExperienceSection = () => {
  const { data: experiences = EXPERIENCES_FALLBACK } = useQuery({
    queryKey: ["experiences", "portfolio-2026-v2"],
    queryFn: async () => {
      const payload = await apiFetch<
        RawExperience[] | { data?: RawExperience[] }
      >("/api/v1/experiences");
      const rawList = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
          ? payload.data
          : [];

      if (rawList.length === 0) {
        return EXPERIENCES_FALLBACK;
      }
      return normalizeExperiences(rawList);
    },
    placeholderData: EXPERIENCES_FALLBACK,
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Professional Experience</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Building scalable solutions for global engineering teams
            </p>
          </div>

          <div className="space-y-8">
            {experiences.map((exp) => (
              <div
                key={exp._id}
                className="glass-card p-8 hover:shadow-glow-cyan transition-smooth"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-primary mb-2">
                      {exp.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <Building className="w-4 h-4 text-secondary" />
                      <span className="text-lg font-medium text-foreground">
                        {exp.company}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-muted-foreground">
                      {exp.location && (
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      )}
                      {exp.location && exp.periodLabel && (
                        <span className="hidden sm:inline">•</span>
                      )}
                      {exp.periodLabel && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.periodLabel}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {exp.description.length > 0 && (
                  <div className="mb-6">
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
