import { StudioSymbol } from "@/components/studio/StudioSymbol";
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowDown, AudioLines, Flag, FlaskConical, Mic2, Music2, Pause, Play, SlidersHorizontal, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { StudioLink } from "@/components/StudioEditorial";
import { StudioConsole } from "@/components/studio/StudioConsole";
import UVText from "@/components/effects/UVText";
import { useStudioMotion } from "@/hooks/useStudioMotion";
import { useAmbientMotion } from "@/hooks/useAmbientMotion";
import "@/styles/studio-lab.css";

const services = [
  {
    id: "recording", path: "/enregistrement", title: "Enregistrement", tag: "La prise", short: "REC", Icon: Mic2, accent: "#e5f04a",
    desc: "Notre cabine traitée acoustiquement capture chaque nuance de ta voix ou instrument. Micro Neumann TLM 103, préamp Neve, monitoring précis.",
    features: ["Prise de son méticuleuse adaptée à ton style", "Support technique discret, on te laisse dans ta zone", "Sessions flexibles, pas de pression sur l’horloge", "Exports multiples pour travailler tes stems"],
    uvHidden: "ENREGISTREMENT CRYPTÉ", uvColor: "#4FA9FF",
  },
  {
    id: "mixing", path: "/mixage", title: "Mixage", tag: "La matière", short: "MIX", Icon: SlidersHorizontal, accent: "#8fe6d1",
    desc: "Ton son prend vie entre nos mains. On sculpte l’équilibre, on creuse la stéréo, on injecte la chaleur analogique.",
    features: ["Balance précise de chaque élément", "Traitement dynamique pour un impact maximum", "Spatialisation immersive", "Coloration vintage ou clarté hyper-moderne"],
    uvHidden: "MIXAGE SUBLIMINAL", uvColor: "#D2FF3F",
  },
  {
    id: "mastering", path: "/mastering", title: "Mastering", tag: "Le dernier détail", short: "MASTER", Icon: AudioLines, accent: "#efe9cf",
    desc: "L’étape finale qui donne toute sa dimension à ton mix. On optimise, on équilibre, on lui donne le volume et l’énergie nécessaires.",
    features: ["Loudness optimisé pour les plateformes de streaming", "Cohérence spectrale", "Équilibre tonal ciselé", "Conversion haute résolution"],
    uvHidden: "NIVEAU ULTIME", uvColor: "#00FFBB",
  },
  {
    id: "production", path: "/production-musicale", title: "Production musicale", tag: "La création", short: "PROD", Icon: Music2, accent: "#efa778",
    desc: "On part de ton concept pour créer l’univers sonore qui t’appartient. Composition, arrangement, sound design : on donne forme à tes idées.",
    features: ["Création d’instrumentales sur mesure", "Co-écriture de morceaux", "Direction artistique complète", "Développement de ton identité sonore"],
    uvHidden: "CODES SOURCES", uvColor: "#D946EF",
  },
] as const;

const values = [
  { title: "Authenticité", desc: "L’honnêteté artistique avant tout. Chaque projet évolue selon sa propre nature, avec son grain, ses nuances et sa personnalité.", Icon: Zap },
  { title: "Communauté", desc: "Des artistes qui se rencontrent, échangent et évoluent ensemble. On crée des ponts et on fait circuler les idées.", Icon: Users },
  { title: "Expérimentation", desc: "Parfois, il faut casser les règles. On pousse les limites de la technique pour trouver des sonorités singulières.", Icon: FlaskConical },
  { title: "Indépendance", desc: "Autoproduit, autogéré. On garde la main sur notre processus et la liberté de défendre chaque identité artistique.", Icon: Flag },
] as const;

