import { Link, NavLink, Outlet } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useAppSelector } from "@/store";
import { cn } from "@/lib/utils";
import SmtToaster from "@/components/common/Toaster";

const NAV = [
  { to: "/", label: "Mission Control", end: true },
  { to: "/launches", label: "Launches" },
  { to: "/agencies", label: "Agencies" },
  { to: "/astronauts", label: "Astronauts" },
  { to: "/watchlist", label: "Watchlist" },
];

const Layout = () => {
  const { theme, toggle } = useTheme();
  const watchCount = useAppSelector((s) => s.watchlist.items.length);

  return (
    <div className="min-h-screen bg-background text-foreground dark:bg-[#050505] dark:text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#050505]/85">
        <div className="mx-auto flex h-[72px] w-full max-w-[1408px] items-center justify-between px-4 sm:px-8">
          <Link
            to="/"
            className="text-3xl font-semibold tracking-[-0.04em] text-foreground transition-opacity duration-200 hover:opacity-80 dark:text-zinc-100"
          >
            Stellar
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  cn(
                    "inline-flex h-11 items-center rounded-full border border-border px-5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground transition duration-200 hover:border-foreground/40 hover:bg-muted/40 hover:text-foreground dark:border-white/25 dark:text-zinc-200 dark:hover:border-white/60 dark:hover:bg-white/5",
                    isActive && "border-foreground/45 bg-foreground/10 text-foreground dark:border-white/60 dark:bg-white/10 dark:text-white"
                  )
                }
              >
                {n.label}
                {n.to === "/watchlist" && watchCount > 0 && (
                  <span className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full border border-border px-1.5 py-0.5 text-[10px] tracking-normal dark:border-white/35">
                    {watchCount}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <button
            onClick={toggle}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition duration-200 hover:border-foreground/45 hover:text-foreground dark:border-white/25 dark:text-zinc-300 dark:hover:border-white/55 dark:hover:text-white"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        <nav className="mx-auto flex w-full max-w-[1408px] gap-2 overflow-x-auto px-4 pb-4 sm:px-8 md:hidden">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                cn(
                  "whitespace-nowrap rounded-full border border-border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground transition duration-200 dark:border-white/20 dark:text-zinc-300",
                  isActive
                    ? "border-foreground/45 bg-foreground/10 text-foreground dark:border-white/60 dark:bg-white/10 dark:text-white"
                    : "hover:border-foreground/40 hover:bg-muted/40 hover:text-foreground dark:hover:border-white/45 dark:hover:bg-white/5"
                )
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[1408px] px-4 py-8 sm:px-8 sm:py-10">
        <Outlet />
      </main>

      <footer className="border-t border-border/70 py-6 dark:border-white/10">
        <div className="mx-auto flex w-full max-w-[1408px] flex-col items-center justify-between gap-2 px-4 text-center text-[11px] uppercase tracking-[0.12em] text-muted-foreground sm:px-8 md:flex-row">
          <p>Telemetry: The Space Devs Launch Library 2</p>
          <p>Stellar Runtime v1</p>
        </div>
      </footer>

      <SmtToaster />
    </div>
  );
};

export default Layout;