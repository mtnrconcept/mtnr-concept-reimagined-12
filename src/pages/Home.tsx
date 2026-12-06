import { StudioSymbol } from "@/components/studio/StudioSymbol";
import { useEffect, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, AudioLines, Disc3, Mic2, SlidersHorizontal } from "lucide-react";
import Footer from "@/components/Footer";
import { StudioLink } from "@/components/StudioEditorial";
import { VinylScene } from "@/components/home/VinylScene";
import { useStudioMotion } from "@/hooks/useStudioMotion";
import { EditorialCards } from "@/components/EditorialLinks";

const services = [
  { title: "Enregistrement", path: "/enregistrement", label: "LA PREMIÈRE PRISE", text: "Ta voix, ton instrument, ton énergie. On capture ce qui fait la différence.", Icon: Mic2 },
  { title: "Mixage", path: "/mixage", label: "CHAQUE DÉTAIL COMPTE", text: "Du relief, de l’espace et de l’impact. Chaque piste trouve sa place.", Icon: SlidersHorizontal },
  { title: "Mastering", path: "/mastering", label: "LE DERNIER GESTE", text: "La dynamique et la cohérence pour faire sortir ton morceau au grand jour.", Icon: Disc3 },
  { title: "Production", path: "/production-musicale", label: "TON UNIVERS SONORE", text: "Une idée, une boucle, une direction. On construit la suite ensemble.", Icon: AudioLines },
];
const artists = [
  { name: "U.D Sensei", slug: "sensei", role: "Production / MC" },
  { name: "Mairo", slug: "mairo", role: "Production / Artiste" },
  { name: "Nevzed", slug: "nevzed", role: "Rap / Écriture" },
  { name: "Aray", slug: "aray", role: "Rap / Écriture" },
];

