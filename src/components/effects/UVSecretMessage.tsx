import { type CSSProperties } from "react";
import { useTorch } from "./TorchContext";
import { useUVMode } from "./UVModeContext";
import { useUVReveal } from "./UVText";

interface UVSecretMessageProps {
  message: string;
  className?: string;
  position: { x: number | string; y: number | string };
  depth?: string;
  color?: string;
  size?: string;
  rotation?: number;
}

export default function UVSecretMessage({
  message, className = "", position, depth = "0.2", color = "#D2FF3F", size = "1.5rem", rotation = 0,
}: UVSecretMessageProps) {
  const { isTorchActive, mousePosition } = useTorch();
  const { uvMode } = useUVMode();
  const active = isTorchActive && uvMode;
  const messageRef = useUVReveal<HTMLDivElement>(active, mousePosition, 200, { containOnMobile: true });
  const mask = "radial-gradient(circle 200px at var(--uv-x, -10000px) var(--uv-y, -10000px), #000 35%, transparent 100%)";

  if (!active) return null;
  return <div ref={messageRef} className={`uv-secret-message uv-viewport-bound pointer-events-none select-none z-20 ${className}`}
    data-depth={depth}
    style={{
      position: "absolute",
      left: typeof position.x === "number" ? `${position.x}%` : position.x,
      top: typeof position.y === "number" ? `${position.y}%` : position.y,
      transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
      visibility: "hidden", color, fontSize: size, "--uv-font-size": size, whiteSpace: "nowrap",
      letterSpacing: "0.07em", fontWeight: "bold", textShadow: `0 0 8px ${color}`,
      background: "transparent", maskImage: mask, WebkitMaskImage: mask,
    } as CSSProperties}>
    {message}
  </div>;
}
