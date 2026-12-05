import { useEffect } from "react";
import Footer from "@/components/Footer";
import { StudioLink } from "@/components/StudioEditorial";
import UVHiddenMessage from "@/components/effects/UVHiddenMessage";
import UVText from "@/components/effects/UVText";

const services = [
  { title: "Enregistrement", label: "01 / CAPTURE", text: "Une cabine traitée et une prise de son attentive, pour laisser toute la place à ta voix." },
  { title: "Mixage", label: "02 / ÉQUILIBRE", text: "De la profondeur, du relief et de l’impact, sans gommer le caractère du morceau." },
  { title: "Mastering", label: "03 / FINITION", text: "Le dernier réglage avant la sortie : dynamique, cohérence et niveau." },
  { title: "Production", label: "04 / CRÉATION", text: "Instrus, arrangements et direction artistique pour façonner un univers à toi." },
];

const artists = [
  { name: "U.D Sensei", src: "/lovable-uploads/211284ce-8851-4248-8f65-0ea7e3c0c8ff.png" },
  { name: "Mairo", src: "/lovable-uploads/5688334d-9fa2-4439-9453-5a5b9cde0c81.png" },
  { name: "Nevzed", src: "/lovable-uploads/62a9a9d9-c7b1-4cce-b401-180c42e9a514.png" },
  { name: "Aray", src: "/lovable-uploads/07c10d93-651e-4ab2-a2d1-66268cbb231b.png" },
];

export default function Home() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <div className="studio-site studio-home">
    <main id="main-content" tabIndex={-1}>
      <section className="studio-hero" aria-labelledby="studio-hero-title">
        <div className="studio-width">
          <div className="studio-hero__top"><span><i aria-hidden="true" /> STUDIO INDÉPENDANT</span><span>GENÈVE / FRANCE</span></div>
          <div className="studio-hero__grid">
            <div className="studio-hero__copy">
              <p className="studio-kicker"><span>01 /</span> Bienvenue dans la Cave</p>
              <h1 id="studio-hero-title">Du son.<br /><em>Sans vernis.</em></h1>
              <p className="studio-hero__lede">MTNR Studio, de la première prise au master. Un lieu pour produire, enregistrer et travailler ton son sans le dénaturer.</p>
              <div className="studio-actions"><StudioLink to="/book">Réserver une session</StudioLink><StudioLink to="/what-we-do" variant="ghost">Découvrir le studio</StudioLink></div>
            </div>
            <figure className="studio-hero__photo">
              <img src="/media/cave-staircase.webp" alt="Escalier sombre de la Cave, sous une lumière de scène" width="1260" height="709" fetchPriority="high" />
              <img className="studio-hero__stamp" src="/lovable-uploads/5dff4cb1-c478-4ac7-814d-75617b46e725.png" alt="" width="500" height="500" />
              <figcaption><span>FIG. 01 <b>↘</b> ENTRÉE DE LA CAVE</span><span>MTNR / STUDIO</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="studio-trackbar" aria-label="Prestations proposées"><div className="studio-width">
        <span>Enregistrement</span><i>✦</i><span>Mixage</span><i>✦</i><span>Mastering</span><i>✦</i><span>Production</span>
      </div></div>

      <section className="studio-section studio-width" aria-labelledby="studio-services-title">
        <div className="studio-section__head">
          <div><p className="studio-kicker"><span>02 /</span> Les prestations</p><h2 id="studio-services-title">Du premier take<br />à la dernière piste.</h2></div>
          <StudioLink to="/what-we-do" variant="text">Toutes les prestations</StudioLink>
        </div>
        <div className="studio-service-grid">{services.map(({ title, label, text }) => <article className="studio-service" key={title}>
          <p className="studio-kicker">{label}</p><h3>{title}</h3><p>{text}</p>
        </article>)}</div>
      </section>

      <section className="studio-band" aria-labelledby="studio-cave-title">
        <div className="studio-width studio-band__grid">
          <img src="/media/cave-spiral.webp" alt="Escalier en colimaçon dans la Cave" width="900" height="506" loading="lazy" />
          <div><p className="studio-kicker"><span>03 /</span> L’esprit MTNR</p>
            <h2 id="studio-cave-title">Pas de recette.<br />Un vrai terrain de jeu.</h2>
            <p>On tient à l’indépendance, aux essais qui bousculent et aux rencontres qui font avancer un morceau. Le matériel est là pour servir l’idée, jamais l’inverse.</p>
            <StudioLink to="/contact" variant="ghost">Parlons de ton projet</StudioLink>
          </div>
        </div>
      </section>

      <section className="studio-section studio-width" aria-labelledby="studio-artists-title">
        <div className="studio-section__head">
          <div><p className="studio-kicker"><span>04 /</span> Le collectif</p><h2 id="studio-artists-title">Les voix de la Cave.</h2></div>
          <StudioLink to="/artists" variant="text">Voir les artistes</StudioLink>
        </div>
        <div className="studio-roster">{artists.map(({ name, src }, index) => <figure key={name}>
          <img src={src} alt="" width="480" height="480" loading="lazy" decoding="async" />
          <figcaption><span>{name}</span><span aria-hidden="true">0{index + 1}</span></figcaption>
        </figure>)}</div>
      </section>

      <section className="studio-finale" aria-labelledby="studio-session-title">
        <div className="studio-width studio-finale__grid">
          <div><p className="studio-kicker"><span>05 /</span> Prochaine prise</p><h2 id="studio-session-title">On fait quoi<br />comme son ?</h2></div>
          <StudioLink to="/book">Préparer une session</StudioLink>
        </div>
      </section>
      <div className="studio-uv-slot">
        <UVText text="" hiddenText="ACCESS CODE: MTNR-2024" uvColor="#D2FF3F" />
        <UVHiddenMessage message="CODES SECRETS: STUDIO 451 • CAVE 872 • MIXAGE 339" color="#9b87f5" className="top-2 left-1/2 -translate-x-1/2" />
        <UVHiddenMessage message="RENDEZ-VOUS LE 13 TOUS LES MOIS • MINUIT • CODE VESTIMENTAIRE: NOIR" color="#D946EF" className="bottom-1 left-1/2 -translate-x-1/2" fontSize="0.8rem" />
      </div>
    </main>
    <Footer />
  </div>;
}
