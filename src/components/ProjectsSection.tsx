import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Code, Globe, Layers } from "lucide-react";
import { apiFetch } from "@/lib/api";
import {
  CONTACT_DATA,
  PROJECTS_FALLBACK,
  type ProjectItem,
} from "@/data/portfolioData";

const filters = [
  { id: "all", label: "All Projects", icon: Globe },
  { id: "fullstack", label: "Full Stack", icon: Layers },
  { id: "frontend", label: "Frontend", icon: Code },
] as const;

const normalizeUrl = (url?: string) =>
  (url || "").toLowerCase().replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");

const findFallbackImage = (project: ProjectItem) => {
  const targetUrl = normalizeUrl(project.liveUrl);
  const match = PROJECTS_FALLBACK.find(
    (item) =>
      (targetUrl && normalizeUrl(item.liveUrl) === targetUrl) ||
      item.title.toLowerCase() === project.title.toLowerCase()
  );
  return match?.coverImage;
};

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const { data: projects = PROJECTS_FALLBACK } = useQuery({
    queryKey: ["projects", "portfolio-2026-v2"],
    queryFn: async () => {
      const data = await apiFetch<ProjectItem[]>("/api/v1/projects");
      if (!Array.isArray(data) || data.length === 0) {
        return PROJECTS_FALLBACK;
      }
      return data
        .map((project) => ({
          ...project,
          coverImage: project.coverImage?.url
            ? project.coverImage
            : findFallbackImage(project),
        }))
        .sort((a, b) => {
          if (Boolean(a.pinned) !== Boolean(b.pinned)) {
            return a.pinned ? -1 : 1;
          }
          return (a.order ?? 0) - (b.order ?? 0);
        });
    },
    placeholderData: PROJECTS_FALLBACK,
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Featured Projects</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Client web platforms, admin portals, and storefronts
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg font-medium transition-smooth ${
                  activeFilter === filter.id
                    ? "bg-gradient-primary text-primary-foreground shadow-glow-cyan"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <filter.icon className="w-4 h-4" />
                {filter.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <div
                  key={project._id}
                  className="glass-card p-5 hover:shadow-glow-cyan transition-smooth group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative mb-4 overflow-hidden rounded-lg border border-primary/15">
                      {project.coverImage?.url ? (
                        <img
                          src={project.coverImage.url}
                          alt={project.coverImage.alt || project.title}
                          className="h-44 w-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="h-44 bg-gradient-secondary/20 flex items-center justify-center">
                          <Globe className="w-10 h-10 text-primary/70" />
                        </div>
                      )}
                      {project.pinned && (
                        <div className="absolute top-2.5 right-2.5">
                          <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-background/90 text-primary border border-primary/30">
                            Featured
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold text-primary group-hover:text-secondary transition-smooth">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {project.shortDescription || project.description}
                      </p>

                      {project.techStack?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 4).map((tech, index) => (
                            <span
                              key={index}
                              className="px-2 py-0.5 bg-primary/10 text-primary rounded text-xs font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-5">
                    {project.liveUrl && (
                      <Button
                        size="sm"
                        className="flex-1 bg-gradient-primary hover:shadow-glow-cyan"
                        asChild
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="w-4 h-4 mr-1.5" />
                          Visit Site
                        </a>
                      </Button>
                    )}
                    {project.repoUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                        asChild
                      >
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground col-span-full">
                No projects found in this category.
              </p>
            )}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-gradient-primary hover:shadow-glow-cyan" asChild>
              <a
                href={CONTACT_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4 mr-2" />
                View More on GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
