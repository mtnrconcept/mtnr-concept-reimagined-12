import { type CSSProperties } from "react";
import { useTorch } from "./TorchContext";
import { useUVMode } from "./UVModeContext";
import { useUVReveal } from "./UVText";

interface UVHiddenCodeProps {
  code: string;
  className?: string;
  position: { x: string | number; y: string | number };
  rotation?: number;
  fontSize?: string;
  color?: string;
  fontFamily?: string;
  depth?: string;
}

export default function UVHiddenCode({
  code, className = "", position, rotation = 0, fontSize = "1rem",
  color = "#D2FF3F", fontFamily = "monospace", depth = "0.25",
}: UVHiddenCodeProps) {
  const { isTorchActive, mousePosition } = useTorch();
  const { uvMode } = useUVMode();
  const active = isTorchActive && uvMode;
  const codeRef = useUVReveal<HTMLDivElement>(active, mousePosition, 180, { containOnMobile: true });
  const mask = "radial-gradient(circle 180px at var(--uv-x, -10000px) var(--uv-y, -10000px), #000 35%, transparent 100%)";

  if (!active) return null;
  return <div ref={codeRef}
    className={`absolute pointer-events-none select-none uv-hidden-code uv-viewport-bound ${className}`}
    data-depth={depth}
    style={{
      left: typeof position.x === "number" ? `${position.x}%` : position.x,
      top: typeof position.y === "number" ? `${position.y}%` : position.y,
      transform: `rotate(${rotation}deg)`, visibility: "hidden", zIndex: 20,
      color, fontSize, fontFamily, "--uv-font-size": fontSize,
      textShadow: `0 0 8px ${color}`, background: "transparent",
      maskImage: mask, WebkitMaskImage: mask,
    } as CSSProperties}>
    <pre className="studio-uv-code-copy">{code}</pre>
  </div>;
}
