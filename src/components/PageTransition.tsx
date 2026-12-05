import { type ReactNode, useEffect, useRef } from "react";

/** A short compositor-only fade. It never hides the initial render or delays routing. */
export default function PageTransition({ children, keyId }: { children: ReactNode; keyId: string }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const previousPath = useRef(keyId);

  useEffect(() => {
    if (previousPath.current === keyId) return;
    previousPath.current = keyId;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = contentRef.current?.animate?.([{ opacity: 0.65 }, { opacity: 1 }], {
      duration: 180,
      easing: "ease-out",
    });
    return () => animation?.cancel();
  }, [keyId]);

  return <div ref={contentRef} className="page-content-wrapper">{children}</div>;
}
