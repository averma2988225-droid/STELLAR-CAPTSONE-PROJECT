import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { WatchlistItem } from "@/types";

const STORAGE_KEY = "smt:watchlist:v1";

function load(): WatchlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as WatchlistItem[]) : [];
  } catch {
    return [];
  }
}

function persist(items: WatchlistItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* ignore quota errors */
  }
}

interface WatchlistState {
  items: WatchlistItem[];
}

const initialState: WatchlistState = { items: load() };

const slice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    addToWatchlist(state, action: PayloadAction<Omit<WatchlistItem, "addedAt" | "notes"> & { notes?: string }>) {
      if (state.items.some((i) => i.id === action.payload.id)) return;
      state.items.unshift({
        ...action.payload,
        notes: action.payload.notes ?? "",
        addedAt: new Date().toISOString(),
      });
      persist(state.items);
    },
    removeFromWatchlist(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
      persist(state.items);
    },
    updateNotes(state, action: PayloadAction<{ id: string; notes: string }>) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.notes = action.payload.notes;
        persist(state.items);
      }
    },
    clearWatchlist(state) {
      state.items = [];
      persist(state.items);
    },
  },
});

export const { addToWatchlist, removeFromWatchlist, updateNotes, clearWatchlist } = slice.actions;
export default slice.reducer;