import { type CSSProperties } from "react";
import { useTorch } from "./TorchContext";
import { useUVMode } from "./UVModeContext";
import { useUVReveal } from "./UVText";

interface UVHiddenMessageProps {
  message: string;
  color?: string;
  className?: string;
  fontSize?: string;
  offsetX?: number;
  offsetY?: number;
}

export default function UVHiddenMessage({
  message, color = "#D2FF3F", className = "", fontSize = "1rem", offsetX = 0, offsetY = 0,
}: UVHiddenMessageProps) {
  const { isTorchActive, mousePosition } = useTorch();
  const { uvMode } = useUVMode();
  const active = isTorchActive && uvMode;
  const messageRef = useUVReveal<HTMLDivElement>(active, mousePosition, 180, { containOnMobile: true });
  const mask = "radial-gradient(circle 180px at var(--uv-x, -10000px) var(--uv-y, -10000px), #000 35%, transparent 100%)";

  if (!active) return null;
  return <div ref={messageRef} className={`studio-uv-message uv-viewport-bound pointer-events-none select-none z-20 ${className}`}
    style={{
      position: "absolute", visibility: "hidden", color, fontSize,
      transform: `translate(${offsetX}px, ${offsetY}px)`, textShadow: `0 0 8px ${color}`,
      "--uv-font-size": fontSize,
      letterSpacing: "0.07em", fontWeight: "bold", background: "transparent",
      maskImage: mask, WebkitMaskImage: mask,
    } as CSSProperties}>
    {message}
  </div>;
}
