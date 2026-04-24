import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { api, endpoints, NormalizedApiError } from "@/api/client";
import type { Launch, LaunchFilters } from "@/types";

type Tab = "upcoming" | "previous";

interface ListState {
  items: Launch[];
  offset: number;
  total: number;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  cooldownUntil: number;
}

interface LaunchesState {
  upcoming: ListState;
  previous: ListState;
  detail: { data: Launch | null; loading: boolean; error: string | null };
  filters: LaunchFilters;
  lastRefreshed: number | null;
}

interface CachedLaunchList {
  items: Launch[];
  total: number;
  savedAt: number;
}

const emptyList: ListState = {
  items: [],
  offset: 0,
  total: 0,
  loading: false,
  error: null,
  hasMore: true,
  cooldownUntil: 0,
};

const PAGE = 12;
const CACHE_TTL_MS = 15 * 60_000;
const CACHE_PREFIX = "stellar:launches:";

const cacheKey = (tab: Tab) => `${CACHE_PREFIX}${tab}`;

const readCache = (tab: Tab): CachedLaunchList | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(cacheKey(tab));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedLaunchList;
    if (!Array.isArray(parsed.items) || typeof parsed.total !== "number" || typeof parsed.savedAt !== "number") {
      return null;
    }
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
};

const writeCache = (tab: Tab, items: Launch[], total: number) => {
  if (typeof window === "undefined") return;
  try {
    const payload: CachedLaunchList = { items, total, savedAt: Date.now() };
    window.localStorage.setItem(cacheKey(tab), JSON.stringify(payload));
  } catch {
    // Ignore localStorage quota/private mode errors.
  }
};

const makeListState = (tab: Tab): ListState => {
  const cached = readCache(tab);
  if (!cached) return { ...emptyList };
  return {
    ...emptyList,
    items: cached.items,
    total: cached.total,
    offset: cached.items.length,
    hasMore: cached.items.length < cached.total,
  };
};

const initialState: LaunchesState = {
  upcoming: makeListState("upcoming"),
  previous: makeListState("previous"),
  detail: { data: null, loading: false, error: null },
  filters: { search: "", agency: "all", sort: "date_asc", status: "all" },
  lastRefreshed: null,
};

export const fetchLaunches = createAsyncThunk<
  { tab: Tab; results: Launch[]; count: number; reset: boolean },
  { tab: Tab; reset?: boolean; search?: string },
  { rejectValue: NormalizedApiError }
>(
  "launches/fetch",
  async ({ tab, reset = false, search = "" }, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { launches: LaunchesState };
      const offset = reset ? 0 : state.launches[tab].offset;
      const url = tab === "upcoming"
        ? endpoints.upcoming(PAGE, offset, search)
        : endpoints.previous(PAGE, offset, search);
      const { data } = await api.get(url);
      return {
        tab,
        results: data.results as Launch[],
        count: data.count as number,
        reset,
      };
    } catch (e) {
      const err = e as NormalizedApiError;
      return rejectWithValue(err);
    }
  },
  {
    condition: ({ tab }, { getState }) => {
      const state = getState() as { launches: LaunchesState };
      const list = state.launches[tab];
      if (list.loading) return false;
      if (list.cooldownUntil > Date.now()) return false;
      return true;
    },
  }
);

export const fetchLaunchById = createAsyncThunk<Launch, string, { rejectValue: string }>(
  "launches/detail",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.get(endpoints.launchDetail(id));
      return data as Launch;
    } catch (e) {
      return rejectWithValue((e as NormalizedApiError).message);
    }
  }
);

const launchesSlice = createSlice({
  name: "launches",
  initialState,
  reducers: {
    setFilter<K extends keyof LaunchFilters>(
      state: LaunchesState,
      action: PayloadAction<{ key: K; value: LaunchFilters[K] }>
    ) {
      state.filters[action.payload.key] = action.payload.value;
    },
    resetFilters(state) {
      state.filters = { search: "", agency: "all", sort: "date_asc", status: "all" };
    },
    clearDetail(state) {
      state.detail = { data: null, loading: false, error: null };
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchLaunches.pending, (state, action) => {
      const tab = action.meta.arg.tab;
      state[tab].loading = true;
      state[tab].error = null;
    });
    b.addCase(fetchLaunches.fulfilled, (state, action) => {
      const { tab, results, count, reset } = action.payload;
      const list = state[tab];
      list.loading = false;
      list.items = reset ? results : [...list.items, ...results];
      list.offset = list.items.length;
      list.total = count;
      list.hasMore = list.items.length < count;
      list.cooldownUntil = 0;
      state.lastRefreshed = Date.now();
      writeCache(tab, list.items, count);
    });
    b.addCase(fetchLaunches.rejected, (state, action) => {
      const tab = action.meta.arg.tab;
      state[tab].loading = false;
      const payload = action.payload;
      if (payload?.isRateLimit) {
        const fallbackMs = 20_000;
        state[tab].cooldownUntil = Date.now() + (payload.retryAfterMs ?? fallbackMs);
        if (state[tab].items.length > 0) {
          state[tab].error = "Telemetry rate limit reached. Showing last synced data.";
          return;
        }
      }
      state[tab].error = payload?.message || "Failed to load launches.";
    });
    b.addCase(fetchLaunchById.pending, (state) => {
      state.detail.loading = true;
      state.detail.error = null;
    });
    b.addCase(fetchLaunchById.fulfilled, (state, action) => {
      state.detail.loading = false;
      state.detail.data = action.payload;
    });
    b.addCase(fetchLaunchById.rejected, (state, action) => {
      state.detail.loading = false;
      state.detail.error = action.payload || "Failed to load mission.";
    });
  },
});

export const { setFilter, resetFilters, clearDetail } = launchesSlice.actions;
export default launchesSlice.reducer;