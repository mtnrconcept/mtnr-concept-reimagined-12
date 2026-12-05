import { useEffect, useRef, type RefObject } from "react";

type AmbientMotionOptions = { paused?: boolean };
type DataConnection = EventTarget & { saveData?: boolean };

/**
 * Observe each stable [data-ambient] zone independently. CSS should default to
 * animation-play-state: paused and run only for data-ambient-running="true".
 * No polling, animation-frame loop, pointer listener or scroll handler is used.
 */
export function useAmbientMotion<T extends HTMLElement = HTMLDivElement>(
  { paused = false }: AmbientMotionOptions = {},
): RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const zones = Array.from(root.querySelectorAll<HTMLElement>("[data-ambient]"));
    const previousEnabled = root.getAttribute("data-ambient-enabled");
    const previousRunning = zones.map(zone => [zone, zone.getAttribute("data-ambient-running")] as const);
    const inView = new Map(zones.map(zone => [zone, false]));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: DataConnection }).connection;
    const canObserve = typeof IntersectionObserver === "function";
    let observer: IntersectionObserver | undefined;
    let disposed = false;

    const setBoolean = (element: HTMLElement, attribute: string, value: boolean) => {
      const next = String(value);
      if (element.getAttribute(attribute) !== next) element.setAttribute(attribute, next);
    };

    const sync = () => {
      if (disposed) return;
      // Without visibility observation the enhancement stays static. This also
      // prevents offscreen animation in older or restricted browser contexts.
      const enabled = canObserve && !paused && !reducedMotion.matches && !connection?.saveData;
      setBoolean(root, "data-ambient-enabled", enabled);
      zones.forEach(zone => {
        setBoolean(zone, "data-ambient-running", enabled && !document.hidden && inView.get(zone) === true);
      });
    };

    // Start paused; the native observer supplies visibility including clipping
    // ancestors, instead of approximating it with viewport bounding boxes.
    sync();
    if (canObserve) {
      observer = new IntersectionObserver(entries => {
        if (disposed) return;
        entries.forEach(entry => {
          const zone = entry.target as HTMLElement;
          if (inView.has(zone)) inView.set(zone, entry.isIntersecting && entry.intersectionRatio >= 0.01);
        });
        sync();
      }, { threshold: [0, 0.01] });
      zones.forEach(zone => observer?.observe(zone));
    }

    const onVisibilityChange = () => {
      if (!document.hidden && observer) {
        // Recheck after returning to a tab: its layout or scroll position may
        // have changed while hidden. Do not resume from stale visibility.
        observer.disconnect();
        zones.forEach(zone => { inView.set(zone, false); observer?.observe(zone); });
      }
      sync();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", sync);
    connection?.addEventListener("change", sync);

    return () => {
      disposed = true;
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", sync);
      connection?.removeEventListener("change", sync);
      if (previousEnabled === null) root.removeAttribute("data-ambient-enabled");
      else root.setAttribute("data-ambient-enabled", previousEnabled);
      previousRunning.forEach(([zone, previous]) => {
        if (previous === null) zone.removeAttribute("data-ambient-running");
        else zone.setAttribute("data-ambient-running", previous);
      });
    };
  }, [paused]);

  return ref;
}
