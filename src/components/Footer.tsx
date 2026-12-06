import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { StudioLink } from "./StudioEditorial";
import { studioEmail, studioLogo, studioNav } from "@/lib/studio-brand";

export default function Footer() {
  return <footer className="studio-footer">
    <div className="studio-width">
      <div className="studio-footer__top">
        <div>
          <p className="studio-kicker"><span>●</span> La Cave / Genève–France</p>
          <Link to="/" aria-label="MTNR Studio, accueil" className="studio-footer__wordmark"><img src={studioLogo} srcSet="/media/mtnr-logo-160.webp 160w, /media/mtnr-logo.webp 500w" sizes="80px" alt="" width="500" height="500" loading="lazy" decoding="async" /><span>MTNR<b>.</b></span></Link>
          <p>Un studio indépendant. Un collectif. Du son sans vernis.</p>
        </div>
        <div className="studio-footer__links">
          <nav aria-label="Plan du site"><h2>Explorer</h2><ul>
            {studioNav.map(({ name, path }) => <li key={path}><Link to={path}>{name}</Link></li>)}
          </ul></nav>
          <div><h2>Sessions & collaborations</h2><a className="studio-footer__email" href={`mailto:${studioEmail}`}>{studioEmail} <ArrowUpRight size={14} aria-hidden="true" /></a><StudioLink to="/book" variant="ghost">Préparer une session</StudioLink></div>
        </div>
      </div>
      <div className="studio-footer__directory">
        <nav aria-label="Les prestations"><h2>Faire avancer ton son</h2><ul>
          <li><Link to="/enregistrement">Enregistrement en studio à Genève</Link></li>
          <li><Link to="/mixage">Mixage audio</Link></li>
          <li><Link to="/mastering">Mastering single et EP</Link></li>
          <li><Link to="/production-musicale">Production musicale</Link></li>
        </ul></nav>
        <nav aria-label="Les guides pratiques"><h2>Préparer ton projet</h2><ul>
          <li><Link to="/guides/preparer-session-enregistrement">Ta première session</Link></li>
          <li><Link to="/guides/exporter-pistes-mixage">Exporter tes pistes</Link></li>
          <li><Link to="/guides/difference-mixage-mastering">Mixage ou mastering ?</Link></li>
          <li><Link to="/guides/preparer-sortie-single-ep">Préparer une sortie</Link></li>
        </ul></nav>
        <nav aria-label="Informations sur le studio"><h2>Entrer dans la Cave</h2><ul>
          <li><Link to="/a-propos">L’esprit MTNR</Link></li>
          <li><Link to="/tarifs-studio">Tarifs et forfaits</Link></li>
          <li><Link to="/faq">Questions fréquentes</Link></li>
          <li><Link to="/contact">Genève · Accès sur rendez-vous</Link></li>
        </ul></nav>
      </div>
      <div className="studio-footer__end">© {new Date().getFullYear()} MTNR Concept <span>Enregistré sous terre. Pensé pour sortir.</span></div>
    </div>
  </footer>;
}
