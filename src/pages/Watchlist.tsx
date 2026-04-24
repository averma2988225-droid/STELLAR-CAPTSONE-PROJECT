import { Link } from "react-router-dom";
import { Trash2, Star } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { clearWatchlist, removeFromWatchlist, updateNotes } from "@/store/slices/watchlistSlice";
import { pushToast } from "@/store/slices/uiSlice";
import EmptyState from "@/components/common/EmptyState";
import CountdownTimer from "@/components/launches/CountdownTimer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatDateTime } from "@/utils/format";

const Watchlist = () => {
  const items = useAppSelector((s) => s.watchlist.items);
  const dispatch = useAppDispatch();

  if (items.length === 0) {
    return (
      <div className="space-y-6 text-foreground dark:text-zinc-100">
        <div>
          <h1 className="font-display text-3xl tracking-[-0.01em] md:text-4xl">Mission Watchlist</h1>
          <p className="mt-1 text-sm text-muted-foreground dark:text-zinc-400">Saved missions persist locally on your device.</p>
        </div>
        <EmptyState
          title="Your watchlist is empty"
          description="Star a launch from any mission card to track it here."
          icon={<Star className="h-6 w-6" />}
          action={
            <Button asChild variant="outline">
              <Link to="/launches">Browse launches</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 text-foreground dark:text-zinc-100">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl tracking-[-0.01em] md:text-4xl">Mission Watchlist</h1>
          <p className="mt-1 text-sm text-muted-foreground dark:text-zinc-400">
            {items.length} saved mission{items.length === 1 ? "" : "s"} · stored on this device.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            dispatch(clearWatchlist());
            dispatch(pushToast("Watchlist cleared", "default"));
          }}
          className="gap-2 rounded-full border-border text-foreground hover:bg-muted/50 hover:text-foreground dark:border-white/25 dark:text-zinc-200 dark:hover:bg-white/5 dark:hover:text-zinc-100"
        >
          <Trash2 className="h-4 w-4" /> Clear all
        </Button>
      </div>

      <div className="grid gap-4">
        {items.map((item) => (
          <article key={item.id} className="grid gap-4 rounded-xl border border-border bg-card/70 p-4 md:grid-cols-[200px,1fr,auto] dark:border-white/12 dark:bg-[#090909]">
            <Link
              to={`/launches/${item.id}`}
              className="aspect-video w-full overflow-hidden rounded-lg bg-muted/40 md:w-[200px] dark:bg-black"
            >
              {item.image ? (
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              ) : (
                <div className="starfield h-full w-full" />
              )}
            </Link>

            <div className="min-w-0 space-y-2">
              <Link to={`/launches/${item.id}`} className="block">
                <h2 className="font-display text-lg leading-tight text-foreground transition-opacity hover:opacity-75 dark:text-zinc-100">{item.name}</h2>
              </Link>
              <p className="text-xs text-muted-foreground dark:text-zinc-400">
                {item.agency || "Unknown agency"} · {formatDateTime(item.net)}
              </p>
              <CountdownTimer iso={item.net} size="sm" />
              <Textarea
                value={item.notes}
                onChange={(e) => dispatch(updateNotes({ id: item.id, notes: e.target.value }))}
                placeholder="Personal mission notes…"
                className="mt-2 min-h-[64px] border-input bg-background/60 text-sm text-foreground placeholder:text-muted-foreground dark:border-white/20 dark:bg-black/40 dark:text-zinc-100 dark:placeholder:text-zinc-500"
              />
            </div>

            <div className="flex flex-row items-start gap-2 md:flex-col">
              <Button asChild size="sm" variant="outline" className="rounded-full border-border bg-muted/50 text-foreground hover:bg-muted dark:border-white/25 dark:bg-white/5 dark:text-zinc-100 dark:hover:bg-white/10">
                <Link to={`/launches/${item.id}`}>Details</Link>
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  dispatch(removeFromWatchlist(item.id));
                  dispatch(pushToast("Removed from watchlist", "default"));
                }}
                className="gap-1.5 rounded-full border border-border text-muted-foreground hover:bg-muted/50 hover:text-foreground dark:border-white/20 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-zinc-100"
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Watchlist;