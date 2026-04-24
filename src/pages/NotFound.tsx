import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="font-mono-data text-xs uppercase tracking-[0.4em] text-muted-foreground">Signal lost</p>
      <h1 className="font-display text-6xl text-gradient">404</h1>
      <p className="text-muted-foreground">This trajectory leads nowhere.</p>
      <a href="/" className="text-primary underline-offset-4 hover:underline">
        Return to mission control
      </a>
    </div>
  );
};

export default NotFound;
