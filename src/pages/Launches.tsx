import { useCallback, useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import { fetchLaunches } from "@/store/slices/launchesSlice";
import { applyFilters } from "@/utils/applyFilters";
import LaunchCard from "@/components/launches/LaunchCard";
import FilterBar from "@/components/launches/FilterBar";
import SkeletonCard from "@/components/common/SkeletonCard";
import EmptyState from "@/components/common/EmptyState";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { cn } from "@/lib/utils";

type Tab = "upcoming" | "previous";

const Launches = () => {
  const [tab, setTab] = useState<Tab>("upcoming");
  const dispatch = useAppDispatch();
  const list = useAppSelector((s) => s.launches[tab]);
  const filters = useAppSelector((s) => s.launches.filters);

  useEffect(() => {
    if (list.items.length === 0 && !list.loading) {
      dispatch(fetchLaunches({ tab, reset: true }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const loadMore = useCallback(() => {
    dispatch(fetchLaunches({ tab }));
  }, [dispatch, tab]);

  const canLoadMore = list.hasMore && !list.error;
  const sentinelRef = useInfiniteScroll(loadMore, canLoadMore, list.loading);

  const filtered = useMemo(() => applyFilters(list.items, filters), [list.items, filters]);

  return (
    <div className="space-y-6 text-foreground dark:text-zinc-100">
      <div>
        <h1 className="font-display text-3xl tracking-[-0.01em] md:text-4xl">Launch Catalogue</h1>
        <p className="mt-1 text-sm text-muted-foreground dark:text-zinc-400">
          Browse {list.total.toLocaleString()} {tab} missions. Search, filter, and infinite-scroll.
        </p>
      </div>

      {/* Tabs */}
      <div className="inline-flex rounded-full border border-border bg-card/70 p-1 dark:border-white/15 dark:bg-[#080808]">
        {(["upcoming", "previous"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium capitalize transition",
              tab === t ? "bg-foreground text-background dark:bg-white dark:text-black" : "text-muted-foreground hover:text-foreground dark:text-zinc-400 dark:hover:text-zinc-100"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <FilterBar source={list.items} />

      {list.error && (
        <div className="rounded-lg border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-300">
          {list.error}
        </div>
      )}

      {list.loading && list.items.length === 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : list.error?.toLowerCase().includes("rate limit") && filtered.length === 0 ? (
        <EmptyState
          title="Telemetry rate-limited"
          description="Live provider limit is temporarily reached. The feed will retry automatically in a few seconds."
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No matching launches"
          description="Try adjusting your search or resetting filters."
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((l) => <LaunchCard key={l.id} launch={l} />)}
          </div>
          <div ref={sentinelRef} className="h-12" aria-hidden />
          {list.loading && list.items.length > 0 && (
            <p className="text-center font-mono-data text-xs uppercase tracking-widest text-muted-foreground dark:text-zinc-500">
              Streaming more telemetry…
            </p>
          )}
          {!list.hasMore && (
            <p className="text-center font-mono-data text-xs uppercase tracking-widest text-muted-foreground dark:text-zinc-500">
              · End of feed ·
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default Launches;