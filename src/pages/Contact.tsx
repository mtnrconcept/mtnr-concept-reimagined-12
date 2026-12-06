import { StudioSymbol } from "@/components/studio/StudioSymbol";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowDown, ArrowUpRight, Mail, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { ContactSignal } from "@/components/studio/ContactSignal";
import { useAmbientMotion } from "@/hooks/useAmbientMotion";
import { useStudioMotion } from "@/hooks/useStudioMotion";
import { studioEmail } from "@/lib/studio-brand";
import "@/styles/contact-depth.css";

export default function Contact() {
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [messageLength, setMessageLength] = useState(0);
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

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Contact MTNR Studio");
    const body = encodeURIComponent(`Nom / crew : ${form.get("name")}\nEmail : ${form.get("email")}\n\n${form.get("message")}`);
    setDraftPrepared(true);
    window.location.href = `mailto:${studioEmail}?subject=${subject}&body=${body}`;
  }

  return <div ref={ambientRef} className="studio-site studio-inner contact-page" data-effects-paused={paused}>
    <div ref={motionRef}>
      <main id="main-content" tabIndex={-1}>
        <header className="contact-hero">
          <div className="contact-hero__grid" aria-hidden="true" />
          <div className="studio-width">
            <div className="contact-hero__topline">
              <p className="studio-kicker"><span>03 /</span> La Cave / Contact</p>
              <span className="contact-hero__frequency">LES IDÉES CIRCULENT. <b><StudioSymbol name="arrow-up-right" /></b></span>
              <button className="contact-motion-toggle" type="button" onClick={() => setPaused(value => !value)}
                aria-pressed={paused} aria-label={paused ? "Reprendre les animations" : "Mettre les animations en pause"}>
                {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                <span>{paused ? "Reprendre" : "Pause"}</span>
              </button>
            </div>
            <div className="contact-hero__layout">
              <div className="contact-hero__copy">
                <p className="contact-eyebrow"><i aria-hidden="true" /> UNE IDÉE. UNE CONVERSATION.</p>
                <h1><span>On se</span><br /><span className="contact-neon" data-ambient>parle<span className="contact-neon__glow" aria-hidden="true">parle</span></span> <span className="contact-hero__question">?</span></h1>
                <p className="contact-hero__lede">Un morceau à finir, une session en tête ou une idée de collaboration ? Tout peut commencer par quelques mots.</p>
                <div className="contact-hero__actions">
                  <a className="studio-button studio-button--primary" href="#contact-form">Écrire au studio <ArrowDown size={17} aria-hidden="true" /></a>
                  <Link className="contact-text-link" to="/book">Préparer une session <ArrowUpRight size={17} aria-hidden="true" /></Link>
                </div>
              </div>
              <div className="contact-hero__art">
                <div className="contact-paint" data-parallax="-0.11" data-ambient aria-hidden="true">
                  <img src="/media/studio-paint-splash-1024.webp" srcSet="/media/studio-paint-splash-640.webp 640w, /media/studio-paint-splash-1024.webp 1024w"
                    sizes="(max-width: 700px) 100vw, 55vw" width="1024" height="683" alt="" decoding="async" draggable={false} />
                </div>
                <ContactSignal />
                <div className="contact-hero__tag" data-parallax="0.12" aria-hidden="true"><span>LA CAVE / MTNR</span><strong>Branche<br />ton idée.</strong><i><StudioSymbol name="arrow-up-right" /></i></div>
              </div>
            </div>
            <div className="contact-hero__baseline"><span>GENÈVE <StudioSymbol name="arrow-left-right" /> FRANCE</span><span>À L’ÉCOUTE DE TON UNIVERS.</span><a href="#contact-form">La première ligne <ArrowDown size={14} aria-hidden="true" /></a></div>
          </div>
        </header>

        <section className="contact-desk" aria-labelledby="contact-desk-heading">
          <div className="studio-width contact-desk__layout">
            <aside className="contact-details" aria-label="Coordonnées et conseils">
              <p className="contact-section-label"><span>01 /</span> LIGNE DIRECTE</p>
              <h2 id="contact-desk-heading">Fais passer<br /><em>le signal.</em></h2>
              <p>Ton projet n’a pas besoin d’être déjà ficelé. Une piste, une référence, une envie : raconte-nous où tu veux aller.</p>
              <div className="contact-address">
                <span><Mail size={17} aria-hidden="true" /> E-MAIL DU STUDIO</span>
                <a href={`mailto:${studioEmail}`}>{studioEmail}<ArrowUpRight size={19} aria-hidden="true" /></a>
                <p>Tu préfères écrire directement ? Cette adresse ouvre aussi ton application e-mail.</p>
              </div>
              <div className="contact-address">
                <span>GENÈVE · ACCÈS SUR RENDEZ-VOUS</span>
                <p>La Cave accueille les artistes de Genève et de France voisine. Pour préserver l’intimité du lieu, l’adresse exacte est communiquée après échange et confirmation de ton projet.</p>
                <Link to="/tarifs-studio" className="contact-text-link">Consulter les tarifs <ArrowUpRight size={16} aria-hidden="true" /></Link>
              </div>
              <div className="contact-tip"><span aria-hidden="true"><StudioSymbol name="asterisk" /></span><p>Un lien vers ton son, quelques références ou les grandes lignes de ton idée : de quoi lancer la conversation.</p></div>
            </aside>

            <form id="contact-form" className="contact-form" onSubmit={openDraft} onInput={() => setDraftPrepared(false)} aria-labelledby="contact-form-heading" aria-describedby="contact-draft-note contact-required-note">
              <div className="contact-form__header"><span>MTNR / NOUVEAU MESSAGE</span><span aria-hidden="true"><StudioSymbol name="arrow-up-right" /></span></div>
              <h2 id="contact-form-heading">À toi la parole.</h2>
              <p id="contact-required-note" className="contact-form__intro">Tous les champs sont obligatoires.</p>
              <div className="contact-form__fields">
                <label htmlFor="contact-name">Nom / crew<input type="text" id="contact-name" name="name" autoComplete="name" required maxLength={120} placeholder="Ton nom ou celui de ton crew" /></label>
                <label htmlFor="contact-email">Adresse e-mail<input type="email" id="contact-email" name="email" autoComplete="email" inputMode="email" spellCheck={false} required maxLength={254} placeholder="toi@exemple.com" /></label>
              </div>
              <label htmlFor="contact-message">Ton message<textarea id="contact-message" name="message" rows={6} required maxLength={1500}
                placeholder="Ton idée, le son que tu cherches, ce que tu as déjà…" aria-describedby="contact-message-count"
                onChange={event => setMessageLength(event.currentTarget.value.length)} /></label>
              <p id="contact-message-count" className="contact-form__count">{messageLength.toLocaleString("fr-FR")} / 1 500 caractères</p>
              <div className="contact-form__draft-note"><Mail size={18} aria-hidden="true" /><p id="contact-draft-note">Ce formulaire prépare un brouillon. Tu pourras le relire et l’envoyer depuis ton application e-mail.</p></div>
              <button type="submit" className="studio-button studio-button--primary contact-form__submit">Préparer mon e-mail <ArrowUpRight size={19} aria-hidden="true" /></button>
              {draftPrepared && <p className="contact-form__status" role="status">Aucun message n’a été envoyé par le site. Termine l’envoi dans ton application e-mail. Si elle ne s’ouvre pas, copie ton message et écris-nous directement à <a href={`mailto:${studioEmail}`}>{studioEmail}</a>.</p>}
            </form>
          </div>
        </section>

        <section className="contact-next studio-width" aria-labelledby="contact-next-heading">
          <div className="contact-next__heading" data-reveal><p className="contact-section-label"><span>02 /</span> LA SUITE</p><h2 id="contact-next-heading">Déjà une piste ?</h2></div>
          <div className="contact-next__links">
            <Link to="/book" className="contact-next__link" data-reveal><span>01 / PASSER EN CABINE</span><strong>Préparer une session</strong><p>Pose les premières bases de ton prochain passage au studio.</p><ArrowUpRight size={27} aria-hidden="true" /></Link>
            <Link to="/what-we-do" className="contact-next__link" data-reveal><span>02 / EXPLORER LE STUDIO</span><strong>Découvrir les prestations</strong><p>Enregistrement, mixage, mastering et production musicale.</p><ArrowUpRight size={27} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
    </div>
    <Footer />
  </div>;
}
