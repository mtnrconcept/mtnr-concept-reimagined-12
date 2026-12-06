import { StudioSymbol } from "@/components/studio/StudioSymbol";
import { studioLogo } from "@/lib/studio-brand";

/** Layered record sleeve using perspective and transforms, without a WebGL runtime. */
export function VinylScene() {
  return <div className="depth-scene" data-depth-scene role="img" aria-label="Pochette MTNR Concept et vinyle en relief, inspirés de l’univers du studio">
    <div className="depth-scene__halo" aria-hidden="true" />
    <div className="depth-scene__orbit depth-scene__orbit--one" aria-hidden="true" /><div className="depth-scene__orbit depth-scene__orbit--two" aria-hidden="true" />
    <span className="depth-scene__cross depth-scene__cross--one" aria-hidden="true">+</span><span className="depth-scene__cross depth-scene__cross--two" aria-hidden="true">+</span>
    <div className="depth-scene__rig" aria-hidden="true">
      <div className="depth-vinyl"><div className="depth-vinyl__grooves" /><div className="depth-vinyl__label"><span>MTNR</span><small>CAVE SESSIONS</small><i /><b>FACE A / 33⅓</b></div></div>
      <div className="depth-sleeve"><div className="depth-sleeve__spine" /><div className="depth-sleeve__surface"><div className="depth-sleeve__top"><span>MTNR CONCEPT</span><span>VOL. 01 <StudioSymbol name="arrow-up-right" /></span></div><strong className="depth-sleeve__title">CAVE<br /><span>SESSIONS.</span></strong><div className="depth-sleeve__logo"><img src={studioLogo} alt="" width="500" height="500" {...{ fetchpriority: "high" }} /></div><div className="depth-sleeve__bottom"><span>RAW SOUND.<br />REAL PEOPLE.</span><span className="depth-sleeve__barcode" /><span>GVA<br />FR / CH</span></div></div></div>
      <div className="depth-scene__sticker">100%<br /><b>INDÉPENDANT</b><span>DEPUIS LA CAVE</span></div>
      <div className="depth-scene__ticket"><span className="depth-scene__ticket-cross"><StudioSymbol name="asterisk" /></span><span>LE SON SE VIT.<br /><b>IL NE SE LISSE PAS.</b></span></div>
    </div>
    <div className="depth-scene__caption" aria-hidden="true"><span>FACE A — L’ESPRIT MTNR</span><span><StudioSymbol name="arrow-left-right" /> FAIS BOUGER LA PERSPECTIVE</span></div>
  </div>;
}
