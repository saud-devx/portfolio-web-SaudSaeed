import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

const getPublicResumeFile = (): string => {
  const publicDir = path.resolve(__dirname, "./public");
  if (!fs.existsSync(publicDir)) return "";

  const pdfFiles = fs
    .readdirSync(publicDir)
    .filter((file) => file.toLowerCase().endsWith(".pdf"))
    .map((file) => ({
      file,
      mtimeMs: fs.statSync(path.join(publicDir, file)).mtimeMs,
    }))
    .sort((a, b) => b.mtimeMs - a.mtimeMs);

  return pdfFiles[0]?.file || "";
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  define: {
    __RESUME_FILE__: JSON.stringify(getPublicResumeFile()),
  },
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-motion": ["gsap", "lenis"],
          "vendor-three": ["three"],
        },
      },
    },
  },
}));
