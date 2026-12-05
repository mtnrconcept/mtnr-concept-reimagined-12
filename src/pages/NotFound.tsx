import { useEffect } from "react";
import Footer from "@/components/Footer";
import { StudioLink, StudioPageIntro } from "@/components/StudioEditorial";

export default function NotFound() {
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, []);
  return <div className="studio-site studio-inner">
    <main id="main-content" tabIndex={-1} className="studio-404">
      <StudioPageIntro number="404" label="Signal introuvable" title="Hors fréquence." image="/media/cave-staircase.webp">
        <p>Cette page n’existe pas ou a changé d’adresse.</p>
        <div className="studio-actions"><StudioLink to="/">Retour à l’accueil</StudioLink><StudioLink to="/contact" variant="ghost">Nous contacter</StudioLink></div>
      </StudioPageIntro>
    </main>
    <Footer />
  </div>;
}
