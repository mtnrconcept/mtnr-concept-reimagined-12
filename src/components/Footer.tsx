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
      <div className="studio-footer__end">© {new Date().getFullYear()} MTNR Concept <span>Enregistré sous terre. Pensé pour sortir.</span></div>
    </div>
  </footer>;
}