export default function Home() {
  const motionRef = useStudioMotion<HTMLDivElement>();
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, []);
  return <div ref={motionRef} className="studio-site studio-home depth-home">
    <main id="main-content" tabIndex={-1}>
      <section className="depth-hero" aria-labelledby="depth-hero-title">
        <div className="depth-hero__gridlines" aria-hidden="true" />
        <div className="studio-width">
          <div className="depth-hero__meta"><span><i /> MTNR CONCEPT / STUDIO INDÉPENDANT</span><span>GENÈVE — FRANCE <b><StudioSymbol name="arrow-up-right" /></b></span></div>
          <div className="depth-hero__layout">
            <div className="depth-hero__copy">
              <p className="depth-eyebrow"><span className="depth-cross" aria-hidden="true"><StudioSymbol name="asterisk" /></span> Bienvenue dans la Cave</p>
              <h1 id="depth-hero-title">Le son.<br /><span className="depth-outline">À l’état</span><br /><em>brut.</em><span className="depth-title-mark" aria-hidden="true"><StudioSymbol name="arrow-up-right" /></span></h1>
              <p className="depth-hero__lede">Sous terre, les idées prennent de l’ampleur.<br />Studio d’enregistrement à Genève.<br />Mixage, mastering & production.<br /><strong>Ton univers. Notre terrain de jeu.</strong></p>
              <div className="studio-actions"><StudioLink to="/book">Réserver une session</StudioLink><StudioLink to="/what-we-do" variant="text">Le studio</StudioLink></div>
            </div>
            <VinylScene />
          </div>
          <div className="depth-hero__bottom"><a href="#prestations"><span className="depth-scroll-icon"><ArrowDown size={18} aria-hidden="true" /></span> DESCENDRE DANS LA CAVE</a><span>INDÉPENDANT PAR NATURE. <b>BRUT PAR CHOIX.</b></span><span className="depth-coordinates">GENÈVE / SUR RENDEZ-VOUS</span></div>
        </div>
      </section>
      <div className="depth-ticker" aria-label="Créer, enregistrer, mixer, recommencer"><div><span>Créer.</span><i aria-hidden="true"><StudioSymbol name="asterisk" /></i><span>Enregistrer.</span><i aria-hidden="true"><StudioSymbol name="asterisk" /></i><span>Mixer.</span><i aria-hidden="true"><StudioSymbol name="asterisk" /></i><span>Recommencer.</span><i aria-hidden="true"><StudioSymbol name="asterisk" /></i></div></div>
      <section id="prestations" className="depth-services" aria-labelledby="depth-services-title">
        <div className="studio-width depth-services__layout">
          <div className="depth-services__intro" data-reveal>
            <p className="depth-eyebrow"><span>01 /</span> LE SON SE CONSTRUIT</p>
            <h2 id="depth-services-title">De l’idée<br />à la dernière<br /><em>vibration.</em></h2>
            <p>Un morceau ne rentre pas dans une case.<br />On l’accompagne, de la première intuition<br className="desktop-break" /> jusqu’au dernier détail.</p>
            <StudioLink to="/what-we-do" variant="text">Explorer nos prestations</StudioLink>
            <div className="depth-signal" aria-hidden="true">{[15, 28, 19, 40, 62, 36, 75, 96, 60, 45, 86, 100, 71, 44, 60, 37, 20, 30, 14].map((height, i) => <i key={i} style={{ "--bar-height": `${height}%` } as CSSProperties} />)}<span>LE SIGNAL / MTNR</span></div>
          </div>
          <div className="depth-service-list">{services.map(({ title, path, label, text, Icon }, index) => <Link to={path} key={title} className="depth-service" data-reveal>
            <span className="depth-service__number">0{index + 1}</span><div><span className="depth-service__label">{label}</span><h3>{title}</h3><p>{text}</p></div><div className="depth-service__icon"><Icon size={27} strokeWidth={1.3} aria-hidden="true" /><ArrowUpRight size={25} aria-hidden="true" /></div>
          </Link>)}</div>
        </div>
      </section>
      <section className="depth-cave" aria-labelledby="depth-cave-title">
        <div className="depth-cave__image" data-parallax="0.13"><img src="/media/cave-staircase.webp" alt="Escalier et murs couverts de graffiti dans la Cave" width="1260" height="709" loading="lazy" decoding="async" /></div><div className="depth-cave__shade" aria-hidden="true" />
        <div className="studio-width depth-cave__content"><p className="depth-eyebrow"><span>02 /</span> UN LIEU. UN ÉTAT D’ESPRIT.</p>
          <div className="depth-cave__layout"><h2 id="depth-cave-title" data-reveal>Sous terre.<br /><span>Hors cadre.</span></h2><div className="depth-cave__note" data-reveal><span className="depth-cave__asterisk" aria-hidden="true"><StudioSymbol name="asterisk" /></span><p>Des essais. Des rencontres.<br />Des morceaux qui prennent vie.</p><p>La Cave, c’est un espace indépendant pour chercher, se tromper, recommencer — et trouver un son qui n’appartient qu’à toi.</p><StudioLink to="/what-we-do" variant="ghost">Entrer dans le studio</StudioLink></div></div>
          <div className="depth-cave__bottom"><span>LA CAVE / MTNR CONCEPT</span><span>LE MATÉRIEL SERT L’IDÉE. TOUJOURS.</span></div>
        </div>
      </section>
      <section className="depth-crew studio-width" aria-labelledby="depth-crew-title">
        <div className="depth-section-head" data-reveal><div><p className="depth-eyebrow"><span>03 /</span> LES VOIX DE LA CAVE</p><h2 id="depth-crew-title">Des têtes.<br /><em>Du caractère.</em></h2></div><div><p>Des univers qui se croisent.<br />Une même liberté de créer.</p><StudioLink to="/artists" variant="text">Rencontrer le collectif</StudioLink></div></div>
        <div className="depth-crew__grid">{artists.map(({ name, slug, role }, index) => <div data-reveal key={name}>
          <Link to="/artists" className="depth-artist" data-tilt aria-label={`Découvrir ${name}`}><div className="depth-artist__image"><img src={`/media/artist-${slug}.webp`} srcSet={`/media/artist-${slug}-360.webp 360w, /media/artist-${slug}.webp 720w`} sizes="(max-width: 600px) 44vw, 23vw" alt={name} width="720" height="720" loading="lazy" decoding="async" /><span className="depth-artist__index">MTNR / 0{index + 1}</span><span className="depth-artist__arrow"><ArrowUpRight size={21} aria-hidden="true" /></span></div><div className="depth-artist__caption"><h3>{name}</h3><span>{role}</span></div></Link>
        </div>)}</div>
      </section>
      <section className="studio-content-band studio-width" aria-labelledby="home-studio-local">
        <p className="studio-kicker"><span>Genève /</span> Un studio, ta direction</p>
        <h2 id="home-studio-local">Un studio d’enregistrement à Genève.<br />Une place pour ton univers.</h2>
        <p>MTNR accompagne les artistes de Genève et de France voisine, de la première prise au morceau final. Tu peux venir avec un texte, une maquette ou des pistes déjà enregistrées : on définit ensemble le travail d’enregistrement, de mixage, de mastering ou de production dont ton projet a besoin.</p>
        <p>La Cave garde une part de mystère. Le studio reçoit sur rendez-vous et son adresse exacte est communiquée après échange et confirmation du projet.</p>
        <div className="studio-actions"><StudioLink to="/tarifs-studio" variant="ghost">Les tarifs et forfaits</StudioLink><StudioLink to="/a-propos" variant="text">L’esprit de la Cave</StudioLink></div>
      </section>
      <EditorialCards paths={["/guides/preparer-session-enregistrement", "/guides/difference-mixage-mastering", "/guides/exporter-pistes-mixage"]} label="Avant de monter le son" />
      <section className="depth-finale" aria-labelledby="depth-session-title"><div className="studio-width"><p className="depth-eyebrow"><span>04 /</span> LA SUITE S’ÉCRIT ENSEMBLE</p><div className="depth-finale__layout" data-reveal><h2 id="depth-session-title">On monte<br />le son<span>?</span></h2><div><p>Une idée en tête ?<br />Fais-lui une place dans la Cave.</p><StudioLink to="/book">Préparer ma session</StudioLink><Link className="depth-finale__contact" to="/contact">Une question ? Parlons-en <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div><div className="depth-finale__baseline"><span>ENREGISTRÉ SOUS TERRE.</span><span>PENSÉ POUR SORTIR. <StudioSymbol name="arrow-up-right" /></span></div></div></section>
    </main><Footer />
  </div>;
}
