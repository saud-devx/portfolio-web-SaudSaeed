import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <main className="surface-dark min-h-screen flex items-center justify-center px-6">
      <div className="text-center space-y-5 max-w-md">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          Error 404
        </p>
        <h1 className="font-display text-5xl font-bold text-[#f4f2ec]">
          Page Not Found
        </h1>
        <p className="text-base text-[#9aa3b2]">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 transition-all"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Return to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
