import React, { createContext, startTransition, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useUVMode } from "./UVModeContext";
import { useTorchTouchDrag } from "@/hooks/useTorchTouchDrag";

type Position = { x: number; y: number };
interface TorchContextType {
  isTorchActive: boolean;
  setIsTorchActive: (active: boolean) => void;
  mousePosition: Position;
  updateMousePosition: (position: Position) => void;
  containerRef: React.RefObject<HTMLDivElement>;
  isMobile: boolean;
  isTouchDragging: boolean;
}

const TorchContext = createContext<TorchContextType>({
  isTorchActive: false,
  setIsTorchActive: () => {},
  mousePosition: { x: 0, y: 0 },
  updateMousePosition: () => {},
  containerRef: { current: null },
  isMobile: false,
  isTouchDragging: false,
});

export const useTorch = () => useContext(TorchContext);

export function TorchProvider({ children }: { children: ReactNode }) {
  const [isTorchActive, setIsTorchActive] = useState(false);
  // The build and first client render must agree; viewport data is applied
  // after hydration while both optional lighting effects are still off.
  const [mousePosition, setMousePosition] = useState<Position>({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef(mousePosition);
  const frameRef = useRef<number | null>(null);
  const { uvMode, uvCircleRef, createUVCircle, removeUVCircle } = useUVMode();

  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse)");
    const update = () => setIsMobile(media.matches);
    const initialPosition = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    pointerRef.current = initialPosition;
    // A lazy route can still be hydrating when this parent effect runs.
    // Non-urgent context updates let React hydrate it before changing the tree.
    startTransition(() => {
      update();
      setMousePosition(initialPosition);
    });
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Coalesce pointer events: at most one context update per displayed frame.
  // No pointer listeners, timers or rendering loop run while the effect is off.
  const updateMousePosition = useCallback((position: Position) => {
    pointerRef.current = position;
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      const next = pointerRef.current;
      if (uvCircleRef.current) {
        uvCircleRef.current.style.left = `${next.x}px`;
        uvCircleRef.current.style.top = `${next.y}px`;
      }
      setMousePosition(next);
    });
  }, [uvCircleRef]);

  const isTouchDragging = useTorchTouchDrag({ enabled: isTorchActive, uvMode, surfaceRef: containerRef, onMove: updateMousePosition });

  useEffect(() => {
    if (!isTorchActive) return;
    const handlePointer = (event: PointerEvent) => {
      // Touch is handled separately so scrolling cannot also drag the torch.
      if (event.pointerType !== "touch") updateMousePosition({ x: event.clientX, y: event.clientY });
    };
    const stopFrame = () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };
    window.addEventListener("pointermove", handlePointer, { passive: true });
    window.addEventListener("pointerdown", handlePointer, { passive: true });
    document.addEventListener("visibilitychange", stopFrame);
    return () => {
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("visibilitychange", stopFrame);
      stopFrame();
    };
  }, [isTorchActive, updateMousePosition]);

  // The UV circle is created once per activation, never recreated on mousemove.
  useEffect(() => {
    if (isTorchActive && uvMode) createUVCircle(pointerRef.current);
    else removeUVCircle();
    return removeUVCircle;
  }, [isTorchActive, uvMode, createUVCircle, removeUVCircle]);

  const value = useMemo<TorchContextType>(() => ({
    isTorchActive, setIsTorchActive, mousePosition, updateMousePosition, containerRef, isMobile, isTouchDragging,
  }), [isTorchActive, mousePosition, updateMousePosition, isMobile, isTouchDragging]);
  const radius = isMobile ? 180 : 280;

  return <TorchContext.Provider value={value}>
    <div ref={containerRef} className={`relative w-full min-h-screen${isTorchActive ? " torch-touch-surface" : ""}`} style={{ position: "relative", zIndex: 0 }}>{children}</div>
    {isTorchActive && createPortal(<div aria-hidden="true" className="studio-torch-mask" style={{
      position: "fixed", inset: 0, pointerEvents: "none", zIndex: 200,
      background: uvMode
        ? `radial-gradient(circle ${radius}px at ${mousePosition.x}px ${mousePosition.y}px, #a557f514 0%, #773bc514 50%, #09071991 100%)`
        : `radial-gradient(circle ${radius}px at ${mousePosition.x}px ${mousePosition.y}px, transparent 0%, #0000000d 48%, #000000b8 100%)`,
    }} />, document.body)}
  </TorchContext.Provider>;
}

export { useIlluminated } from "./useElementIllumination";
