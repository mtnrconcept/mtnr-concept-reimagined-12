import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useNavigation } from "./effects/NavigationContext";
import { StudioLink } from "./StudioEditorial";
import { studioLogo, studioNav } from "@/lib/studio-brand";

export default function Navbar() {
  const { pathname } = useLocation();
  const { triggerVideoTransition } = useNavigation();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);
  return <>
    <a href="#main-content" className="studio-skip">Aller au contenu</a>
    <header className="studio-nav">
      <div className="studio-width studio-nav__row">
        <Link to="/" aria-label="MTNR Studio, accueil" className="studio-brand" onClick={() => setMenuOpen(false)}>
          <img src={studioLogo} className="studio-brand__logo" alt="" width="500" height="500" />
          <span className="studio-brand__mark">MTNR<span>.</span></span>
          <span className="studio-brand__caption">CAVE STUDIO<br />GENÈVE / FRANCE</span>
        </Link>
        <nav id="studio-menu" aria-label="Navigation principale" className={`studio-nav__links ${menuOpen ? "is-open" : ""}`}>
          <ul>
            {studioNav.map(({ name, path }, index) => <li key={path}>
              <Link to={path} aria-current={pathname === path ? "page" : undefined} onClick={event => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                setMenuOpen(false);
                if (pathname !== path && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) triggerVideoTransition(path);
              }}>
                <span className="studio-nav__mobile-number" aria-hidden="true">0{index + 1}.</span>{name}
              </Link>
            </li>)}
          </ul>
          <div className="studio-nav__mobile-book"><StudioLink to="/book" onClick={() => setMenuOpen(false)}>Réserver une session</StudioLink></div>
        </nav>
        <div className="studio-nav__desktop-book"><StudioLink to="/book">Réserver</StudioLink></div>
        <button ref={toggle} type="button" aria-expanded={menuOpen} aria-controls="studio-menu" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} className="studio-nav__toggle" onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  </>;
}
