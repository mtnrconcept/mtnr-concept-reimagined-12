type StudioSymbolName = "asterisk" | "arrow-up-right" | "arrow-down-right" | "arrow-left-right";

const symbolPaths: Record<StudioSymbolName, string> = {
  asterisk: "M16 2v28M2 16h28M6.1 6.1l19.8 19.8M25.9 6.1 6.1 25.9",
  "arrow-up-right": "M6 26 26 6M6 6h20v20",
  "arrow-down-right": "M6 6 26 26M6 26h20V6",
  "arrow-left-right": "M3 16h26M10 9l-7 7 7 7M22 9l7 7-7 7",
};

/** Path-only artwork keeps decorative symbols independent of system emoji fonts. */
export function StudioSymbol({ name, className = "" }: { name: StudioSymbolName; className?: string }) {
  return <svg
    className={`studio-symbol ${className}`.trim()}
    data-studio-symbol={name}
    viewBox="0 0 32 32"
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    strokeWidth={name === "asterisk" ? 3.5 : 2.5}
    strokeLinecap="square"
    strokeLinejoin="miter"
    aria-hidden="true"
    focusable="false"
  ><path d={symbolPaths[name]} /></svg>;
}
