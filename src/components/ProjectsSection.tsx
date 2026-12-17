import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Layers,
  ShieldCheck,
  X,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { PROJECTS_DATA, type ProjectItem } from "@/data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const normalizeUrl = (url?: string) =>
  (url || "").toLowerCase().replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");

const mergeWithFallback = (apiItem: Partial<ProjectItem> & { _id: string; title: string }): ProjectItem => {
  const match = PROJECTS_DATA.find(
    (p) =>
      (apiItem.liveUrl && normalizeUrl(p.liveUrl) === normalizeUrl(apiItem.liveUrl)) ||
      p.title.toLowerCase() === apiItem.title.toLowerCase()
  );

  return {
    _id: apiItem._id,
    title: apiItem.title,
    categoryLabel: apiItem.categoryLabel || match?.categoryLabel || (apiItem.category === "frontend" ? "Frontend Web Application" : "Full-Stack Web Application"),
    category: apiItem.category || match?.category || "fullstack",
    shortDescription: apiItem.shortDescription || apiItem.description || match?.shortDescription || "",
    description: apiItem.description || apiItem.shortDescription || match?.description || "",
    role: apiItem.role || match?.role || "Full-Stack Developer",
    contribution: apiItem.contribution || match?.contribution || apiItem.shortDescription || "",
    liveUrl: apiItem.liveUrl || match?.liveUrl || "",
    adminUrl: apiItem.adminUrl || match?.adminUrl,
    repoUrl: apiItem.repoUrl || match?.repoUrl,
    techStack: apiItem.techStack?.length ? apiItem.techStack : match?.techStack || [],
    features: apiItem.features?.length ? apiItem.features : match?.features || [],
    pinned: apiItem.pinned ?? match?.pinned ?? false,
    visible: apiItem.visible ?? true,
    order: apiItem.order ?? match?.order ?? 99,
    coverImage: apiItem.coverImage?.url ? apiItem.coverImage : match?.coverImage,
    secondaryImage: apiItem.secondaryImage?.url ? apiItem.secondaryImage : match?.secondaryImage,
  };
};

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [previewVariant, setPreviewVariant] = useState<Record<string, "primary" | "secondary">>({});

  const { data: projects = PROJECTS_DATA } = useQuery({
    queryKey: ["projects", "redesign-v1"],
    queryFn: async () => {
      const data = await apiFetch<Array<Partial<ProjectItem> & { _id: string; title: string }>>("/api/v1/projects");
      if (!Array.isArray(data) || data.length === 0) {
        return PROJECTS_DATA;
      }
      return data
        .map(mergeWithFallback)
        .sort((a, b) => {
          if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
          return (a.order ?? 0) - (b.order ?? 0);
        });
    },
    placeholderData: PROJECTS_DATA,
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || projects.length <= 1) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const totalPanels = projects.length;
          const tween = gsap.to(track, {
            xPercent: (-100 * (totalPanels - 1)) / totalPanels,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
              end: () => `+=${window.innerWidth * (totalPanels - 1) * 0.85}`,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  totalPanels - 1,
                  Math.max(0, Math.round(self.progress * (totalPanels - 1)))
                );
                setActiveIndex(idx);
              },
            },
          });

          return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
          };
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [projects.length]);

  const scrollToSlide = (targetIdx: number) => {
    const section = sectionRef.current;
    const bounded = Math.max(0, Math.min(projects.length - 1, targetIdx));
    setActiveIndex(bounded);

    if (!section) return;
    const st = ScrollTrigger.getAll().find((t) => t.trigger === section);
    if (st && projects.length > 1) {
      const progress = bounded / (projects.length - 1);
      const y = st.start + (st.end - st.start) * progress;
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      const card = document.getElementById(`project-slide-${bounded}`);
      card?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openCaseStudy = (project: ProjectItem) => {
    setSelectedProject(project);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeCaseStudy = () => {
    dialogRef.current?.close();
  };

  // Fallback light-dismiss for browsers without native closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedProject(null);
    };

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="surface-dark relative border-t border-white/10 overflow-hidden"
    >
      {/* Header bar */}
      <div className="container mx-auto px-6 pt-20 pb-8 lg:pt-24 lg:pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary block mb-2">
              03 / Selected Projects
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#f4f2ec]">
              Featured Client Work
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-sm text-[#a1a8b6]" aria-live="polite">
              <strong className="text-[#f4f2ec]">
                {String(activeIndex + 1).padStart(2, "0")}
              </strong>{" "}
              / {String(projects.length).padStart(2, "0")}
            </span>

            <div className="hidden lg:flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous project"
                disabled={activeIndex === 0}
                onClick={() => scrollToSlide(activeIndex - 1)}
                className="p-2.5 rounded-full border border-white/15 text-[#f4f2ec] hover:border-primary hover:text-primary disabled:opacity-30 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                disabled={activeIndex === projects.length - 1}
                onClick={() => scrollToSlide(activeIndex + 1)}
                className="p-2.5 rounded-full border border-white/15 text-[#f4f2ec] hover:border-primary hover:text-primary disabled:opacity-30 transition-colors"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal pinned track on desktop; vertical stack on mobile/tablet */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row lg:w-[var(--track-width)] pb-16 lg:pb-20"
        style={
          {
            "--track-width": `${projects.length * 100}vw`,
          } as React.CSSProperties
        }
      >
        {projects.map((project, index) => {
          const variant = previewVariant[project._id] || "primary";
          const activeImg =
            variant === "secondary" && project.secondaryImage?.url
              ? project.secondaryImage
              : project.coverImage;

          return (
            <article
              key={project._id}
              id={`project-slide-${index}`}
              className="w-full lg:w-screen lg:shrink-0 px-6 py-8 lg:py-6"
            >
              <div className="container mx-auto">
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Project Metadata */}
                  <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest">
                      <span className="text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true" className="text-white/30">
                        —
                      </span>
                      <span className="text-[#9aa3b2]">
                        {project.categoryLabel || project.category}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] text-[#f4f2ec]">
                      {project.title}
                    </h3>

                    <p className="text-base text-[#c4cbd6] leading-relaxed">
                      {project.shortDescription}
                    </p>

                    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4 space-y-2 text-sm">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-primary">
                        Role: {project.role}
                      </div>
                      <p className="text-[#aeb6c4] leading-relaxed">
                        {project.contribution}
                      </p>
                    </div>

                    {/* Tech badges */}
                    <ul className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="px-3 py-1 rounded-full text-xs font-mono border border-white/15 bg-white/[0.03] text-[#dce1ea]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {/* Links + Case study trigger */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full theme-btn-primary font-semibold text-sm transition-colors"
                        >
                          Live Website
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}

                      {project.adminUrl && (
                        <a
                          href={project.adminUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/20 text-[#f4f2ec] text-sm font-medium hover:border-primary hover:text-primary transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                          Admin Panel
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="p-2.5 rounded-full border border-white/20 text-[#f4f2ec] hover:border-primary hover:text-primary transition-colors"
                        >
                          <Github className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => openCaseStudy(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider text-[#b4bcc9] hover:text-primary transition-colors"
                      >
                        <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                        Case Study
                      </button>
                    </div>
                  </div>

                  {/* Large Real Screenshot Showcase */}
                  <div className="lg:col-span-7 order-1 lg:order-2 space-y-3">
                    <div className="relative overflow-hidden rounded-2xl border border-white/15 surface-dark-card shadow-2xl group">
                      {activeImg?.url ? (
                        <img
                          src={activeImg.url}
                          alt={activeImg.alt || project.title}
                          width={1280}
                          height={800}
                          loading={index === 0 ? "eager" : "lazy"}
                          className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full aspect-[16/10] flex items-center justify-center text-sm font-mono text-[#7d8594]">
                          {project.title}
                        </div>
                      )}
                    </div>

                    {/* Storefront vs Admin screenshot toggle when both screenshots exist */}
                    {project.secondaryImage?.url && (
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-[#8d95a5]">Preview Mode:</span>
                        <div className="inline-flex rounded-full border border-white/15 p-0.5 bg-white/[0.03]">
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewVariant((prev) => ({
                                ...prev,
                                [project._id]: "primary",
                              }))
                            }
                            className={`px-3 py-1 rounded-full transition-colors ${
                              variant === "primary"
                                ? "bg-primary text-primary-foreground font-medium"
                                : "text-[#a1a8b6] hover:text-white"
                            }`}
                          >
                            Website
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewVariant((prev) => ({
                                ...prev,
                                [project._id]: "secondary",
                              }))
                            }
                            className={`px-3 py-1 rounded-full transition-colors ${
                              variant === "secondary"
                                ? "bg-primary text-primary-foreground font-medium"
                                : "text-[#a1a8b6] hover:text-white"
                            }`}
                          >
                            Admin Portal
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Native Accessible Modal Dialog for Case Study */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="case-study-title"
        className="case-study-dialog"
      >
        {selectedProject && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
                  {selectedProject.categoryLabel || selectedProject.category}
                </div>
                <h1
                  id="case-study-title"
                  className="font-display font-bold text-2xl sm:text-4xl text-[#f4f2ec]"
                >
                  {selectedProject.title}
                </h1>
              </div>

              <button
                type="button"
                aria-label="Close case study dialog"
                onClick={closeCaseStudy}
                autofocus
                className="p-2 rounded-full border border-white/15 text-[#b4bcc9] hover:text-white hover:border-white/40 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {selectedProject.coverImage?.url && (
              <div className="overflow-hidden rounded-xl border border-white/10">
                <img
                  src={selectedProject.coverImage.url}
                  alt={selectedProject.coverImage.alt || selectedProject.title}
                  width={1280}
                  height={800}
                  className="w-full aspect-[16/9] object-cover object-top"
                />
              </div>
            )}

            <div className="grid md:grid-cols-12 gap-6">
              <div className="md:col-span-7 space-y-4">
                <h2 className="font-mono text-xs uppercase tracking-widest text-[#8d95a5]">
                  Project Overview
                </h2>
                <p className="text-base text-[#d5dbe4] leading-relaxed">
                  {selectedProject.description}
                </p>

                <h2 className="font-mono text-xs uppercase tracking-widest text-[#8d95a5] pt-2">
                  My Role &amp; Contribution
                </h2>
                <p className="text-sm text-[#aeb6c4] leading-relaxed">
                  <strong className="text-[#f4f2ec]">{selectedProject.role}</strong> —{" "}
                  {selectedProject.contribution}
                </p>
              </div>

              <div className="md:col-span-5 space-y-4 rounded-xl bg-white/[0.03] border border-white/10 p-5">
                {selectedProject.features.length > 0 && (
                  <div className="space-y-2">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-primary">
                      Delivered Functionality
                    </h2>
                    <ul className="space-y-2 text-sm text-[#c7ceda]">
                      {selectedProject.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-2 pt-2">
                  <h2 className="font-mono text-xs uppercase tracking-widest text-[#8d95a5]">
                    Technologies
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/[0.05] border border-white/10 text-[#e4e8f0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full theme-btn-primary font-semibold text-sm transition-colors"
                  >
                    Visit Live Website
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {selectedProject.adminUrl && (
                  <a
                    href={selectedProject.adminUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-[#f4f2ec] text-sm hover:border-primary hover:text-primary"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    Open Admin Panel
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={closeCaseStudy}
                className="px-4 py-2 text-sm font-mono text-[#9aa3b2] hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default ProjectsSection;
