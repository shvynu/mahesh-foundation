"use client";
import { useEffect, useState } from "react";

/** Returns remaining time to `target` (ISO), ticking every second. `null` until mounted (avoids hydration mismatch). */
export function useCountdown(target: string) {
  const [left, setLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number; done: boolean } | null>(null);
  useEffect(() => {
    const end = new Date(target).getTime();
    const tick = () => {
      const diff = Math.max(0, end - Date.now());
      setLeft({ days: Math.floor(diff / 864e5), hours: Math.floor(diff / 36e5) % 24, minutes: Math.floor(diff / 6e4) % 60, seconds: Math.floor(diff / 1e3) % 60, done: diff === 0 });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return left;
}
