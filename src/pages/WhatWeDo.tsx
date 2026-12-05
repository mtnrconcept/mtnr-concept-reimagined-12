import { useEffect } from "react";
import { Zap, Users, FlaskConical, Flag } from "lucide-react";
import Footer from "@/components/Footer";
import { StudioLink, StudioPageIntro } from "@/components/StudioEditorial";
import UVText from "@/components/effects/UVText";

const services = [
  {
    icon: "/media/icon-recording.webp",
    title: "Enregistrement",
    tag: "Recording",
    desc: "Notre cabine traitée acoustiquement capture chaque nuance de ta voix ou instrument. Micro Neumann TLM 103, préamp Neve, monitoring précis.",
    features: [
      "Prise de son méticuleuse adaptée à ton style",
      "Support technique discret, on te laisse dans ta zone",
      "Sessions flexibles, pas de pression sur l'horloge",
      "Exports multiples pour travailler tes stems",
    ],
    uvHidden: "ENREGISTREMENT CRYPTÉ",
    uvColor: "#4FA9FF",
  },
  {
    icon: "/media/icon-mixing.webp",
    title: "Mixage",
    tag: "Analog",
    desc: "Ton son prend vie entre nos mains. On sculpte l'équilibre parfait, on creuse la stéréo, on injecte la chaleur analogique.",
    features: [
      "Balance précise de chaque élément",
      "Traitement dynamique pour un impact maximum",
      "Spatialisation immersive",
      "Coloration vintage ou clarté hyper-moderne",
    ],
    uvHidden: "MIXAGE SUBLIMINALE",
    uvColor: "#D2FF3F",
  },
  {
    icon: "/media/icon-mastering.webp",
    title: "Mastering",
    tag: "Finition",
    desc: "L'étape finale qui transcende ton mix. On optimise, on équilibre, on donne le volume et l'énergie nécessaires.",
    features: [
      "Loudness optimisé pour les plateformes de streaming",
      "Cohérence spectrale parfaite",
      "Équilibre tonal ciselé",
      "Conversion haute résolution",
    ],
    uvHidden: "NIVEAU ULTIME",
    uvColor: "#00FFBB",
  },
  {
    icon: "/media/icon-production.webp",
    title: "Production musicale",
    tag: "Beatmaking",
    desc: "On part de ton concept pour créer l'univers sonore qui t'appartient vraiment. Composition, arrangement, sound design.",
    features: [
      "Création d'instrumentales sur mesure",
      "Co-écriture de morceaux",
      "Direction artistique complète",
      "Développement de ton identité sonore",
    ],
    uvHidden: "CODES SOURCES",
    uvColor: "#D946EF",
  },
];

const values = [
  {
    title: "Authenticité",
    desc: "On défend l'honnêteté artistique avant tout. Pas de formules préfabriquées, chaque projet évolue selon sa propre nature.",
    icon: <Zap className="text-yellow-400 drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]" size={32} strokeWidth={1.5} />,
  },
  {
    title: "Communauté",
    desc: "Le studio est un hub créatif où les artistes se rencontrent, échangent et évoluent ensemble. On crée des ponts, pas des murs.",
    icon: <Users className="text-yellow-400 drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]" size={32} strokeWidth={1.5} />,
  },
  {
    title: "Expérimentation",
    desc: "Parfois faut casser les règles. On pousse les limites de la technique pour trouver des sonorités uniques.",
    icon: <FlaskConical className="text-yellow-400 drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]" size={32} strokeWidth={1.5} />,
  },
  {
    title: "Indépendance",
    desc: "Auto-produit, auto-géré. On garde le contrôle total sur notre processus pour garantir l'intégrité artistique.",
    icon: <Flag className="text-yellow-400 drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]" size={32} strokeWidth={1.5} />,
  },
];

export default function WhatWeDo() {
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, []);
  return <div className="studio-site studio-inner">
    <main id="main-content" tabIndex={-1}>
      <StudioPageIntro number="01" label="La Cave / Le studio" title="Le studio." image="/media/cave-spiral.webp">
        <UVText text="Un espace indépendant pour créer, enregistrer et finir un morceau, de la première prise à la sortie." hiddenText="MTNR - CODE SECRET" uvColor="#7E69AB" />
      </StudioPageIntro>
      <section className="studio-width studio-inner__body" aria-labelledby="studio-offers">
        <p className="studio-kicker"><span>02 /</span> Le signal</p>
        <h2 id="studio-offers" className="studio-subhead">Choisis ton point de départ.</h2>
        <div className="studio-details-grid">
          {services.map(({ icon, title, tag, desc, features, uvHidden, uvColor }, i) =>
            <article className="studio-panel studio-offer" key={title}>
              <div className="studio-offer__label"><span className="studio-kicker"><span>0{i + 1} /</span> {tag}</span><img src={icon} alt="" width="46" height="46" loading="lazy" decoding="async" /></div>
              <h3>{title}</h3>
              <UVText text={desc} hiddenText={uvHidden} uvColor={uvColor} className="studio-offer__description" />
              <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </article>
          )}
        </div>
      </section>
      <section className="studio-band" aria-labelledby="studio-values">
        <div className="studio-width studio-inner__body">
          <p className="studio-kicker"><span>03 /</span> Le manifeste</p>
          <h2 id="studio-values" className="studio-subhead">La façon MTNR.</h2>
          <div className="studio-service-grid">
            {values.map(({ title, desc, icon }) => <article className="studio-service" key={title}>{icon}<h3>{title}</h3><p>{desc}</p></article>)}
          </div>
        </div>
      </section>
      <section className="studio-finale">
        <div className="studio-width studio-finale__grid"><div><p className="studio-kicker">04 / On passe en cabine</p><h2>À toi le micro.</h2></div><StudioLink to="/book">Préparer une session</StudioLink></div>
      </section>
    </main>
    <Footer />
  </div>;
}
