import { useEffect } from "react";
import Footer from "@/components/Footer";
import { StudioLink, StudioPageIntro } from "@/components/StudioEditorial";
import UVText from "@/components/effects/UVText";
import TVVideoPlayer from "@/components/video/TVVideoPlayer";
import { useTorch } from "@/components/effects/TorchContext";
import { useUVMode } from "@/components/effects/UVModeContext";
import ElectricText from "@/components/effects/ElectricText";
import FlickeringNeonText from "@/components/effects/FlickeringNeonText";

const artists = [
  {
    name: "U.D Sensei",
    img: "/media/artist-sensei.webp",
    desc: "Producteur maudit, MC, boss du son MTNR. Beat sale, vision claire.",
    secretCode: "FANTOME-1"
  },
  {
    name: "Mairo",
    displayName: "Hidden Code",
    img: "/media/artist-mairo.webp",
    descWithTorch: "Trouve le code secret en enclenchant la lampe UV.",
    descWithoutTorch: "Producteur de talent, artiste aux multiples casquettes, pas là pour rigoler.",
    secretCode: "FANTOME-2"
  },
  {
    name: "Nevzed",
    img: "/media/artist-nevzed.webp",
    desc: "Rappeur, groove noir, punchlines crasses, flow toujours under.",
    secretCode: "FANTOME-3"
  },
  {
    name: "Aray",
    img: "/media/artist-aray.webp",
    desc: "L'ombre du mic, plume acide, chronique la ruelle.",
    secretCode: "FANTOME-4"
  }
];

export default function Artists() {
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, []);
  const { isTorchActive } = useTorch();
  const { uvMode } = useUVMode();

  return <div className="studio-site studio-inner">
    <main id="main-content" tabIndex={-1}>
      <StudioPageIntro number="02" label="La Cave / Artistes" title="Les voix de la Cave." image="/media/cave-staircase.webp">
        <UVText text="Un collectif, des styles qui se croisent et une même envie : garder le son brut." hiddenText="MTNR - L’ÉLITE DE L’UNDERGROUND - NOUS SOMMES LES FANTÔMES DE LA SCÈNE" uvColor="#9b87f5" />
      </StudioPageIntro>
      <div className="studio-width studio-inner__body">
        <section aria-labelledby="studio-artist-crew">
          <p className="studio-kicker"><span>01 /</span> Le collectif</p><h2 id="studio-artist-crew" className="studio-subhead">Quatre voix.</h2>
          <div className="studio-artist-list">
            {artists.map((a, index) => {
              const isHidden = index === 1 && isTorchActive && !uvMode;
              const name = isHidden ? a.displayName || a.name : a.name;
              const bio = index === 1 ? (isTorchActive ? a.descWithTorch : a.descWithoutTorch) : a.desc;
              return <article key={a.name} className="studio-artist-card">
                <img
                  src={isHidden ? "/media/artist-anonymous.webp" : a.img}
                  srcSet={isHidden
                    ? "/media/artist-anonymous-360.webp 360w, /media/artist-anonymous.webp 623w"
                    : `${a.img.replace(".webp", "-360.webp")} 360w, ${a.img} 720w`}
                  sizes="(max-width: 575px) 42vw, (max-width: 1400px) 24vw, 324px"
                  alt="" width="480" height="480" loading="lazy" decoding="async"
                />
                <div className="studio-artist-card__text">
                  <p className="studio-kicker"><span>MTNR / 0{index + 1}</span></p>
                  <h3>{isHidden ? <ElectricText text={name} color="#D2FF3F" intensity="high" size="lg" /> : name}</h3>
                  {isHidden
                    ? <FlickeringNeonText text={a.descWithTorch} color="#D946EF" intensity="low" fontSize=".875rem" />
                    : <UVText text={bio} hiddenText={`CODE SECRET: ${a.secretCode} • ACCÈS NIVEAU OMEGA • ARCHIVES CONFIDENTIELLES`} uvColor="#D946EF" textSize="text-sm" opacity={0.01} />}
                </div>
              </article>;
            })}
          </div>
        </section>
        <section className="studio-artist-screen" aria-labelledby="studio-screen-title">
          <p className="studio-kicker"><span>02 /</span> La vidéothèque</p><h2 id="studio-screen-title" className="studio-subhead">À l’écran.</h2>
          <TVVideoPlayer />
        </section>
        <StudioLink to="/contact" variant="ghost">Contacter le studio</StudioLink>
      </div>
    </main>
    <Footer />
  </div>;
}
