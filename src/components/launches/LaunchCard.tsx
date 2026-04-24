import { Link } from "react-router-dom";
import { Star, MapPin } from "lucide-react";
import { memo } from "react";
import type { Launch } from "@/types";
import StatusBadge from "./StatusBadge";
import CountdownTimer from "./CountdownTimer";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store";
import { addToWatchlist, removeFromWatchlist } from "@/store/slices/watchlistSlice";
import { pushToast } from "@/store/slices/uiSlice";

interface Props {
  launch: Launch;
}

const LaunchCard = ({ launch }: Props) => {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((s) => s.watchlist.items.some((i) => i.id === launch.id));

  const onToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (saved) {
      dispatch(removeFromWatchlist(launch.id));
      dispatch(pushToast("Removed from watchlist", "default"));
    } else {
      dispatch(
        addToWatchlist({
          id: launch.id,
          name: launch.name,
          net: launch.net,
          image: launch.image ?? null,
          agency: launch.launch_service_provider?.name,
        })
      );
      dispatch(pushToast("Added to watchlist", "success"));
    }
  };

  return (
    <Link
      to={`/launches/${launch.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30 dark:border-white/12 dark:bg-[#090909] dark:hover:border-white/35"
    >
      <div className="relative aspect-video overflow-hidden bg-muted/40 dark:bg-black">
        {launch.image ? (
          <img
            src={launch.image}
            alt={`${launch.name} mission visual`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="starfield h-full w-full bg-muted/40 dark:bg-[#080808]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent dark:from-[#060606] dark:via-[#060606]/40" />
        <div className="absolute left-3 top-3">
          <StatusBadge status={launch.status} />
        </div>
        <button
          onClick={onToggle}
          aria-label={saved ? "Remove from watchlist" : "Add to watchlist"}
          className={cn(
            "absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/60 text-muted-foreground backdrop-blur transition duration-200 hover:border-foreground/35 hover:text-foreground dark:border-white/25 dark:bg-black/60 dark:text-zinc-400 dark:hover:border-white/45 dark:hover:text-zinc-100",
            saved && "border-foreground/45 text-foreground dark:border-white/50 dark:text-zinc-100"
          )}
        >
          <Star className={cn("h-4 w-4", saved && "fill-current")} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="line-clamp-2 font-display text-base leading-snug text-foreground dark:text-zinc-100">{launch.name}</h3>
        <div className="flex items-center gap-2 text-xs text-muted-foreground dark:text-zinc-400">
          <span className="truncate">{launch.launch_service_provider?.name || "Unknown agency"}</span>
          {launch.pad?.location?.name && (
            <>
              <span>·</span>
              <span className="inline-flex items-center gap-1 truncate">
                <MapPin className="h-3 w-3" />
                {launch.pad.location.name}
              </span>
            </>
          )}
        </div>
        <div className="mt-auto pt-1">
          <CountdownTimer iso={launch.net} size="sm" />
        </div>
      </div>
    </Link>
  );
};

export default memo(LaunchCard);