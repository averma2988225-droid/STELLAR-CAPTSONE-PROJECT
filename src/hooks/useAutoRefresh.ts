import { useEffect, useRef } from "react";

export function useAutoRefresh(fn: () => void, intervalMs = 60_000, enabled = true) {
  const ref = useRef(fn);
  ref.current = fn;

  useEffect(() => {
    if (!enabled) return;

    const tick = () => {
      if (document.visibilityState !== "visible") return;
      if (!navigator.onLine) return;
      ref.current();
    };

    const onActive = () => {
      if (document.visibilityState === "visible" && navigator.onLine) {
        ref.current();
      }
    };

    const id = window.setInterval(tick, intervalMs);
    document.addEventListener("visibilitychange", onActive);
    window.addEventListener("online", onActive);

    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onActive);
      window.removeEventListener("online", onActive);
    };
  }, [intervalMs, enabled]);
}