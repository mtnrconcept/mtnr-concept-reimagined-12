import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import { StudioPageIntro } from "@/components/StudioEditorial";
import { studioEmail } from "@/lib/studio-brand";

export default function Contact() {
  const [draftOpened, setDraftOpened] = useState(false);
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, []);
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Contact MTNR Studio");
    const body = encodeURIComponent(`Nom / crew : ${form.get("name")}\nEmail : ${form.get("email")}\n\n${form.get("message")}`);
    setDraftOpened(true);
    window.location.href = `mailto:${studioEmail}?subject=${subject}&body=${body}`;
  }

  return <div className="studio-site studio-inner">
    <main id="main-content" tabIndex={-1}>
      <StudioPageIntro number="03" label="La Cave / Contact" title="On se parle ?" image="/media/cave-spiral.webp">
        <p>Un morceau à finir, une session en tête ou une idée de collaboration ? Écris-nous.</p>
      </StudioPageIntro>
      <div className="studio-width studio-inner__body studio-form-layout">
        <aside aria-label="Coordonnées">
          <p className="studio-kicker"><span>●</span> MTNR Studio</p>
          <h2 className="studio-subhead">Ligne directe.</h2>
          <p>Tu peux aussi nous écrire directement, sans passer par le formulaire.</p>
          <a className="studio-contact-inline" href={`mailto:${studioEmail}`}>{studioEmail}</a>
        </aside>
        <form className="studio-panel studio-contact-form" onSubmit={openDraft} aria-describedby="contact-draft-note">
          <h2 className="studio-subhead">Ton message.</h2>
          <label htmlFor="contact-name">Nom / crew<input type="text" id="contact-name" name="name" autoComplete="name" required maxLength={120} /></label>
          <label htmlFor="contact-email">Adresse e-mail<input type="email" id="contact-email" name="email" autoComplete="email" required maxLength={254} /></label>
          <label htmlFor="contact-message">Message<textarea id="contact-message" name="message" rows={6} required maxLength={1500} /></label>
          <p id="contact-draft-note" className="studio-form-note">Ce formulaire prépare un brouillon. Tu pourras le relire et l’envoyer depuis ton application e-mail.</p>
          <button type="submit" className="studio-button studio-button--primary">Ouvrir mon application e-mail <ArrowUpRight size={18} aria-hidden="true" /></button>
          {draftOpened && <p className="studio-form-note" role="status">Aucun message n’a été envoyé par le site. Si l’application ne s’ouvre pas, copie ton message et écris-nous directement.</p>}
        </form>
      </div>
    </main>
    <Footer />
  </div>;
}
