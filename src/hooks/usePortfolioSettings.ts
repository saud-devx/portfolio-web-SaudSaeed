import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

export interface CmsSettings {
  name?: string;
  shortBio?: string;
  hero?: {
    greeting?: string;
    name?: string;
    tagline?: string;
    location?: string;
    experienceLabel?: string;
    description?: string;
    heroImage?: string;
  };
  about?: {
    heading?: string;
    subtitle?: string;
    description?: string;
    education?: {
      degree?: string;
      institution?: string;
      period?: string;
    };
  };
  contact?: {
    email?: string;
    location?: string;
    portfolioUrl?: string;
    showForm?: boolean;
    phoneNumbers?: string[];
  };
  socialLinks?:
    | Array<{ platform?: string; url?: string }>
    | { linkedin?: string; github?: string; twitter?: string };
}

/**
 * Loads optional CMS settings from the backend without blocking initial render.
 */
export function usePortfolioSettings() {
  return useQuery({
    queryKey: ["portfolio-settings", "v1"],
    queryFn: () => apiFetch<CmsSettings>("/api/v1/settings"),
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });
}
