import { useEffect, useState, type CSSProperties } from "react";
import { useTorch } from "./TorchContext";
import { useUVMode } from "./UVModeContext";
import { useUVReveal } from "./UVText";

interface UVDecryptMessageProps {
  message: string;
  className?: string;
  position: { x: number | string; y: number | string };
  fontSize?: string;
  color?: string;
  decryptSpeed?: number;
  fontFamily?: string;
  depth?: string;
  scrambleChars?: string;
}

function scramble(text: string, progress: number, characters: string) {
  return Array.from(text, (char, index) => index < progress || /\s/.test(char)
    ? char : characters[Math.floor(Math.random() * characters.length)] || char).join("");
}

export default function UVDecryptMessage({
  message, className = "", position, fontSize = "1rem", color = "#D2FF3F",
  decryptSpeed = 30, fontFamily = "monospace", depth = "0.3",
  scrambleChars = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`",
}: UVDecryptMessageProps) {
  const { isTorchActive, mousePosition } = useTorch();
  const { uvMode } = useUVMode();
  const active = isTorchActive && uvMode;
  const [isRevealing, setIsRevealing] = useState(false);
  const [decryptedText, setDecryptedText] = useState(() => scramble(message, 0, scrambleChars));
  const messageRef = useUVReveal<HTMLDivElement>(active, mousePosition, 200, {
    containOnMobile: true, onRevealChange: setIsRevealing,
  });
  const mask = "radial-gradient(circle 200px at var(--uv-x, -10000px) var(--uv-y, -10000px), #000 35%, transparent 100%)";

  useEffect(() => {
    if (!active || !isRevealing) {
      setDecryptedText(scramble(message, 0, scrambleChars));
      return;
    }
    let frame: number;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.floor((now - start) * Math.max(1, decryptSpeed) / 1000);
      setDecryptedText(scramble(message, progress, scrambleChars));
      if (progress < message.length) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [active, isRevealing, message, decryptSpeed, scrambleChars]);

  if (!active) return null;
  return <div ref={messageRef}
    className={`absolute pointer-events-none select-none decrypt-message uv-viewport-bound ${className}`}
    data-depth={depth}
    style={{
      left: typeof position.x === "number" ? `${position.x}%` : position.x,
      top: typeof position.y === "number" ? `${position.y}%` : position.y,
      visibility: "hidden", fontSize, color, fontFamily, "--uv-font-size": fontSize,
      letterSpacing: "0.05em", textShadow: `0 0 8px ${color}`,
      background: "transparent", maskImage: mask, WebkitMaskImage: mask, zIndex: 20,
    } as CSSProperties}>
    {decryptedText}
  </div>;
}
