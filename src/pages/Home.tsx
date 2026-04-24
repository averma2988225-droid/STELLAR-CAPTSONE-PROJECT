import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Radio, Satellite, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/store";
import { fetchLaunches } from "@/store/slices/launchesSlice";
import { useAutoRefresh } from "@/hooks/useAutoRefresh";
import LaunchCard from "@/components/launches/LaunchCard";
import CountdownTimer from "@/components/launches/CountdownTimer";
import SkeletonCard from "@/components/common/SkeletonCard";
import EmptyState from "@/components/common/EmptyState";
import SignalBackgroundCanvas from "@/components/landing/SignalBackgroundCanvas";
import { formatDateTime } from "@/utils/format";

const easing = [0.22, 1, 0.36, 1] as const;

const Home = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((s) => s.launches.upcoming);
  const lastRefreshed = useAppSelector((s) => s.launches.lastRefreshed);

  useEffect(() => {
    if (items.length === 0) dispatch(fetchLaunches({ tab: "upcoming", reset: true }));
  }, [dispatch, items.length]);

  useAutoRefresh(() => dispatch(fetchLaunches({ tab: "upcoming", reset: true })), 20_000);

  const next = useMemo(() => {
    return [...items].sort((a, b) => new Date(a.net).getTime() - new Date(b.net).getTime())[0];
  }, [items]);

  const grid = items.slice(0, 6);

  return (
    <div className="space-y-12 text-foreground dark:text-zinc-100">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[32px] border border-border bg-card/75 dark:border-white/10 dark:bg-[#070707]">
        <SignalBackgroundCanvas />
        <div className="relative grid gap-10 px-6 pb-7 pt-8 sm:px-8 sm:pb-8 sm:pt-10 md:grid-cols-[1.2fr,1fr] md:items-end lg:px-12 lg:pb-10 lg:pt-14">
          <div>
            <motion.span
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground dark:text-zinc-300"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: easing }}
            >
              <Radio className="h-3 w-3" /> Neural Architecture --
            </motion.span>

            <motion.h1
              className="mt-6 font-display text-[56px] font-semibold uppercase leading-[0.9] tracking-[-0.03em] text-foreground dark:text-zinc-100 sm:text-[84px] lg:text-[124px]"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: easing }}
            >
              Stellar
              <br />
              Command
            </motion.h1>

            <motion.p
              className="mt-6 max-w-[690px] text-lg leading-tight text-muted-foreground dark:text-zinc-400 sm:text-[31px] sm:leading-[1.15]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: easing }}
            >
              Deterministic launch intelligence for orbital operations.
              <br className="hidden sm:block" />
              Convert raw telemetry streams into mission-critical decisions.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: easing }}
            >
              <Link
                to="/launches"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 text-sm font-medium uppercase tracking-[0.14em] text-foreground transition duration-200 hover:border-foreground/40 hover:bg-muted/40 dark:border-white/35 dark:text-zinc-100 dark:hover:border-white/70 dark:hover:bg-white/8"
              >
                Deploy Instance <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/agencies"
                className="inline-flex h-12 items-center rounded-full border border-border px-6 text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground transition duration-200 hover:border-foreground/40 hover:text-foreground dark:border-white/20 dark:text-zinc-300 dark:hover:border-white/55 dark:hover:text-white"
              >
                Agency Matrix
              </Link>
            </motion.div>

            {lastRefreshed && (
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-muted-foreground dark:text-zinc-500">
                Last sync: {new Date(lastRefreshed).toLocaleTimeString()} | refresh interval 20s
              </p>
            )}
          </div>

          <motion.div
            className="relative rounded-3xl border border-border bg-background/50 p-6 backdrop-blur dark:border-white/12 dark:bg-black/35"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: easing }}
          >
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground dark:text-zinc-400">
              Next launch · T-minus
            </p>
            {loading && !next ? (
              <div className="mt-3 h-10 w-full animate-pulse rounded bg-muted/60 dark:bg-white/15" />
            ) : next ? (
              <>
                <CountdownTimer iso={next.net} size="lg" className="mt-3" />
                <h2 className="mt-4 line-clamp-2 font-display text-2xl tracking-[-0.01em]">{next.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground dark:text-zinc-400">
                  {next.launch_service_provider?.name} · {formatDateTime(next.net)}
                </p>
                <Link
                  to={`/launches/${next.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-opacity hover:opacity-75 dark:text-zinc-100"
                >
                  Mission profile <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground dark:text-zinc-400">No upcoming launches available.</p>
            )}
            <Satellite className="absolute -bottom-3 -right-3 h-20 w-20 text-foreground/10 dark:text-white/10" />
          </motion.div>
        </div>
      </section>

      {/* Upcoming grid */}
      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl tracking-[-0.01em] text-foreground dark:text-zinc-100">
              <Sparkles className="mr-2 inline h-5 w-5 text-muted-foreground dark:text-zinc-400" />
              Upcoming launches
            </h2>
            <p className="text-sm text-muted-foreground dark:text-zinc-400">Live mission window over the next days.</p>
          </div>
          <Link to="/launches" className="text-sm font-medium text-foreground transition-opacity hover:opacity-75 dark:text-zinc-200">
            View all →
          </Link>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {loading && items.length === 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : grid.length === 0 ? (
          <EmptyState title="No launches in feed" description="Telemetry returned no scheduled launches." />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {grid.map((l) => <LaunchCard key={l.id} launch={l} />)}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;