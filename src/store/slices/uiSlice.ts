import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const THEME_KEY = "smt:theme";
type Theme = "dark" | "light";

function loadTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const stored = localStorage.getItem(THEME_KEY) as Theme | null;
  return stored === "light" ? "light" : "dark";
}

interface Toast {
  id: string;
  message: string;
  variant: "default" | "success" | "error";
}

interface UIState {
  theme: Theme;
  toasts: Toast[];
}

const initialState: UIState = { theme: loadTheme(), toasts: [] };

const slice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(THEME_KEY, state.theme);
      } catch {
        /* ignore */
      }
    },
    setTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload;
      try {
        localStorage.setItem(THEME_KEY, state.theme);
      } catch {
        /* ignore */
      }
    },
    pushToast: {
      reducer(state, action: PayloadAction<Toast>) {
        state.toasts.push(action.payload);
      },
      prepare(message: string, variant: Toast["variant"] = "default") {
        return { payload: { id: Math.random().toString(36).slice(2), message, variant } };
      },
    },
    dismissToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const { toggleTheme, setTheme, pushToast, dismissToast } = slice.actions;
export default slice.reducer;