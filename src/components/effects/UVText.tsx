import { useCallback, useEffect, useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { useTorch } from "./TorchContext";
import { useUVMode } from "./UVModeContext";
import { cn } from "@/lib/utils";
import { fitUVToMobileViewport } from "@/lib/uv-viewport";
import { STUDIO_MOTION_UPDATED } from "@/lib/motion-events";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type UVRevealOptions = {
  originalRef?: RefObject<HTMLElement>;
  containOnMobile?: boolean;
  interactive?: boolean;
  onRevealChange?: (revealed: boolean) => void;
};

interface UVTextProps {
  text: ReactNode;
  className?: string;
  hiddenText?: string;
  uvColor?: string;
  textSize?: string;
  opacity?: number;
  position?: "default" | "absolute";
}

/** One layout read per beam update, independent of the message's length. */
export function useUVReveal<T extends HTMLElement>(
  enabled: boolean,
  pointer: { x: number; y: number },
  radius: number,
  { originalRef, containOnMobile = false, interactive = false, onRevealChange }: UVRevealOptions = {},
) {
  const elementRef = useRef<T>(null);
  const pointerRef = useRef(pointer);
  pointerRef.current = pointer;

  const update = useCallback(() => {
    const element = elementRef.current;
    if (!enabled || document.hidden) {
      if (element) element.style.visibility = "hidden";
      if (originalRef?.current) originalRef.current.style.opacity = "1";
      onRevealChange?.(false);
      return;
    }
    if (!element) return;

    const rect = containOnMobile ? fitUVToMobileViewport(element) : element.getBoundingClientRect();
    const x = pointerRef.current.x - rect.left;
    const y = pointerRef.current.y - rect.top;
    const dx = Math.max(0, -x, x - rect.width);
    const dy = Math.max(0, -y, y - rect.height);
    const viewport = window.visualViewport;
    const viewportLeft = viewport?.offsetLeft ?? 0;
    const viewportTop = viewport?.offsetTop ?? 0;
    const inView = rect.right > viewportLeft && rect.left < viewportLeft + (viewport?.width ?? window.innerWidth) &&
      rect.bottom > viewportTop && rect.top < viewportTop + (viewport?.height ?? window.innerHeight);
    const illuminated = (interactive && element.contains(document.activeElement)) ||
      (inView && rect.width > 0 && rect.height > 0 && Math.hypot(dx, dy) < radius);

    element.style.setProperty("--uv-x", `${x}px`);
    element.style.setProperty("--uv-y", `${y}px`);
    // visibility also keeps off-beam secrets out of the accessibility tree.
    element.style.visibility = illuminated ? "visible" : "hidden";
    element.classList.toggle("visible", illuminated);
    if (interactive) {
      element.style.opacity = illuminated ? "1" : "0";
      element.style.pointerEvents = illuminated ? "auto" : "none";
    }
    if (originalRef?.current) originalRef.current.style.opacity = illuminated ? "0.22" : "1";
    onRevealChange?.(illuminated);
  }, [enabled, radius, originalRef, containOnMobile, interactive, onRevealChange]);

  useBrowserLayoutEffect(update, [update, pointer.x, pointer.y]);

  useEffect(() => {
    if (!enabled) return;
    let frame: number | null = null;
    const original = originalRef?.current;
    const schedule = () => {
      if (document.hidden) {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = null;
        update();
        return;
      }
      if (frame !== null) return;
      frame = requestAnimationFrame(() => { frame = null; update(); });
    };
    // Keep a stationary beam aligned while the page scrolls. No idle loop.
    window.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener(STUDIO_MOTION_UPDATED, schedule);
    window.visualViewport?.addEventListener("resize", schedule, { passive: true });
    window.visualViewport?.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    const element = elementRef.current;
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
    if (element) observer?.observe(element);
    element?.addEventListener("focusin", schedule);
    element?.addEventListener("focusout", schedule);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      window.removeEventListener(STUDIO_MOTION_UPDATED, schedule);
      window.visualViewport?.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("scroll", schedule);
      document.removeEventListener("visibilitychange", schedule);
      observer?.disconnect();
      element?.removeEventListener("focusin", schedule);
      element?.removeEventListener("focusout", schedule);
      if (original) original.style.opacity = "1";
    };
  }, [enabled, update, originalRef]);

  return elementRef;
}

export default function UVText({
  text, className, hiddenText, uvColor = "#D2FF3F", textSize = "text-base", position = "default",
}: UVTextProps) {
  const { isTorchActive, mousePosition } = useTorch();
  const { uvMode } = useUVMode();
  const originalRef = useRef<HTMLDivElement>(null);
  const secret = hiddenText || (typeof text === "string" ? text : "");
  const active = isTorchActive && uvMode && Boolean(secret);
  const secretRef = useUVReveal<HTMLParagraphElement>(active, mousePosition, 150, { originalRef });
  const mask = "radial-gradient(circle 150px at var(--uv-x, -10000px) var(--uv-y, -10000px), #000 35%, transparent 100%)";

  return <div className={cn("uv-text-container relative", position === "absolute" && "absolute inset-0", className)}>
    <div ref={originalRef} className={cn("studio-uv-original", textSize)}>{text}</div>
    {active && <p ref={secretRef} className={cn("studio-uv-reveal absolute top-0 left-0 w-full pointer-events-none select-none", textSize)}
      style={{ visibility: "hidden", margin: 0, color: uvColor, background: "transparent", maskImage: mask, WebkitMaskImage: mask, textShadow: `0 0 8px ${uvColor}` }}>
      {secret}
    </p>}
  </div>;
}
