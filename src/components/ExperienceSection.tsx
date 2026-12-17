import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Calendar, GraduationCap, MapPin } from "lucide-react";
import { apiFetch } from "@/lib/api";
import {
  EDUCATION_DATA,
  EXPERIENCES_FALLBACK,
  type ExperienceItem,
} from "@/data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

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
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const { data: experiences = EXPERIENCES_FALLBACK } = useQuery({
    queryKey: ["experiences", "redesign-v1"],
    queryFn: async () => {
      const payload = await apiFetch<
        RawExperience[] | { data?: RawExperience[] }
      >("/api/v1/experiences");
      const rawList = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
          ? payload.data
          : [];
      if (rawList.length === 0) return EXPERIENCES_FALLBACK;
      return normalizeExperiences(rawList);
    },
    placeholderData: EXPERIENCES_FALLBACK,
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (railRef.current) {
          gsap.fromTo(
            railRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".experience-timeline",
                start: "top 75%",
                end: "bottom 75%",
                scrub: 0.6,
              },
            }
          );
        }

        gsap.from(".experience-entry", {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".experience-timeline",
            start: "top 78%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [experiences.length]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="surface-light py-24 md:py-32 border-t border-black/10"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-14 border-b border-black/15">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] theme-accent-light block mb-3">
                04 / Career Timeline
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[var(--ink-light)]">
                Professional Experience
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-light-muted)]">
              Career Start: 2022 • 4+ Years Experience
            </p>
          </div>

          {/* Animated Timeline */}
          <div className="experience-timeline relative pl-7 sm:pl-10 space-y-14">
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-black/15"
            />
            <div
              ref={railRef}
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] origin-top"
              style={{ backgroundColor: "var(--accent-light)" }}
            />

            {experiences.map((exp, index) => (
              <article key={exp._id} className="experience-entry relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[33px] top-2 w-3.5 h-3.5 rounded-full border-2"
                  style={
                    exp.current
                      ? {
                          backgroundColor: "var(--accent-light)",
                          borderColor: "var(--accent-light)",
                          boxShadow: "0 0 0 4px color-mix(in srgb, var(--accent-light) 22%, transparent)",
                        }
                      : {
                          backgroundColor: "var(--surface-light)",
                          borderColor: "var(--ink-light)",
                        }
                  }
                />

                <div className="grid md:grid-cols-12 gap-6 pb-10 border-b border-black/10">
                  <div className="md:col-span-5 space-y-2">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider theme-accent-light">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {exp.current && (
                        <span
                          className="px-2 py-0.5 rounded-full border"
                          style={{
                            backgroundColor: "color-mix(in srgb, var(--accent-light) 10%, transparent)",
                            borderColor: "color-mix(in srgb, var(--accent-light) 30%, transparent)",
                          }}
                        >
                          Current
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--ink-light)]">
                      {exp.title}
                    </h3>

                    <div className="flex items-center gap-2 text-base font-semibold text-[var(--ink-light)]/90">
                      <Building2 className="w-4 h-4 theme-accent-light" aria-hidden="true" />
                      <span>{exp.company}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--ink-light-muted)] pt-1">
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          {exp.location}
                        </span>
                      )}
                      {exp.periodLabel && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          {exp.periodLabel}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-5">
                    {exp.description.length > 0 && (
                      <ul className="space-y-2.5 text-[var(--ink-light)]/85 leading-relaxed">
                        {exp.description.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                              style={{ backgroundColor: "var(--accent-light)" }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {exp.technologies.length > 0 && (
                      <ul className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="px-3 py-1 rounded-full text-xs font-mono border border-black/15 surface-light-card text-[var(--ink-light)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Minimal Education Strip */}
          <div className="mt-16 pt-10 border-t border-black/15">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <GraduationCap
                  className="w-5 h-5 theme-accent-light mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-light-muted)] block mb-1">
                    Education
                  </span>
                  <h3 className="font-display font-bold text-lg text-[var(--ink-light)]">
                    {EDUCATION_DATA.degree}
                  </h3>
                  <p className="text-sm text-[var(--ink-light-muted)]">
                    {EDUCATION_DATA.institution}
                  </p>
                </div>
              </div>

              <div className="font-mono text-sm text-[var(--ink-light)] sm:text-right">
                {EDUCATION_DATA.period}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
