import { useId } from "react";
import { useTorch } from "./TorchContext";
import { useUVMode } from "./UVModeContext";
import { useUVReveal } from "./UVText";
import "@/styles/uv-paint-splash.css";

type UVPaintSplashProps = {
  className?: string;
  imageClassName?: string;
  eager?: boolean;
  sizes?: string;
};

const source = "/media/studio-paint-splash-1024.webp";
const sources = "/media/studio-paint-splash-640.webp 640w, /media/studio-paint-splash-1024.webp 1024w";
const beamMask = "radial-gradient(circle 220px at var(--uv-x, -10000px) var(--uv-y, -10000px), #000 38%, transparent 100%)";

/**
 * Keep the wrapper axis-aligned: a parent may translate for parallax, while
 * --paint-rotation and image animations move both copies inside the UV mask.
 * Both images mount together and share one cached source, keeping their
 * animation phases and silhouettes identical when the beam is switched on.
 */
export function UVPaintSplash({
  className = "", imageClassName = "", eager = false,
  sizes = "(max-width: 700px) 100vw, 55vw",
}: UVPaintSplashProps) {
  const { isTorchActive, mousePosition } = useTorch();
  const { uvMode } = useUVMode();
  const active = isTorchActive && uvMode;
  const revealRef = useUVReveal<HTMLDivElement>(active, mousePosition, 220);
  const filterId = `uv-paint-neon-${useId().replace(/:/g, "")}`;
  const imageProps = {
    src: source, srcSet: sources, sizes, width: 1024, height: 683,
    alt: "", loading: eager ? "eager" as const : "lazy" as const,
    decoding: "async" as const, draggable: false,
  };

  return <div className={`uv-paint-splash ${className}`.trim()} data-uv-paint-active={active} aria-hidden="true">
    <svg className="uv-paint-splash__filters" width="0" height="0" focusable="false" aria-hidden="true">
      <defs><filter id={filterId} colorInterpolationFilters="sRGB" x="-5%" y="-5%" width="110%" height="110%">
        {/* Preserve the original alpha and texture: blue shadows, green paint,
            cyan highlights. The palette does not depend on a page hue shift. */}
        <feColorMatrix type="matrix" values="0.05 0.02 0 0 0.015  0.3 0.6 0.1 0 0.18  -0.3 -0.25 0.5 0 0.9  0 0 0 1 0" />
      </filter></defs>
    </svg>
    <div className="uv-paint-splash__art uv-paint-splash__art--base">
      <img {...imageProps} className={`uv-paint-splash__image uv-paint-splash__base ${imageClassName}`.trim()} />
    </div>
    <div ref={revealRef} className="uv-paint-splash__reveal"
      style={{ visibility: "hidden", maskImage: beamMask, WebkitMaskImage: beamMask }}>
      <div className="uv-paint-splash__art">
        <img {...imageProps} className={`uv-paint-splash__image uv-paint-splash__neon ${imageClassName}`.trim()}
          style={{ filter: `url(#${filterId}) drop-shadow(0 0 3px #2bffc580) drop-shadow(0 0 10px #26c8ff55)` }} />
      </div>
    </div>
  </div>;
}
