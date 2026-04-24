import { cn } from "@/lib/utils";
import { statusToTone } from "@/utils/format";

interface Props {
  status?: { name?: string; abbrev?: string };
  className?: string;
}

const TONE_CLASSES: Record<string, string> = {
  success: "bg-muted/60 text-foreground border-border dark:bg-white/10 dark:text-zinc-100 dark:border-white/35",
  destructive: "bg-muted/60 text-foreground border-border dark:bg-white/10 dark:text-zinc-200 dark:border-white/30",
  warning: "bg-muted/60 text-foreground border-border dark:bg-white/10 dark:text-zinc-100 dark:border-white/30",
  tbd: "bg-muted/40 text-muted-foreground border-border dark:bg-white/5 dark:text-zinc-400 dark:border-white/20",
  primary: "bg-muted/60 text-foreground border-border dark:bg-white/10 dark:text-zinc-100 dark:border-white/35",
};

const StatusBadge = ({ status, className }: Props) => {
  const tone = statusToTone(status?.abbrev);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-data text-[10px] font-bold uppercase tracking-widest",
        TONE_CLASSES[tone],
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status?.abbrev || "TBD"}
    </span>
  );
};

export default StatusBadge;