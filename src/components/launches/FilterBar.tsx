import { Search, X, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/store";
import { resetFilters, setFilter } from "@/store/slices/launchesSlice";
import { useDebounce } from "@/hooks/useDebounce";
import type { Launch, SortKey } from "@/types";

interface Props {
  source: Launch[];
  onDebouncedSearch?: (search: string) => void;
}

const SORTS: { value: SortKey; label: string }[] = [
  { value: "date_asc", label: "Date ↑" },
  { value: "date_desc", label: "Date ↓" },
  { value: "name_asc", label: "Name A–Z" },
  { value: "agency_asc", label: "Agency A–Z" },
];

const FilterBar = ({ source, onDebouncedSearch }: Props) => {
  const filters = useAppSelector((s) => s.launches.filters);
  const dispatch = useAppDispatch();
  const [local, setLocal] = useState(filters.search);
  const debounced = useDebounce(local, 400);

  useEffect(() => {
    if (debounced !== filters.search) {
      dispatch(setFilter({ key: "search", value: debounced }));
      onDebouncedSearch?.(debounced);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  const agencies = useMemo(() => {
    const set = new Set<string>();
    source.forEach((l) => l.launch_service_provider?.name && set.add(l.launch_service_provider.name));
    return Array.from(set).sort();
  }, [source]);

  const statuses = useMemo(() => {
    const set = new Set<string>();
    source.forEach((l) => l.status?.abbrev && set.add(l.status.abbrev));
    return Array.from(set).sort();
  }, [source]);

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card/70 p-3 dark:border-white/12 dark:bg-[#090909]">
      <div className="relative min-w-[220px] flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={local}
          onChange={(e) => setLocal(e.target.value)}
          placeholder="Search missions, rockets, pads…"
          className="border-input bg-background/60 pl-9 pr-9 text-foreground placeholder:text-muted-foreground focus-visible:ring-ring dark:border-white/20 dark:bg-black/40 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus-visible:ring-white/40"
          aria-label="Search launches"
        />
        {local && (
          <button
            onClick={() => setLocal("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:text-foreground dark:text-zinc-500 dark:hover:text-zinc-100"
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <select
        value={filters.agency}
        onChange={(e) => dispatch(setFilter({ key: "agency", value: e.target.value }))}
        className="h-9 rounded-full border border-input bg-background/60 px-3 text-sm text-foreground dark:border-white/20 dark:bg-black/40 dark:text-zinc-100"
        aria-label="Filter by agency"
      >
        <option value="all">All agencies</option>
        {agencies.map((a) => (
          <option key={a} value={a}>{a}</option>
        ))}
      </select>

      <select
        value={filters.status}
        onChange={(e) => dispatch(setFilter({ key: "status", value: e.target.value }))}
        className="h-9 rounded-full border border-input bg-background/60 px-3 text-sm text-foreground dark:border-white/20 dark:bg-black/40 dark:text-zinc-100"
        aria-label="Filter by status"
      >
        <option value="all">All statuses</option>
        {statuses.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <select
        value={filters.sort}
        onChange={(e) => dispatch(setFilter({ key: "sort", value: e.target.value as SortKey }))}
        className="h-9 rounded-full border border-input bg-background/60 px-3 text-sm text-foreground dark:border-white/20 dark:bg-black/40 dark:text-zinc-100"
        aria-label="Sort"
      >
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          setLocal("");
          dispatch(resetFilters());
        }}
        className="gap-1 rounded-full border border-border text-muted-foreground transition duration-200 hover:bg-muted/50 hover:text-foreground dark:border-white/20 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-zinc-100"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Reset
      </Button>
    </div>
  );
};

export default FilterBar;