import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Radio, Rocket, Star, Calendar } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { clearDetail, fetchLaunchById } from "@/store/slices/launchesSlice";
import { addToWatchlist, removeFromWatchlist } from "@/store/slices/watchlistSlice";
import { pushToast } from "@/store/slices/uiSlice";
import CountdownTimer from "@/components/launches/CountdownTimer";
import StatusBadge from "@/components/launches/StatusBadge";
import PageLoader from "@/components/common/PageLoader";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/utils/format";
import { cn } from "@/lib/utils";

const LaunchDetail = () => {
  const { id = "" } = useParams();
  const dispatch = useAppDispatch();
  const { data, loading, error } = useAppSelector((s) => s.launches.detail);
  const saved = useAppSelector((s) => s.watchlist.items.some((i) => i.id === id));

  useEffect(() => {
    dispatch(fetchLaunchById(id));
    return () => {
      dispatch(clearDetail());
    };
  }, [dispatch, id]);

  if (loading || (!data && !error)) return <PageLoader />;
  if (error || !data) {
    return (
      <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-6 text-destructive">
        {error || "Mission not found."}
      </div>
    );
  }

  const onToggle = () => {
    if (saved) {
      dispatch(removeFromWatchlist(data.id));
      dispatch(pushToast("Removed from watchlist", "default"));
    } else {
      dispatch(
        addToWatchlist({
          id: data.id,
          name: data.name,
          net: data.net,
          image: data.image ?? null,
          agency: data.launch_service_provider?.name,
        })
      );
      dispatch(pushToast("Added to watchlist", "success"));
    }
  };

  return (
    <div className="space-y-8 text-foreground dark:text-zinc-100">
      <Link to="/launches" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground dark:text-zinc-400 dark:hover:text-zinc-100">
        <ArrowLeft className="h-4 w-4" /> Back to catalogue
      </Link>

      <section className="relative overflow-hidden rounded-2xl border border-border bg-card/70 dark:border-white/12 dark:bg-[#090909]">
        <div className="relative aspect-[16/7] w-full overflow-hidden bg-muted/40 dark:bg-black">
          {data.image ? (
            <img src={data.image} alt={data.name} className="h-full w-full object-cover" />
          ) : (
            <div className="starfield h-full w-full" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent dark:from-[#070707] dark:via-[#070707]/40" />
        </div>
        <div className="relative -mt-20 space-y-4 p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={data.status} />
            {data.webcast_live && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-0.5 font-mono-data text-[10px] font-bold uppercase tracking-widest text-foreground dark:border-white/35 dark:bg-white/10 dark:text-zinc-100">
                <Radio className="h-3 w-3 animate-pulse" /> Webcast Live
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl tracking-[-0.02em] md:text-5xl">{data.name}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" /> {formatDateTime(data.net)}
            </span>
            {data.pad?.location?.name && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {data.pad.name} · {data.pad.location.name}
              </span>
            )}
          </div>

          <div className="grid gap-4 pt-4 md:grid-cols-[1fr,auto] md:items-end">
            <div className="rounded-xl border border-border bg-background/50 p-5 dark:border-white/20 dark:bg-black/35">
              <p className="font-mono-data text-[10px] uppercase tracking-[0.3em] text-muted-foreground dark:text-zinc-500">T-minus</p>
              <CountdownTimer iso={data.net} size="lg" className="mt-2" />
            </div>
            <Button
              onClick={onToggle}
              size="lg"
              variant={saved ? "outline" : "default"}
              className={cn(
                "gap-2 rounded-full border border-white/25",
                saved
                  ? "bg-muted/50 text-foreground hover:bg-muted dark:bg-white/5 dark:text-zinc-100 dark:hover:bg-white/10"
                  : "bg-foreground text-background hover:opacity-90 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              )}
            >
              <Star className={cn("h-4 w-4", saved && "fill-current text-foreground dark:text-zinc-100")} />
              {saved ? "In watchlist" : "Add to watchlist"}
            </Button>
          </div>
        </div>
      </section>

      {/* Cards grid */}
      <section className="grid gap-4 md:grid-cols-3">
        <InfoCard title="Mission" lines={[
          ["Name", data.mission?.name || "—"],
          ["Type", data.mission?.type || "—"],
          ["Orbit", data.mission?.orbit?.name || "—"],
        ]} />
        <InfoCard title="Rocket" lines={[
          ["Configuration", data.rocket?.configuration?.full_name || data.rocket?.configuration?.name || "—"],
          ["Family", data.rocket?.configuration?.family || "—"],
          ["Variant", data.rocket?.configuration?.variant || "—"],
        ]} />
        <InfoCard title="Pad" lines={[
          ["Name", data.pad?.name || "—"],
          ["Location", data.pad?.location?.name || "—"],
          ["Total launches", data.pad?.total_launch_count?.toString() || "—"],
        ]} />
      </section>

      {data.mission?.description && (
        <section className="rounded-2xl border border-border bg-card/70 p-6 dark:border-white/12 dark:bg-[#090909]">
          <h2 className="mb-3 font-display text-lg text-foreground dark:text-zinc-100">Mission briefing</h2>
          <p className="text-sm leading-relaxed text-muted-foreground dark:text-zinc-400">{data.mission.description}</p>
        </section>
      )}

      {data.launch_service_provider && (
        <section className="flex items-center gap-4 rounded-2xl border border-border bg-card/70 p-6 dark:border-white/12 dark:bg-[#090909]">
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-background/70 text-muted-foreground dark:border-white/15 dark:bg-white/5 dark:text-zinc-300">
            {data.launch_service_provider.logo_url ? (
              <img src={data.launch_service_provider.logo_url} alt="" className="max-h-12 max-w-12" />
            ) : (
              <Rocket className="h-6 w-6" />
            )}
          </div>
          <div>
            <p className="font-display text-base text-foreground dark:text-zinc-100">{data.launch_service_provider.name}</p>
            <p className="text-xs text-muted-foreground dark:text-zinc-400">
              {data.launch_service_provider.type || "Agency"} · {data.launch_service_provider.country_code || "—"}
            </p>
          </div>
        </section>
      )}
    </div>
  );
};

const InfoCard = ({ title, lines }: { title: string; lines: [string, string][] }) => (
  <div className="rounded-xl border border-border bg-card/70 p-5 dark:border-white/12 dark:bg-[#090909]">
    <h3 className="font-mono-data text-[10px] uppercase tracking-[0.3em] text-muted-foreground dark:text-zinc-500">{title}</h3>
    <dl className="mt-3 space-y-2">
      {lines.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-3 border-b border-border pb-2 last:border-0 last:pb-0 dark:border-white/10">
          <dt className="text-xs text-muted-foreground dark:text-zinc-500">{k}</dt>
          <dd className="text-right text-sm font-medium text-foreground dark:text-zinc-100">{v}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export default LaunchDetail;