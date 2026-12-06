import { Pause, Play } from "lucide-react";
import { StudioLink } from "@/components/StudioEditorial";
import { StudioSymbol } from "@/components/studio/StudioSymbol";
import { EditorialUVNote } from "./EditorialUVNote";
import { UVPaintSplash } from "@/components/effects/UVPaintSplash";

export function EditorialMotionControl({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return <button className="editorial-motion-toggle" type="button" onClick={onToggle}
    aria-pressed={paused} aria-label={paused ? "Reprendre les animations" : "Mettre les animations en pause"} data-torch-drag-ignore>
    {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
    <span>{paused ? "Reprendre" : "Animations"}</span>
  </button>;
}

export function EditorialPaint({ className = "", eager = false, depth = "-0.1" }: { className?: string; eager?: boolean; depth?: string }) {
  return <div className={`editorial-paint ${className}`} data-parallax={depth} data-ambient aria-hidden="true">
    <UVPaintSplash eager={eager} sizes="(max-width: 700px) 100vw, 50vw" />
  </div>;
}

/** The shell stays still so the UV clue uses viewport coordinates, even while its artwork moves. */
export function EditorialHeroFoot({ path, guide = false }: { path: string; guide?: boolean }) {
  return <div className="editorial-hero-foot">
    <div className="editorial-hero-foot__signal" data-ambient aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
    <p>{guide ? "LES CARNETS DE LA CAVE" : "GENÈVE / INDÉPENDANT PAR NATURE"}<span>{guide ? "Des repères. Ta liberté." : "Une intention. Ta signature."}</span></p>
    <EditorialUVNote path={path} placement="hero" />
  </div>;
}

export function EditorialInterlude({ path, guide = false }: { path: string; guide?: boolean }) {
  return <div className="editorial-interlude">
    <div className="editorial-interlude__backdrop" aria-hidden="true"><EditorialPaint depth="0.08" />
      <div className="editorial-interlude__rings" data-parallax="-0.12"><span /><span /><span /></div>
    </div>
    <div className="editorial-interlude__content" data-reveal><p className="studio-kicker">À MÊME LA MATIÈRE</p>
      <p className="editorial-interlude__statement">{guide ? <>Comprendre.<br /><em>Puis oser.</em></> : <>Du grain.<br /><em>Du caractère.</em></>}</p>
      <span className="editorial-interlude__symbol" aria-hidden="true" data-parallax="0.1"><StudioSymbol name="asterisk" /></span>
    </div>
    <EditorialUVNote path={path} placement="margin" />
  </div>;
}

export function EditorialFinale({ path }: { path: string }) {
  return <section className="editorial-cta" aria-labelledby="editorial-next-title">
    <div className="editorial-cta__backdrop" aria-hidden="true"><EditorialPaint depth="-0.12" />
      <div className="editorial-cta__orbit" data-parallax="0.12"><StudioSymbol name="asterisk" /></div>
    </div>
    <div className="studio-width editorial-cta__layout">
      <div data-reveal><p className="studio-kicker">La suite s’écrit ensemble</p><h2 id="editorial-next-title">De la lecture<br />à la <em>première prise.</em></h2><p>Un morceau, une maquette ou une idée : raconte-nous où tu veux aller.</p></div>
      <div className="editorial-cta__action" data-reveal><span className="editorial-cta__serial" aria-hidden="true">MTNR / NEXT TAKE <StudioSymbol name="arrow-up-right" /></span><div className="studio-actions"><StudioLink to="/book">Préparer ma session</StudioLink><StudioLink to="/contact" variant="ghost">Une question au studio</StudioLink></div></div>
    </div>
    <div className="studio-width editorial-cta__baseline"><span>ENREGISTRÉ SOUS TERRE.<br />PENSÉ POUR SORTIR.</span><EditorialUVNote path={path} placement="footer" /></div>
  </section>;
}
