import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { EditorialBreadcrumbs, EditorialCards } from "@/components/EditorialLinks";
import { StudioLink } from "@/components/StudioEditorial";
import { editorialPages } from "@/content/studio-pages";

export default function Guides() {
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, []);
  const guides = editorialPages.filter(page => page.category === "guide");
  return <div className="studio-site studio-inner editorial-page editorial-guides">
    <main id="main-content" tabIndex={-1}>
      <header className="editorial-hero studio-width"><EditorialBreadcrumbs path="/guides" /><p className="studio-kicker"><span>Les carnets de la Cave</span> / Ressources pour artistes</p><h1>Ton son.<br /><em>Les bons repères.</em></h1><p className="editorial-intro">Avant la cabine, entre deux versions ou à l’approche d’une sortie : des guides pour avancer avec une idée claire de la prochaine étape.</p></header>
      <section className="editorial-guide-grid studio-width" aria-label="Guides pratiques">{guides.map((guide, index) => <article className="editorial-guide-card" key={guide.path}>
        <div className="editorial-guide-card__art" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><div>{Array.from({ length: 17 }, (_, i) => <i key={i} style={{ height: `${18 + ((i * 31 + index * 19) % 70)}%` }} />)}</div><b>MTNR / NOTES DE STUDIO</b></div>
        <div className="editorial-guide-card__copy"><p className="studio-kicker">{guide.eyebrow}{guide.readingTime && ` / ${guide.readingTime}`}</p><h2><Link to={guide.path}>{guide.title}</Link></h2><p>{guide.description}</p><Link className="editorial-text-link" to={guide.path}>Lire le guide<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </article>)}</section>
      <section className="editorial-guide-note studio-width"><h2>Tu ne sais pas par où commencer ?</h2><p>Une première session se prépare avec une maquette et quelques références. Des pistes déjà enregistrées peuvent passer au mixage ; un mix validé peut ensuite être préparé pour sa diffusion. Chaque guide t’aide à situer ton projet.</p><div className="studio-actions"><StudioLink to="/faq" variant="ghost">Les questions fréquentes</StudioLink><StudioLink to="/contact" variant="text">Demander conseil au studio</StudioLink></div></section>
      <EditorialCards paths={["/enregistrement", "/mixage", "/mastering", "/production-musicale"]} label="Passer à la pratique" />
    </main><Footer />
  </div>;
}
