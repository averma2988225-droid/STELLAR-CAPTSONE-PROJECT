const PageLoader = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">
    <div className="relative h-20 w-20">
      <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary animate-spin" />
      <div className="absolute inset-3 rounded-full bg-primary/10 animate-pulse-glow" />
    </div>
    <p className="font-mono-data text-xs uppercase tracking-[0.4em] text-muted-foreground">
      Loading telemetry…
    </p>
  </div>
);

export default PageLoader;