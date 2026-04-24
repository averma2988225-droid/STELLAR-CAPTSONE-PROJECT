import { useEffect, useState } from "react";

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isLive: boolean;
  isPast: boolean;
}

function compute(target: number): CountdownParts {
  const totalMs = target - Date.now();
  const abs = Math.max(0, totalMs);
  const days = Math.floor(abs / 86_400_000);
  const hours = Math.floor((abs % 86_400_000) / 3_600_000);
  const minutes = Math.floor((abs % 3_600_000) / 60_000);
  const seconds = Math.floor((abs % 60_000) / 1000);
  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs,
    isLive: totalMs <= 60_000 && totalMs > -3_600_000, // last 60s window or just-after launch hour
    isPast: totalMs <= 0,
  };
}

export function useCountdown(iso?: string | null): CountdownParts {
  const target = iso ? new Date(iso).getTime() : 0;
  const [parts, setParts] = useState<CountdownParts>(() => compute(target));

  useEffect(() => {
    if (!iso) return;
    setParts(compute(target));
    const id = window.setInterval(() => setParts(compute(target)), 1000);
    return () => window.clearInterval(id);
  }, [target, iso]);

  return parts;
}