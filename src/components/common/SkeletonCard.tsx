const SkeletonCard = () => (
  <div className="glass overflow-hidden rounded-xl border border-border/50">
    <div className="aspect-video w-full animate-pulse bg-muted/40" />
    <div className="space-y-3 p-4">
      <div className="h-4 w-3/4 animate-pulse rounded bg-muted/40" />
      <div className="h-3 w-1/2 animate-pulse rounded bg-muted/30" />
      <div className="flex gap-2 pt-2">
        <div className="h-6 w-16 animate-pulse rounded-full bg-muted/30" />
        <div className="h-6 w-20 animate-pulse rounded-full bg-muted/30" />
      </div>
    </div>
  </div>
);

export default SkeletonCard;