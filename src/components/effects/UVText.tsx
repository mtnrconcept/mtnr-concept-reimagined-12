import { useCallback, useEffect, useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { useTorch } from "./TorchContext";
import { useUVMode } from "./UVModeContext";
import { cn } from "@/lib/utils";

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
  originalRef?: RefObject<HTMLElement>,
) {
  const elementRef = useRef<T>(null);
  const pointerRef = useRef(pointer);
  pointerRef.current = pointer;

  const update = useCallback(() => {
    const element = elementRef.current;
    if (!enabled || document.hidden) {
      if (element) element.style.visibility = "hidden";
      if (originalRef?.current) originalRef.current.style.opacity = "1";
      return;
    }
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = pointerRef.current.x - rect.left;
    const y = pointerRef.current.y - rect.top;
    const dx = Math.max(0, -x, x - rect.width);
    const dy = Math.max(0, -y, y - rect.height);
    const illuminated = rect.width > 0 && rect.height > 0 && Math.hypot(dx, dy) < radius;

    element.style.setProperty("--uv-x", `${x}px`);
    element.style.setProperty("--uv-y", `${y}px`);
    // visibility also keeps off-beam secrets out of the accessibility tree.
    element.style.visibility = illuminated ? "visible" : "hidden";
    if (originalRef?.current) originalRef.current.style.opacity = illuminated ? "0.22" : "1";
  }, [enabled, radius, originalRef]);

  useLayoutEffect(update, [update, pointer.x, pointer.y]);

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
    document.addEventListener("visibilitychange", schedule);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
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
  const secretRef = useUVReveal<HTMLParagraphElement>(active, mousePosition, 150, originalRef);
  const mask = "radial-gradient(circle 150px at var(--uv-x, -10000px) var(--uv-y, -10000px), #000 35%, transparent 100%)";

  return <div className={cn("uv-text-container relative", position === "absolute" && "absolute inset-0", className)}>
    <div ref={originalRef} className={textSize}>{text}</div>
    {active && <p ref={secretRef} className={cn("studio-uv-reveal absolute top-0 left-0 w-full pointer-events-none select-none", textSize)}
      style={{ visibility: "hidden", margin: 0, color: uvColor, background: "transparent", maskImage: mask, WebkitMaskImage: mask, textShadow: `0 0 8px ${uvColor}` }}>
      {secret}
    </p>}
  </div>;
}
