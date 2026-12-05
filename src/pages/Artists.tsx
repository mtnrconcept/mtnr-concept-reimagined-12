import { StudioSymbol } from "@/components/studio/StudioSymbol";
import { useEffect } from "react";
import { ArrowDownRight } from "lucide-react";
import Footer from "@/components/Footer";
import { StudioLink } from "@/components/StudioEditorial";
import ArtistCarousel from "@/components/ArtistCarousel";
import UVText from "@/components/effects/UVText";
import TVVideoPlayer from "@/components/video/TVVideoPlayer";
import { useTorch } from "@/components/effects/TorchContext";
import { useUVMode } from "@/components/effects/UVModeContext";

export default function Artists() {
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, []);
  const { isTorchActive, isTouchDragging } = useTorch();
  const { uvMode } = useUVMode();

  return <div className="studio-site studio-inner studio-artists">
    <main id="main-content" tabIndex={-1}>
      <header className="artists-intro studio-width">
        <div className="artists-intro__eyebrow"><p className="studio-kicker"><span>02 /</span> La Cave / Artistes</p><span>QUATRE VOIX. UNE MÊME ONDE.</span></div>
        <h1>Les voix de <em>la Cave.</em><span aria-hidden="true"><StudioSymbol name="arrow-up-right" /></span></h1>
        <div className="artists-intro__bottom">
          <UVText text="Des univers qui se croisent. Une liberté qui s’entend. Fais tourner le collectif."
            hiddenText="MTNR — L’ÉLITE DE L’UNDERGROUND — NOUS SOMMES LES FANTÔMES DE LA SCÈNE" uvColor="#9b87f5" />
          <a href="#artist-films">Voir les clips <ArrowDownRight size={17} aria-hidden="true" /></a>
        </div>
      </header>
      <ArtistCarousel torchActive={isTorchActive} uvMode={uvMode} torchDragging={isTouchDragging} />
      <div className="studio-width artists-films" id="artist-films">
        <section aria-labelledby="studio-screen-title">
          <div className="artists-films__heading"><div><p className="studio-kicker"><span>02 /</span> La vidéothèque</p><h2 id="studio-screen-title" className="studio-subhead">Le son prend vie.</h2></div><span>IMAGES BRUTES / VOLUME LIBRE <ArrowDownRight size={24} aria-hidden="true" /></span></div>
          <TVVideoPlayer />
        </section>
        <div className="artists-films__contact"><p>Une idée, un featuring, une session ?</p><StudioLink to="/contact" variant="ghost">Contacter le studio</StudioLink></div>
      </div>
    </main>
    <Footer />
  </div>;
}
