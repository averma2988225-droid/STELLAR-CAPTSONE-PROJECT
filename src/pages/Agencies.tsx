import { useEffect, useMemo } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAppDispatch, useAppSelector } from "@/store";
import { fetchAgencies } from "@/store/slices/agenciesSlice";
import PageLoader from "@/components/common/PageLoader";
import EmptyState from "@/components/common/EmptyState";
import { Rocket } from "lucide-react";

const Agencies = () => {
  const dispatch = useAppDispatch();
  const { items, loading, loaded, error } = useAppSelector((s) => s.agencies);

  useEffect(() => {
    if (!loaded && !loading) dispatch(fetchAgencies());
  }, [dispatch, loaded, loading]);

  const chartData = useMemo(
    () =>
      [...items]
        .filter((a) => (a.total_launch_count ?? 0) > 0)
        .sort((a, b) => (b.total_launch_count || 0) - (a.total_launch_count || 0))
        .slice(0, 12)
        .map((a) => ({
          name: a.abbrev || a.name.split(" ")[0],
          full: a.name,
          launches: a.total_launch_count || 0,
          success: a.successful_launches || 0,
        })),
    [items]
  );

  if (loading && items.length === 0) return <PageLoader />;

  return (
    <div className="space-y-8 text-foreground dark:text-zinc-100">
      <div>
        <h1 className="font-display text-3xl tracking-[-0.01em] md:text-4xl">Agency Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground dark:text-zinc-400">Featured launch providers and their orbital footprint.</p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      <section className="rounded-2xl border border-border bg-card/70 p-4 md:p-6 dark:border-white/12 dark:bg-[#090909]">
        <h2 className="font-display text-lg text-foreground dark:text-zinc-100">Launches per agency</h2>
        <p className="mb-4 text-xs text-muted-foreground dark:text-zinc-500">Top 12 by total launches</p>
        {chartData.length === 0 ? (
          <EmptyState title="No analytics" description="No agency data available." />
        ) : (
          <div className="h-[360px] w-full">
            <ResponsiveContainer>
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: "hsl(var(--muted) / 0.4)" }}
                  contentStyle={{
                    background: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    color: "hsl(var(--foreground))",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  labelFormatter={(_, payload) => payload?.[0]?.payload?.full || ""}
                />
                <Bar dataKey="launches" fill="hsl(var(--foreground))" radius={[6, 6, 0, 0]} />
                <Bar dataKey="success" fill="hsl(var(--muted-foreground))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <article key={a.id} className="rounded-xl border border-border bg-card/70 p-5 transition duration-200 hover:border-foreground/30 dark:border-white/12 dark:bg-[#090909] dark:hover:border-white/35">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background/70 text-muted-foreground dark:border-white/15 dark:bg-white/5 dark:text-zinc-300">
                {a.logo_url ? (
                  <img src={a.logo_url} alt="" className="max-h-10 max-w-10" />
                ) : (
                  <Rocket className="h-5 w-5" />
                )}
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-display text-base text-foreground dark:text-zinc-100">{a.name}</h3>
                <p className="text-xs text-muted-foreground dark:text-zinc-400">{a.type || "Agency"} · {a.country_code || "—"}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-border pt-3 text-center dark:border-white/12">
              <Stat label="Total" value={a.total_launch_count ?? 0} />
              <Stat label="Success" value={a.successful_launches ?? 0} tone="success" />
              <Stat label="Failed" value={a.failed_launches ?? 0} tone="destructive" />
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

const Stat = ({ label, value, tone }: { label: string; value: number; tone?: "success" | "destructive" }) => (
  <div>
    <p
      className={`font-mono-data text-lg font-bold ${
        tone === "success"
          ? "text-foreground dark:text-zinc-200"
          : tone === "destructive"
            ? "text-muted-foreground dark:text-zinc-500"
            : "text-foreground dark:text-zinc-100"
      }`}
    >
      {value}
    </p>
    <p className="font-mono-data text-[10px] uppercase tracking-widest text-muted-foreground dark:text-zinc-500">{label}</p>
  </div>
);

export default Agencies;