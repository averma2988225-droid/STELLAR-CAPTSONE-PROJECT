import { useCountdown } from "@/hooks/useCountdown";
import { pad2 } from "@/utils/format";
import { cn } from "@/lib/utils";

interface Props {
  iso?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const CountdownTimer = ({ iso, size = "md", className }: Props) => {
  const { days, hours, minutes, seconds, isPast, isLive, totalMs } = useCountdown(iso);

  if (!iso) {
    return (
      <span className={cn("font-mono-data text-xs uppercase tracking-widest text-muted-foreground dark:text-zinc-500", className)}>
        TBD
      </span>
    );
  }

  if (isPast) {
    return (
      <span className={cn("font-mono-data text-xs uppercase tracking-widest text-muted-foreground dark:text-zinc-400", className)}>
        T+ launched
      </span>
    );
  }

  if (isLive || totalMs <= 60_000) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 font-mono-data text-xs font-bold uppercase tracking-widest text-foreground dark:border-white/30 dark:bg-white/10 dark:text-zinc-100",
          className
        )}
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-foreground dark:bg-zinc-100" />
        Live · T-{pad2(seconds)}s
      </span>
    );
  }

  const sizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-2xl md:text-4xl",
  } as const;

  return (
    <div className={cn("font-mono-data tracking-tight", sizes[size], className)}>
      <span className="text-foreground dark:text-zinc-100">{pad2(days)}</span>
      <span className="text-muted-foreground dark:text-zinc-500">d </span>
      <span className="text-foreground dark:text-zinc-100">{pad2(hours)}</span>
      <span className="text-muted-foreground dark:text-zinc-500">h </span>
      <span className="text-foreground dark:text-zinc-100">{pad2(minutes)}</span>
      <span className="text-muted-foreground dark:text-zinc-500">m </span>
      <span className="text-foreground dark:text-zinc-100">{pad2(seconds)}</span>
      <span className="text-muted-foreground dark:text-zinc-500">s</span>
    </div>
  );
};

export default CountdownTimer;