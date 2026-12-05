import { useEffect, useRef, type RefObject } from "react";

type CarouselMotionOptions = { paused?: boolean };
type DataConnection = EventTarget & { saveData?: boolean };
type PointerPosition = { x: number; y: number } | null;

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

/**
 * Attach to the stable outer carousel frame. CSS owns the decorative animation:
 * rotateY(var(--carousel-look-x, 0deg)) rotateX(var(--carousel-look-y, 0deg)).
 * Selection, swipe and keyboard controls remain the component's responsibility.
 */
export function useArtistCarouselMotion({ paused = false }: CarouselMotionOptions = {}): RefObject<HTMLDivElement> {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    // The readable bio and selectors can remain visible after the 3D scene has
    // left the viewport; only the decorative stage needs to keep animating.
    const visibilityTarget = root.querySelector<HTMLElement>("[data-carousel-viewport]") ?? root;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const connection = (navigator as Navigator & { connection?: DataConnection }).connection;
    const attributes = ["data-carousel-motion", "data-carousel-running"] as const;
    const previousAttributes = attributes.map(name => [name, root.getAttribute(name)] as const);
    const variables = ["--carousel-look-x", "--carousel-look-y"] as const;
    const previousStyles = variables.map(name => ({
      name,
      value: root.style.getPropertyValue(name),
      priority: root.style.getPropertyPriority(name),
    }));

    let disposed = false;
    let inView = false;
    let pointerEnabled = false;
    let frame = 0;
    let pointer: PointerPosition = null;
    let pointerDirty = false;
    let visibilityDirty = false;
    let observer: IntersectionObserver | undefined;

    const setVariable = (name: typeof variables[number], value: string) => {
      if (root.style.getPropertyValue(name) !== value) root.style.setProperty(name, value);
    };
    const resetLook = () => {
      setVariable("--carousel-look-x", "0deg");
      setVariable("--carousel-look-y", "0deg");
    };
    const cancelFrame = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      pointerDirty = false;
    };
    const measureVisibility = () => {
      const rect = visibilityTarget.getBoundingClientRect();
      const visibleWidth = Math.max(0, Math.min(rect.right, window.innerWidth) - Math.max(rect.left, 0));
      const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
      inView = visibleWidth * visibleHeight / Math.max(rect.width * rect.height, 1) >= 0.01;
    };

    const syncMotion = () => {
      if (disposed) return;
      // Save-Data also suppresses the optional floating animation. Touch users
      // can still see that animation without paying for pointer tracking.
      const desired = !paused && !reducedMotion.matches && !connection?.saveData;
      const running = desired && inView && !document.hidden;
      root.dataset.carouselMotion = String(desired);
      root.dataset.carouselRunning = String(running);
      pointerEnabled = running && finePointer.matches;
      if (!pointerEnabled) { cancelFrame(); resetLook(); }
    };

    const update = () => {
      frame = 0;
      if (disposed || document.hidden) return;
      if (visibilityDirty) {
        visibilityDirty = false;
        measureVisibility();
        syncMotion();
      }
      if (!pointerEnabled || !pointerDirty) return;
      pointerDirty = false;
      if (!pointer) { resetLook(); return; }

      const rect = root.getBoundingClientRect();
      // X is horizontal look (rotateY), Y is inverted vertical look (rotateX).
      const x = clamp(((pointer.x - rect.left) / Math.max(rect.width, 1) - 0.5) * 8, 4);
      const y = clamp((0.5 - (pointer.y - rect.top) / Math.max(rect.height, 1)) * 6, 3);
      setVariable("--carousel-look-x", `${x.toFixed(3)}deg`);
      setVariable("--carousel-look-y", `${y.toFixed(3)}deg`);
    };
    const schedule = () => {
      if (!disposed && !document.hidden && !frame && (visibilityDirty || pointerEnabled)) {
        frame = window.requestAnimationFrame(update);
      }
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!pointerEnabled || event.pointerType !== "mouse" || event.buttons !== 0) return;
      pointer = { x: event.clientX, y: event.clientY };
      pointerDirty = true;
      schedule();
    };
    const onPointerLeave = () => {
      if (!pointerEnabled) return;
      pointer = null;
      pointerDirty = true;
      schedule();
    };
    const onVisibilityChange = () => {
      if (!document.hidden) measureVisibility();
      syncMotion();
    };
    const onResize = () => { visibilityDirty = true; schedule(); };
    const onFallbackScroll = () => { visibilityDirty = true; schedule(); };

    measureVisibility();
    resetLook();
    syncMotion();
    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(entries => {
        const entry = entries[entries.length - 1];
        if (!entry || disposed) return;
        inView = entry.isIntersecting && entry.intersectionRatio >= 0.01;
        syncMotion();
      }, { threshold: [0, 0.01] });
      observer.observe(visibilityTarget);
    } else {
      window.addEventListener("scroll", onFallbackScroll, { passive: true });
    }

    root.addEventListener("pointermove", onPointerMove, { passive: true });
    root.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", syncMotion);
    finePointer.addEventListener("change", syncMotion);
    connection?.addEventListener("change", syncMotion);

    return () => {
      disposed = true;
      cancelFrame();
      observer?.disconnect();
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onFallbackScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", syncMotion);
      finePointer.removeEventListener("change", syncMotion);
      connection?.removeEventListener("change", syncMotion);
      previousAttributes.forEach(([name, value]) => {
        if (value === null) root.removeAttribute(name); else root.setAttribute(name, value);
      });
      previousStyles.forEach(({ name, value, priority }) => {
        if (value) root.style.setProperty(name, value, priority); else root.style.removeProperty(name);
      });
    };
  }, [paused]);

  return ref;
}