function PaintSplash({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  return <img className={`lab-paint__image ${className}`} src="/media/studio-paint-splash-1024.webp"
    srcSet="/media/studio-paint-splash-640.webp 640w, /media/studio-paint-splash-1024.webp 1024w"
    sizes="(max-width: 600px) 100vw, 55vw" width="1024" height="683" alt="" aria-hidden="true"
    loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />;
}

export default function WhatWeDo() {
  const [paused, setPaused] = useState(false);
  const ambientRef = useAmbientMotion<HTMLDivElement>({ paused });
  const motionRef = useStudioMotion<HTMLDivElement>();
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.closest("[data-reveal]")?.classList.add("is-revealed");
      target.scrollIntoView({ block: "start", behavior: "instant" });
    } else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return <div ref={ambientRef} className="studio-site studio-inner lab-page">
    <div ref={motionRef}>
      <main id="main-content" tabIndex={-1}>
        <header className="lab-hero">
          <div className="lab-hero__grid" aria-hidden="true" />
          <div className="studio-width">
            <div className="lab-hero__topline">
              <p className="studio-kicker"><span>01 /</span> La Cave / Le studio</p>
              <span className="lab-hero__coordinates">INDÉPENDANT PAR NATURE. <b><StudioSymbol name="arrow-down-right" /></b></span>
              <button className="lab-motion-toggle" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Reprendre les animations" : "Mettre les animations en pause"}>
                {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}<span>{paused ? "Reprendre" : "Animations"}</span>
              </button>
            </div>
            <div className="lab-hero__layout">
              <div className="lab-hero__copy">
                <div className="lab-small-label"><i /> Du caractère dans chaque fréquence.</div>
                <h1>Le son<br /><span className="lab-outline">prend</span><br /><span className="lab-neon" data-ambient>corps.<span className="lab-neon__glow" aria-hidden="true">corps.</span></span></h1>
                <div className="lab-hero__lede"><UVText text="De la première prise au dernier détail. Un studio indépendant pour donner du relief à ton son." hiddenText="MTNR — LE SIGNAL VIENT DE SOUS TERRE" uvColor="#8fe6d1" /></div>
                <div className="studio-actions"><StudioLink to="/book">Préparer une session</StudioLink><a className="lab-inline-link" href="#studio-prestations">Nos prestations <ArrowDown size={17} aria-hidden="true" /></a></div>
              </div>
              <div className="lab-hero__art">
                <div className="lab-paint lab-paint--hero" data-parallax="-0.12" data-ambient aria-hidden="true"><PaintSplash eager /></div>
                <span className="lab-hero__orbit lab-hero__orbit--one" aria-hidden="true" /><span className="lab-hero__orbit lab-hero__orbit--two" aria-hidden="true" />
                <StudioConsole />
                <div className="lab-hero__stamp" data-parallax="0.16" aria-hidden="true"><span>LA CAVE / MTNR</span><strong>Du son.<br />Vivant.</strong><i><StudioSymbol name="asterisk" /></i></div>
              </div>
            </div>
            <div className="lab-hero__bottom"><span>GENÈVE <StudioSymbol name="arrow-left-right" /> FRANCE</span><span>UNE IDÉE. UNE PRISE. TA SIGNATURE.</span><a href="#studio-prestations">Explore le studio <ArrowDown size={14} aria-hidden="true" /></a></div>
          </div>
        </header>

        <nav className="lab-chain" aria-label="Les prestations du studio"><div className="studio-width">
          {services.map(({ id, title, short }, i) => <a key={id} href={`#studio-${id}`}><span>0{i + 1}</span><strong>{short}</strong><span className="lab-chain__title">{title}</span><ArrowDown size={17} aria-hidden="true" /></a>)}
        </div></nav>

        <section className="lab-services studio-width" id="studio-prestations" aria-labelledby="studio-offers">
          <div className="lab-section-heading" data-reveal><div><p className="studio-kicker"><span>02 /</span> La chaîne du son</p><h2 id="studio-offers">De l’idée<br />à <em>l’impact.</em></h2></div><p>Quatre façons d’avancer.<br />Un accompagnement à la mesure de ton projet.</p></div>
          <div className="lab-services__grid">
            {services.map(({ id, path, title, tag, short, Icon, accent, desc, features, uvHidden, uvColor }, i) => <article key={id} className="lab-service" id={`studio-${id}`} data-reveal style={{ "--service-accent": accent } as CSSProperties}>
              <div className="lab-service__plate" data-tilt>
                <div className="lab-service__shell" aria-hidden="true"><span className="lab-service__shell-line" /><span className="lab-service__serial">MTNR / SIGNAL 0{i + 1}</span><div className="lab-service__icon"><Icon size={40} strokeWidth={1.2} /></div><div className="lab-service__wave">{[18,35,52,28,68,90,50,75,100,60,36,72,48,29,57,80,40,21].map((height,j) => <i key={j} style={{ height: `${height}%` }} />)}</div><span className="lab-service__short">{short}</span><span className="lab-service__bolt">+</span></div>
              </div>
              <div className="lab-service__body">
                <p className="lab-service__eyebrow"><span>0{i + 1}</span> / {tag}</p><h3>{title}</h3>
                <UVText text={desc} hiddenText={uvHidden} uvColor={uvColor} className="lab-service__description" textSize="lab-service__description-copy" />
                <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                <StudioLink to={path} variant="text">Découvrir la prestation</StudioLink>
              </div>
            </article>)}
          </div>
        </section>

        <section className="lab-room" aria-labelledby="studio-room-title">
          <div className="lab-room__photo" data-parallax="0.13"><img src="/media/cave-spiral.webp" alt="Escalier et murs couverts de graffiti dans l’univers de la Cave" width="900" height="506" loading="lazy" decoding="async" /></div>
          <div className="lab-room__shade" aria-hidden="true" />
          <div className="studio-width lab-room__layout">
            <div className="lab-room__sign-frame" data-reveal><p className="studio-kicker"><span>03 /</span> Notre terrain de jeu</p><div className="lab-room__neon" data-ambient aria-hidden="true"><span>LA</span><strong>CAVE</strong><i className="lab-room__neon-glow">LA<br />CAVE</i></div><span className="lab-room__sign-note">LA CRÉATIVITÉ N’A PAS D’HORAIRES.</span></div>
            <div className="lab-room__copy" data-reveal><span className="lab-room__cross" aria-hidden="true"><StudioSymbol name="asterisk" /></span><h2 id="studio-room-title">Un lieu.<br />Des possibles.</h2><p>De la première prise au dernier réglage, on cherche ce qui fait ta signature.</p><p>Un espace pour essayer, recommencer, et sortir un morceau qui te ressemble.</p><StudioLink to="/artists" variant="ghost">Rencontrer le collectif</StudioLink></div>
          </div>
          <div className="studio-width lab-room__footer"><span>ENREGISTRÉ SOUS TERRE.</span><span>PENSÉ POUR SORTIR. <StudioSymbol name="arrow-up-right" /></span></div>
        </section>

        <section className="lab-manifesto" aria-labelledby="studio-values"><div className="studio-width lab-manifesto__layout">
          <div className="lab-manifesto__intro" data-reveal><p className="studio-kicker"><span>04 /</span> Le manifeste</p><h2 id="studio-values">Libre.<br />Comme<br /><em>ton son.</em></h2><span className="lab-manifesto__star" aria-hidden="true"><StudioSymbol name="asterisk" /></span><p>La façon MTNR : du caractère, des rencontres et la place d’aller ailleurs.</p></div>
          <div className="lab-values">{values.map(({title,desc,Icon},i) => <article key={title} data-reveal><div><span>0{i + 1}</span><Icon size={25} strokeWidth={1.3} aria-hidden="true" /></div><h3>{title}</h3><p>{desc}</p></article>)}</div>
        </div></section>

        <section className="lab-booking" aria-labelledby="studio-session-title"><div className="studio-width lab-booking__layout">
          <div className="lab-booking__copy" data-reveal><p className="studio-kicker"><span>05 /</span> On passe en cabine</p><h2 id="studio-session-title">À toi<br />le <span>micro.</span></h2></div>
          <div className="lab-booking__right"><div className="lab-paint lab-paint--booking" data-parallax="-0.1" data-ambient aria-hidden="true"><PaintSplash /></div><div className="lab-booking__note" data-reveal><span aria-hidden="true"><StudioSymbol name="arrow-up-right" /></span><p>Ton idée mérite<br />de prendre du volume.</p><StudioLink to="/book">Préparer une session</StudioLink><Link to="/contact" className="lab-booking__contact">Une question ? Parlons-en.</Link></div></div>
        </div></section>
      </main>
    </div>
    <Footer />
  </div>;
}
