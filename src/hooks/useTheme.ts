import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import { toggleTheme } from "@/store/slices/uiSlice";

export function useTheme() {
  const theme = useAppSelector((s) => s.ui.theme);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  return { theme, toggle: () => dispatch(toggleTheme()) };
}