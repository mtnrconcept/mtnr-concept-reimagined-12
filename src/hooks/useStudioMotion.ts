import { useEffect, useRef, type RefObject } from "react";
import { STUDIO_MOTION_UPDATED } from "@/lib/motion-events";

type DataConnection = EventTarget & { saveData?: boolean };
type StudioMotionOptions = { paused?: boolean; mobileParallax?: boolean };
type Point = { x: number; y: number } | null;
type MotionElement = {
  node: HTMLElement;
  scene: boolean;
  tilt: boolean;
  parallax: number | null;
  offset: number;
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/**
 * Attach to a stable wrapper containing data-depth-scene, data-tilt,
 * data-parallax="0.1" and/or data-reveal elements. CSS owns the transforms.
 * Only event-driven frames are scheduled; content is visible without JS.
 */
export function useStudioMotion<T extends HTMLElement>(
  { paused = false, mobileParallax = false }: StudioMotionOptions = {},
): RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)");
    const connection = (navigator as Navigator & { connection?: DataConnection }).connection;
    const reveals = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const elements: MotionElement[] = Array.from(
      root.querySelectorAll<HTMLElement>("[data-depth-scene], [data-tilt], [data-parallax]"),
      node => {
        const factor = Number.parseFloat(node.dataset.parallax || "0.1");
        return {
          node,
          scene: node.hasAttribute("data-depth-scene"),
          tilt: node.hasAttribute("data-tilt"),
          parallax: node.hasAttribute("data-parallax") ? clamp(Number.isFinite(factor) ? factor : 0.1, -0.5, 0.5) : null,
          offset: 0,
        };
      },
    );
    const byNode = new Map(elements.map(element => [element.node, element]));
    const visible = new Set<HTMLElement>();
    const pointerUpdates = new Map<HTMLElement, Point>();
    const removers: Array<() => void> = [];
    const originalStyles = new Map<HTMLElement, Map<string, string>>();
    let frame = 0;
    let scrollDirty = true;
    let enabled = false;
    let disposed = false;
    let visibilityObserver: IntersectionObserver | undefined;
    let revealObserver: IntersectionObserver | undefined;

    const set = (node: HTMLElement, property: string, value: string) => {
      let saved = originalStyles.get(node);
      if (!saved) { saved = new Map(); originalStyles.set(node, saved); }
      if (!saved.has(property)) saved.set(property, node.style.getPropertyValue(property));
      if (node.style.getPropertyValue(property) === value) return false;
      node.style.setProperty(property, value);
      return true;
    };

    const notifyPosition = () => root.dispatchEvent(new Event(STUDIO_MOTION_UPDATED, { bubbles: true }));

    const resetPointer = ({ node, scene, tilt }: MotionElement) => {
      if (scene) { set(node, "--scene-x", "0"); set(node, "--scene-y", "0"); }
      if (tilt) {
        set(node, "--tilt-x", "0deg"); set(node, "--tilt-y", "0deg");
        set(node, "--shine-x", "50%"); set(node, "--shine-y", "50%");
      }
    };

    const resetMotion = () => {
      let positionChanged = false;
      elements.forEach(element => {
        resetPointer(element);
        if (element.scene) positionChanged = set(element.node, "--scene-scroll", "0px") || positionChanged;
        if (element.parallax !== null) positionChanged = set(element.node, "--parallax-y", "0px") || positionChanged;
        element.offset = 0;
      });
      if (positionChanged) notifyPosition();
    };

    const cancelFrame = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      pointerUpdates.clear();
    };

    const update = () => {
      frame = 0;
      if (disposed || !enabled || document.hidden) return;
      const height = window.innerHeight;
      const needsScroll = scrollDirty;
      scrollDirty = false;

      // Read all geometry before changing any styles to avoid layout thrashing.
      const measurements = elements.flatMap(element => {
        const { node } = element;
        const point = pointerUpdates.get(node);
        const hasPoint = pointerUpdates.has(node);
        const needsGeometry = visible.has(node) && (hasPoint || (needsScroll && (element.scene || element.parallax !== null)));
        return needsGeometry || hasPoint
          ? [{ element, point, hasPoint, rect: needsGeometry ? node.getBoundingClientRect() : null }]
          : [];
      });
      pointerUpdates.clear();

      let positionChanged = false;
      measurements.forEach(({ element, point, hasPoint, rect }) => {
        const { node, scene, tilt, parallax } = element;
        if (hasPoint) {
          if (!point || !rect || !visible.has(node)) resetPointer(element);
          else {
            const x = clamp((point.x - rect.left) / Math.max(rect.width, 1), 0, 1);
            const y = clamp((point.y - rect.top) / Math.max(rect.height, 1), 0, 1);
            if (scene) {
              set(node, "--scene-x", (x * 2 - 1).toFixed(3));
              set(node, "--scene-y", (y * 2 - 1).toFixed(3));
            }
            if (tilt) {
              set(node, "--tilt-x", ((0.5 - y) * 8).toFixed(2) + "deg");
              set(node, "--tilt-y", ((x - 0.5) * 8).toFixed(2) + "deg");
              set(node, "--shine-x", (x * 100).toFixed(1) + "%");
              set(node, "--shine-y", (y * 100).toFixed(1) + "%");
            }
          }
        }
        if (!needsScroll || !rect || !visible.has(node)) return;
        // Remove our previous translation from the measured position so an
        // element that transforms itself cannot accumulate scroll feedback.
        const centerDistance = height / 2 - (rect.top - element.offset + rect.height / 2);
        const mobile = !desktop.matches;
        if (scene) positionChanged = set(node, "--scene-scroll", clamp(centerDistance * (mobile ? 0.1 : 0.18), mobile ? -38 : -70, mobile ? 38 : 70).toFixed(2) + "px") || positionChanged;
        if (parallax !== null) {
          element.offset = clamp(centerDistance * parallax, mobile ? -38 : -80, mobile ? 38 : 80);
          positionChanged = set(node, "--parallax-y", element.offset.toFixed(2) + "px") || positionChanged;
        }
      });
      // UV scroll listeners may have read geometry earlier in this frame.
      // Notify after our writes so a stationary beam can settle accurately.
      if (positionChanged) notifyPosition();
    };

    const schedule = () => {
      if (!disposed && enabled && !document.hidden && !frame) frame = window.requestAnimationFrame(update);
    };

    const onScroll = () => {
      if (!enabled || document.hidden || visible.size === 0) return;
      scrollDirty = true;
      schedule();
    };

    const syncVisibility = () => {
      const height = window.innerHeight;
      // This also supplies a fallback when IntersectionObserver is unavailable.
      const bounds = elements.map(element => ({ element, rect: element.node.getBoundingClientRect() }));
      bounds.forEach(({ element, rect }) => {
        const inView = rect.bottom > 0 && rect.top < height && rect.right > 0 && rect.left < window.innerWidth;
        if (inView) visible.add(element.node); else visible.delete(element.node);
        element.node.dataset.inView = String(inView);
      });
      scrollDirty = true;
    };

    const showAll = () => reveals.forEach(node => node.classList.add("is-revealed"));

    const configure = () => {
      enabled = !paused && !reduced.matches && (desktop.matches || mobileParallax) && !connection?.saveData;
      root.dataset.motionActive = String(enabled && !document.hidden);
      if (paused || reduced.matches || connection?.saveData) {
        showAll();
        revealObserver?.disconnect();
      }
      if (!enabled) {
        cancelFrame();
        resetMotion();
      } else {
        syncVisibility();
        schedule();
      }
    };

    if ("IntersectionObserver" in window) {
      visibilityObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const node = entry.target as HTMLElement;
          node.dataset.inView = String(entry.isIntersecting);
          if (entry.isIntersecting) visible.add(node);
          else {
            visible.delete(node);
            pointerUpdates.delete(node);
            const element = byNode.get(node);
            if (element) resetPointer(element);
          }
        });
        if (visible.size) { scrollDirty = true; schedule(); }
      });
      elements.forEach(({ node }) => visibilityObserver?.observe(node));

      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          revealObserver?.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -24px 0px", threshold: 0.01 });
      // Never hide content already on screen on mount or hydration.
      const initialRevealBounds = reveals.map(node => ({ node, rect: node.getBoundingClientRect() }));
      initialRevealBounds.forEach(({ node, rect }) => {
        if (rect.top < window.innerHeight && rect.bottom > 0) node.classList.add("is-revealed");
        if (!node.classList.contains("is-revealed")) revealObserver?.observe(node);
      });
      root.dataset.motionReady = "";
    } else showAll();

    elements.forEach(({ node, scene, tilt }) => {
      if (!scene && !tilt) return;
      const move = (event: PointerEvent) => {
        if (!enabled || !desktop.matches || document.hidden || event.pointerType !== "mouse" || !visible.has(node)) return;
        pointerUpdates.set(node, { x: event.clientX, y: event.clientY });
        schedule();
      };
      const leave = () => {
        if (!enabled || document.hidden) return;
        pointerUpdates.set(node, null);
        schedule();
      };
      node.addEventListener("pointermove", move, { passive: true });
      node.addEventListener("pointerleave", leave, { passive: true });
      removers.push(() => {
        node.removeEventListener("pointermove", move);
        node.removeEventListener("pointerleave", leave);
      });
    });

    const onResize = () => { syncVisibility(); schedule(); };
    const onVisibility = () => {
      root.dataset.motionActive = String(enabled && !document.hidden);
      if (document.hidden) { cancelFrame(); elements.forEach(resetPointer); }
      else { syncVisibility(); schedule(); }
    };
    const onFocus = (event: FocusEvent) => {
      // Keyboard navigation must never land inside a visually hidden reveal.
      let target = event.target instanceof HTMLElement ? event.target : null;
      while (target && target !== root) {
        if (target.hasAttribute("data-reveal")) {
          target.classList.add("is-revealed");
          revealObserver?.unobserve(target);
        }
        target = target.parentElement;
      }
    };
    const onFallbackScroll = () => { if (!visibilityObserver) syncVisibility(); onScroll(); };
    window.addEventListener("scroll", onFallbackScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    root.addEventListener("focusin", onFocus);
    reduced.addEventListener("change", configure);
    desktop.addEventListener("change", configure);
    connection?.addEventListener("change", configure);
    configure();

    return () => {
      disposed = true;
      cancelFrame();
      visibilityObserver?.disconnect();
      revealObserver?.disconnect();
      removers.forEach(remove => remove());
      window.removeEventListener("scroll", onFallbackScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      root.removeEventListener("focusin", onFocus);
      reduced.removeEventListener("change", configure);
      desktop.removeEventListener("change", configure);
      connection?.removeEventListener("change", configure);
      originalStyles.forEach((properties, node) => properties.forEach((value, property) => {
        if (value) node.style.setProperty(property, value); else node.style.removeProperty(property);
      }));
      elements.forEach(({ node }) => { delete node.dataset.inView; });
      delete root.dataset.motionReady;
      delete root.dataset.motionActive;
    };
  }, [paused, mobileParallax]);

  return ref;
}
