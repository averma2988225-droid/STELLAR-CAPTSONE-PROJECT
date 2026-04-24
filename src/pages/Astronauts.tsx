import { useCallback, useEffect, useState } from "react";
import { api, endpoints, NormalizedApiError } from "@/api/client";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import SkeletonCard from "@/components/common/SkeletonCard";
import EmptyState from "@/components/common/EmptyState";
import type { Astronaut } from "@/types";
import { User } from "lucide-react";

const PAGE = 20;

const Astronauts = () => {
  const [items, setItems] = useState<Astronaut[]>([]);
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (currentOffset: number) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get(endpoints.astronauts(PAGE, currentOffset));
      setItems((prev) => (currentOffset === 0 ? data.results : [...prev, ...data.results]));
      setTotal(data.count);
      setOffset(currentOffset + data.results.length);
    } catch (e) {
      setError((e as NormalizedApiError).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (items.length === 0) load(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasMore = items.length < total || total === 0 && items.length === 0;
  const canLoadMore = items.length < total && !error;
  const sentinelRef = useInfiniteScroll(() => load(offset), canLoadMore, loading);

  return (
    <div className="space-y-6 text-foreground dark:text-zinc-100">
      <div>
        <h1 className="font-display text-3xl tracking-[-0.01em] md:text-4xl">Astronaut Roster</h1>
        <p className="mt-1 text-sm text-muted-foreground dark:text-zinc-400">
          Browse {total.toLocaleString()} astronauts in the global registry.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {loading && items.length === 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : items.length === 0 ? (
        <EmptyState title="No astronauts" description="Roster could not be loaded." />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((a) => (
              <article key={a.id} className="overflow-hidden rounded-xl border border-border bg-card/70 dark:border-white/12 dark:bg-[#090909]">
                <div className="aspect-square overflow-hidden bg-muted/40 dark:bg-black">
                  {a.profile_image ? (
                    <img src={a.profile_image} alt={a.name} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground dark:text-zinc-500">
                      <User className="h-10 w-10" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-display text-sm text-foreground dark:text-zinc-100">{a.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground dark:text-zinc-400">
                    {a.nationality || a.agency?.name || "—"}
                  </p>
                  <div className="mt-3 flex gap-3 font-mono-data text-[10px] uppercase tracking-widest text-muted-foreground dark:text-zinc-500">
                    <span><span className="text-foreground dark:text-zinc-100">{a.flights_count ?? 0}</span> flights</span>
                    <span><span className="text-foreground dark:text-zinc-100">{a.spacewalks_count ?? 0}</span> EVAs</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div ref={sentinelRef} className="h-12" aria-hidden />
          {loading && items.length > 0 && (
            <p className="text-center font-mono-data text-xs uppercase tracking-widest text-muted-foreground dark:text-zinc-500">
              Loading more astronauts…
            </p>
          )}
          {!hasMore && items.length > 0 && (
            <p className="text-center font-mono-data text-xs uppercase tracking-widest text-muted-foreground dark:text-zinc-500">
              · Roster complete ·
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default Astronauts;