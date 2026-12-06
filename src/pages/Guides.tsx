import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { EditorialBreadcrumbs, EditorialCards } from "@/components/EditorialLinks";
import { StudioLink } from "@/components/StudioEditorial";
import { editorialPages } from "@/content/studio-pages";
import { EditorialScene } from "@/components/editorial/EditorialScene";
import { EditorialFinale, EditorialHeroFoot, EditorialInterlude, EditorialMotionControl, EditorialPaint } from "@/components/editorial/EditorialAtmosphere";
import { StudioSymbol } from "@/components/studio/StudioSymbol";
import { useStudioMotion } from "@/hooks/useStudioMotion";
import { useAmbientMotion } from "@/hooks/useAmbientMotion";

export default function Guides() {
  const [paused, setPaused] = useState(false);
  const ambientRef = useAmbientMotion<HTMLDivElement>({ paused });
  const motionRef = useStudioMotion<HTMLDivElement>({ paused, mobileParallax: true });
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, []);
  const guides = editorialPages.filter(page => page.category === "guide");
  return <div ref={ambientRef} className="studio-site studio-inner editorial-page editorial-guides" data-editorial-path="/guides" data-effects-paused={paused}>
    <div ref={motionRef}>
    <main id="main-content" tabIndex={-1}>
      <header className="editorial-hero">
        <div className="editorial-hero__backdrop" aria-hidden="true"><EditorialPaint className="editorial-paint--hero" eager /><span className="editorial-hero__grid" /></div>
        <div className="studio-width"><div className="editorial-hero__topline"><EditorialBreadcrumbs path="/guides" /><EditorialMotionControl paused={paused} onToggle={() => setPaused(value => !value)} /></div>
        <div className="editorial-hero__layout"><div className="editorial-hero__copy"><p className="studio-kicker"><span>Les carnets de la Cave</span> / Ressources pour artistes</p><h1>Ton son.<br /><em>Les bons repères.</em></h1><p className="editorial-intro">Avant la cabine, entre deux versions ou à l’approche d’une sortie : des guides pour avancer avec une idée claire de la prochaine étape.</p><a className="editorial-text-link" href="#guides-pratiques">Ouvrir les carnets<ArrowUpRight size={17} aria-hidden="true" /></a></div><div className="editorial-hero__art"><EditorialScene path="/guides" /><div className="editorial-art-caption"><span>UNE PAGE. UNE NOUVELLE PISTE.</span><span>VOL. 01—04</span></div></div></div>
        <EditorialHeroFoot path="/guides" guide /></div>
      </header>
      <section id="guides-pratiques" className="editorial-guide-grid studio-width" aria-label="Guides pratiques">{guides.map((guide, index) => <article className="editorial-guide-card" key={guide.path} data-reveal><div className="editorial-guide-card__surface" data-tilt>
        <div className="editorial-guide-card__art" data-ambient aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><div>{Array.from({ length: 17 }, (_, i) => <i key={i} style={{ height: `${18 + ((i * 31 + index * 19) % 70)}%`, "--wave-delay": `${i * -0.19}s` } as CSSProperties} />)}</div><b>MTNR / NOTES DE STUDIO</b><i className="editorial-guide-card__stamp"><StudioSymbol name="asterisk" /></i></div>
        <div className="editorial-guide-card__copy"><p className="studio-kicker">{guide.eyebrow}{guide.readingTime && ` / ${guide.readingTime}`}</p><h2><Link to={guide.path}>{guide.title}</Link></h2><p>{guide.description}</p><Link className="editorial-text-link" to={guide.path}>Lire le guide<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </div></article>)}</section>
      <div className="studio-width editorial-guide-interlude"><EditorialInterlude path="/guides" guide /></div>
      <section className="editorial-guide-note studio-width" data-reveal><h2>Tu ne sais pas par où commencer ?</h2><p>Une première session se prépare avec une maquette et quelques références. Des pistes déjà enregistrées peuvent passer au mixage ; un mix validé peut ensuite être préparé pour sa diffusion. Chaque guide t’aide à situer ton projet.</p><div className="studio-actions"><StudioLink to="/faq" variant="ghost">Les questions fréquentes</StudioLink><StudioLink to="/contact" variant="text">Demander conseil au studio</StudioLink></div></section>
      <EditorialCards paths={["/enregistrement", "/mixage", "/mastering", "/production-musicale"]} label="Passer à la pratique" />
      <EditorialFinale path="/guides" />
    </main></div><Footer />
  </div>;
}
