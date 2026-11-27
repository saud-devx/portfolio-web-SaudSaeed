const RESUME_FILE = __RESUME_FILE__;

/**
 * Downloads the static resume PDF served from the frontend public directory.
 */
export async function downloadResume(): Promise<void> {
  if (!RESUME_FILE) {
    throw new Error("Resume file not found");
  }

  const resumePath = `/${encodeURIComponent(RESUME_FILE)}`;
  const res = await fetch(resumePath, { cache: "no-cache" });
  if (!res.ok) {
    throw new Error(`Failed to fetch resume (${res.status})`);
  }

  const contentType = res.headers.get("content-type") || "";
  if (contentType && !contentType.includes("pdf") && !contentType.includes("octet-stream")) {
    throw new Error("Resume file not found");
  }

  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);

  try {
    const link = document.createElement("a");
    link.href = url;
    link.download = RESUME_FILE;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } finally {
    window.URL.revokeObjectURL(url);
  }
}
