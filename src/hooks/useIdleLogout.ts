// src/hooks/useIdleLogout.ts
import { useEffect, useRef } from "react";

const LAST_ACTIVITY_KEY = "mpm_last_activity";

export function useIdleLogout({
  timeoutMs = 15 * 60 * 1000, // Default 15 menit
  enabled = true,
  onIdle,
}: {
  timeoutMs?: number;
  enabled?: boolean;
  onIdle: () => void;
}) {
  const timerRef = useRef<number | null>(null);
  const lastThrottleRef = useRef<number>(0);
  const onIdleRef = useRef(onIdle);

  useEffect(() => {
    onIdleRef.current = onIdle;
  }, [onIdle]);

  useEffect(() => {
    if (!enabled) return;

    const triggerLogoutIfExpired = (): boolean => {
      const saved = Number(localStorage.getItem(LAST_ACTIVITY_KEY) || 0);
      if (saved > 0 && Date.now() - saved >= timeoutMs) {
        localStorage.removeItem(LAST_ACTIVITY_KEY);
        onIdleRef.current();
        return true;
      }
      return false;
    };

    const resetTimer = () => {
      const now = Date.now();
      // Throttle 1 detik agar event mousemove tidak membebani performa
      if (now - lastThrottleRef.current < 1000) return;
      lastThrottleRef.current = now;

      localStorage.setItem(LAST_ACTIVITY_KEY, String(now));

      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        triggerLogoutIfExpired();
      }, timeoutMs);
    };

    // Cek saat pertama kali mount (antisipasi tab baru dibuka setelah lama idle)
    if (triggerLogoutIfExpired()) return;

    // Set waktu awal
    localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));
    timerRef.current = window.setTimeout(() => {
      triggerLogoutIfExpired();
    }, timeoutMs);

    const events: (keyof WindowEventMap)[] = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    events.forEach((evt) => window.addEventListener(evt, resetTimer, { passive: true }));

    // Cek ulang saat user kembali ke tab / membangunkan laptop dari sleep
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        if (!triggerLogoutIfExpired()) {
          resetTimer();
        }
      }
    };

    // Sinkronisasi aktivitas antar tab browser
    const handleStorage = (e: StorageEvent) => {
      if (e.key === LAST_ACTIVITY_KEY && e.newValue) {
        if (timerRef.current) window.clearTimeout(timerRef.current);
        const remaining = timeoutMs - (Date.now() - Number(e.newValue));
        timerRef.current = window.setTimeout(() => {
          triggerLogoutIfExpired();
        }, Math.max(0, remaining));
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("storage", handleStorage);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      events.forEach((evt) => window.removeEventListener(evt, resetTimer));
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, [enabled, timeoutMs]);
}