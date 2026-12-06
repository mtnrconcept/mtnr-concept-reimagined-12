import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Flashlight, Eye } from "lucide-react";
import { useTorch } from "./TorchContext";
import { useUVMode } from "./UVModeContext";

function hasVisitedArtists() {
  try { return localStorage.getItem("hasVisitedArtistsPage") === "true"; }
  catch { return false; }
}

export function recordArtistsVisit(pathname: string) {
  if (pathname !== "/artists") return;
  try { localStorage.setItem("hasVisitedArtistsPage", "true"); }
  catch { /* A blocked storage setting must not prevent the page from opening. */ }
}

export function TorchToggle() {
  const { pathname } = useLocation();
  const { isTorchActive, setIsTorchActive } = useTorch();
  const { uvMode, toggleUVMode } = useUVMode();
  const [uvUnlocked, setUVUnlocked] = useState(false);
  useEffect(() => {
    if (pathname === "/artists" || hasVisitedArtists()) setUVUnlocked(true);
  }, [pathname]);
  const uvAvailable = uvMode || uvUnlocked || pathname === "/artists";

  function toggleTorch() {
    if (uvMode) toggleUVMode();
    setIsTorchActive(uvMode || !isTorchActive);
  }

  function toggleUV() {
    setIsTorchActive(!uvMode);
    toggleUVMode();
  }

  return <div className="studio-effects" role="group" aria-label="Ambiance du studio">
    <span className="studio-effects__label" aria-hidden="true">AMBIANCE</span>
    <button type="button" onClick={toggleTorch}
      className={`studio-effects__button ${isTorchActive && !uvMode ? "is-active" : ""}`}
      aria-label="Activer/désactiver la lampe torche" aria-pressed={isTorchActive && !uvMode}
      title="Explorer la Cave à la lampe torche">
      <Flashlight size={17} aria-hidden="true" /><span>Lampe</span>
    </button>
    {uvAvailable && <button type="button" onClick={toggleUV}
      className={`studio-effects__button ${uvMode ? "is-active" : ""}`}
      aria-label="Activer/désactiver le mode UV" aria-pressed={uvMode}
      title="Révéler les secrets en UV">
      <Eye size={17} aria-hidden="true" /><span>UV</span>
    </button>}
  </div>;
}
