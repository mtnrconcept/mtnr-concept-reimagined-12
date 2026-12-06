import { StudioSymbol } from "@/components/studio/StudioSymbol";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Check, Clock3, Mail, Pause, Play } from "lucide-react";
import Footer from "@/components/Footer";
import { SessionPass } from "@/components/studio/SessionPass";
import { studioEmail } from "@/lib/studio-brand";
import { offerPriceLabel, studioOffers } from "@/lib/studio-pricing";
import { useStudioMotion } from "@/hooks/useStudioMotion";
import { useAmbientMotion } from "@/hooks/useAmbientMotion";
import "@/styles/booking-depth.css";

const services = [
  { value: "recording", label: "Enregistrement studio" },
  { value: "mixage", label: "Mixage" },
  { value: "mastering", label: "Mastering" },
  { value: "production", label: "Production musicale" },
  { value: "beatmaking", label: "Beatmaking" },
  { value: "location", label: "Location du studio" },
] as const;
type Service = typeof services[number]["value"];
type ExtraService = "mixage" | "mastering";
type BookingValues = {
  blaze: string; email: string; service: Service | ""; duration: number;
  description: string; trackCount: string; additionalServices: ExtraService[];
  urgentDelivery: boolean; extraRevisions: boolean; offerId: string;
};
type FieldName = "blaze" | "email" | "service" | "description" | "duration" | "trackCount";
type Errors = Partial<Record<FieldName, string>>;
const extraLabels: Record<ExtraService, string> = { mixage: "Mixage", mastering: "Mastering" };
const initialValues: BookingValues = {
  blaze: "", email: "", service: "", duration: 60, description: "", trackCount: "1",
  additionalServices: [], urgentDelivery: false, extraRevisions: false, offerId: "",
};

function validateIdentity(values: BookingValues): Errors {
  const errors: Errors = {};
  const name = values.blaze.trim();
  const email = values.email.trim();
  if (name.length < 2 || name.length > 120) errors.blaze = "Indique un nom d’artiste ou un pseudo de 2 à 120 caractères.";
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) errors.email = "Indique une adresse e-mail valide, par exemple toi@exemple.com.";
  if (!services.some(service => service.value === values.service)) errors.service = "Choisis la prestation principale de ton projet.";
  return errors;
}
function validateProject(values: BookingValues): Errors {
  const errors: Errors = {};
  const tracks = Number(values.trackCount);
  if (!Number.isInteger(values.duration) || values.duration < 30 || values.duration > 240 || values.duration % 15 !== 0) errors.duration = "Choisis une durée de 30 à 240 minutes, par pas de 15 minutes.";
  if (values.service === "recording" && values.duration < 120) errors.duration = "Les sessions d’enregistrement commencent à 2 heures.";
  if (values.service === "recording" && (!values.trackCount.trim() || !Number.isSafeInteger(tracks) || tracks < 1)) errors.trackCount = "Indique un nombre entier de morceaux, au moins 1.";
  if (values.description.trim().length < 10) errors.description = "Décris ton projet en au moins 10 caractères.";
  else if (values.description.length > 1200) errors.description = "Ton message peut contenir au maximum 1 200 caractères.";
  return errors;
}
function durationLabel(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours ? `${hours} h${rest ? ` ${rest}` : ""}` : `${rest} min`;
}
function draftBody(values: BookingValues) {
  const extras = values.additionalServices.filter(value => value !== values.service);
  const offer = studioOffers.find(item => item.id === values.offerId);
  const details = [
    offer ? `Offre repérée : ${offer.name} — ${offerPriceLabel(offer)}` : "",
    offer ? `Périmètre : ${offer.scope.join(" ")}` : "",
    `Nom / blaze : ${values.blaze.trim()}`, `Adresse e-mail : ${values.email.trim()}`,
    `Prestation : ${services.find(service => service.value === values.service)?.label ?? "À préciser"}`,
    `Durée estimée : ${values.duration} minutes`,
    values.service === "recording" ? `Morceaux à enregistrer : ${values.trackCount}` : "",
    extras.length ? `Services supplémentaires souhaités : ${extras.map(value => extraLabels[value]).join(", ")}` : "",
    values.urgentDelivery ? "Livraison urgente souhaitée : 48 h, à confirmer avec le studio" : "",
    values.extraRevisions ? "Révisions supplémentaires souhaitées : +2" : "",
  ].filter(Boolean);
  return [...details, "", "Mon projet :", values.description.trim(), "", "Merci de me confirmer les disponibilités et les modalités pour ce projet."].join("\n");
}

export default function Book() {
  const { search } = useLocation();
  const [paused, setPaused] = useState(false);
  const ambientRef = useAmbientMotion<HTMLDivElement>({ paused });
  const motionRef = useStudioMotion<HTMLDivElement>();
  const formRef = useRef<HTMLFormElement>(null);
  const focusRequest = useRef<string | null>(null);
  const [values, setValues] = useState<BookingValues>(initialValues);
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Errors>({});
  const [announcement, setAnnouncement] = useState("");
  const [draftPrepared, setDraftPrepared] = useState(false);
  const selectedOffer = studioOffers.find(offer => offer.id === values.offerId);

  // Read the offer after hydration: a shared /book.html remains identical on the first render.
  useEffect(() => {
    const offerId = new URLSearchParams(search).get("offre");
    const offer = studioOffers.find(item => item.id === offerId);
    if (!offer) return;
    setValues(current => ({
      ...current, offerId: offer.id, service: offer.bookingService, duration: offer.duration,
      additionalServices: offer.id === "single" ? ["mixage", "mastering"] : [],
    }));
  }, [search]);

  useEffect(() => {
    const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  useEffect(() => {
    const id = focusRequest.current;
    if (!id) return;
    const field = formRef.current?.querySelector<HTMLElement>(`#${id}`);
    if (!field) return;
    focusRequest.current = null;
    field.focus({ preventScroll: true });
    field.scrollIntoView({ block: id === "booking-step-heading" ? "start" : "center", behavior: "instant" });
  }, [step, errors]);

  function updateValue<K extends keyof BookingValues>(name: K, value: BookingValues[K]) {
    setValues(current => ({ ...current, [name]: value }));
    setDraftPrepared(false);
    if (name in errors) setErrors(current => ({ ...current, [name]: undefined }));
  }
  function changeService(service: BookingValues["service"]) {
    setValues(current => ({ ...current, service, offerId: "", duration: service === "recording" ? Math.max(120, current.duration) : current.duration, additionalServices: current.additionalServices.filter(extra => extra !== service) }));
    setErrors(current => ({ ...current, service: undefined }));
    setDraftPrepared(false);
  }
  function toggleExtra(service: ExtraService, selected: boolean) {
    setValues(current => ({ ...current, additionalServices: selected
      ? [...current.additionalServices.filter(extra => extra !== service), service]
      : current.additionalServices.filter(extra => extra !== service) }));
    setDraftPrepared(false);
  }
  function identityErrors() {
    const next = validateIdentity(values);
    const email = formRef.current?.querySelector<HTMLInputElement>("#booking-email");
    if (email?.validity.typeMismatch) next.email = "Indique une adresse e-mail valide, par exemple toi@exemple.com.";
    return next;
  }
  function reportErrors(next: Errors, targetStep: 1 | 2) {
    const order: FieldName[] = targetStep === 1 ? ["blaze", "email", "service"] : ["duration", "trackCount", "description"];
    const first = order.find(field => next[field]);
    focusRequest.current = first ? `booking-${first}` : "booking-step-heading";
    setErrors(next); setStep(targetStep);
    setAnnouncement(`Vérifie ${Object.keys(next).length > 1 ? "les champs indiqués" : "le champ indiqué"} avant de continuer.`);
  }
  function goToDetails() {
    const next = identityErrors();
    if (Object.keys(next).length) { reportErrors(next, 1); return; }
    focusRequest.current = "booking-step-heading";
    setErrors({}); setStep(2);
    setAnnouncement("Étape 2 sur 2 : ton projet. Tes informations sont conservées.");
  }
  function goBack() {
    focusRequest.current = "booking-step-heading";
    setErrors({}); setStep(1);
    setAnnouncement("Étape 1 sur 2 : tes informations. Les détails de ton projet sont conservés.");
  }
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1) { goToDetails(); return; }
    const identity = identityErrors();
    if (Object.keys(identity).length) { reportErrors(identity, 1); return; }
    const project = validateProject(values);
    if (Object.keys(project).length) { reportErrors(project, 2); return; }
    setErrors({}); setDraftPrepared(true); setAnnouncement("");
    window.location.href = `mailto:${studioEmail}?subject=${encodeURIComponent("Demande de session MTNR Studio")}&body=${encodeURIComponent(draftBody(values))}`;
  }

  const currentService = services.find(service => service.value === values.service)?.label;
  const extras = values.additionalServices.filter(extra => extra !== values.service);
  const optionCount = extras.length + Number(values.urgentDelivery) + Number(values.extraRevisions);
  const fieldError = (field: FieldName) => errors[field] ? <p id={`booking-${field}-error`} className="booking-field-error">{errors[field]}</p> : null;

  return <div ref={ambientRef} className="studio-site studio-inner booking-page" data-book-paused={paused}>
    <div ref={motionRef}><main id="main-content" tabIndex={-1}>
      <header className="booking-hero"><div className="booking-hero__grid" aria-hidden="true" /><div className="studio-width">
        <div className="booking-hero__topline"><p className="studio-kicker"><span>04 /</span> La Cave / Sessions</p><span>UNE IDÉE. UNE PRISE. TA SIGNATURE.</span><button type="button" className="booking-motion-toggle" onClick={() => setPaused(current => !current)} aria-pressed={paused} aria-label={paused ? "Reprendre les animations" : "Mettre toutes les animations en pause"}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}<span>{paused ? "Reprendre" : "Animations"}</span></button></div>
        <div className="booking-hero__layout"><div className="booking-hero__copy"><p className="booking-eyebrow"><i /> LE SON COMMENCE ICI.</p><h1>Ta<br /><span className="booking-outline">prochaine</span><br /><span className="booking-neon" data-ambient>prise.<span aria-hidden="true" className="booking-neon__glow">prise.</span></span></h1><p className="booking-hero__lede">Une voix à poser. Un morceau à finir.<br />Un univers à construire.<br /><strong>Raconte-nous ce que tu as en tête.</strong></p><div className="studio-actions"><a href="#booking-request" className="studio-button studio-button--primary">Préparer ma demande <ArrowDown size={17} aria-hidden="true" /></a><Link to="/what-we-do" className="booking-inline-link">Le studio <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div>
          <div className="booking-hero__art"><div className="booking-paint" data-parallax="-0.1" data-ambient aria-hidden="true"><img src="/media/studio-paint-splash-1024.webp" srcSet="/media/studio-paint-splash-640.webp 640w, /media/studio-paint-splash-1024.webp 1024w" sizes="(max-width: 600px) 100vw, 55vw" width="1024" height="683" alt="" decoding="async" draggable={false} /></div><SessionPass /></div>
        </div><div className="booking-hero__bottom"><span>GENÈVE <StudioSymbol name="arrow-left-right" /> FRANCE</span><span>DU BRIEF À LA CABINE.</span><span>DEUX ÉTAPES POUR EN PARLER. <StudioSymbol name="arrow-down-right" /></span></div>
      </div></header>

      <section id="booking-request" className="booking-request" aria-labelledby="booking-request-title"><div className="studio-width">
        <div className="booking-section-heading"><div><p className="booking-eyebrow"><span>01 /</span> PRÉPARONS LE TERRAIN</p><h2 id="booking-request-title">Ton prochain<br /><em>point de départ.</em></h2></div><p>Deux étapes pour préparer ton e-mail.<br />Le studio te répondra sur les disponibilités.<br /><strong>Aucun créneau n’est réservé ici.</strong></p></div>
        <div className="booking-layout"><div className="booking-form-shell">
          <nav className="booking-steps" aria-label="Étapes de la demande"><ol><li className={step === 1 ? "is-current" : "is-complete"}><button type="button" aria-current={step === 1 ? "step" : undefined} onClick={step === 2 ? goBack : undefined}><span>{step === 2 ? <Check size={17} aria-hidden="true" /> : "01"}</span><span>Tes informations<small>Qui porte le projet ?</small></span></button></li><li className={step === 2 ? "is-current" : ""}><button type="button" aria-current={step === 2 ? "step" : undefined} onClick={step === 1 ? goToDetails : undefined}><span>02</span><span>Ton projet<small>Ce qu’on va créer.</small></span></button></li></ol></nav>
          <div className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</div>
          <form ref={formRef} noValidate onSubmit={handleSubmit} aria-describedby="booking-draft-note">
            <div className="booking-form-heading"><span>ÉTAPE {step} / 2</span><h3 id="booking-step-heading" tabIndex={-1}>{step === 1 ? "Fais les présentations." : "Donne-nous le ton."}</h3><p>{step === 1 ? "Ton nom, ton contact, le point de départ de la session." : "La durée, les détails et les petits plus qui comptent."}</p></div>
            {step === 1 ? <div className="booking-fields">
              <div className="booking-fields__pair"><div className="booking-field"><label htmlFor="booking-blaze">Nom d’artiste / blaze <span>*</span></label><input id="booking-blaze" name="blaze" type="text" autoComplete="nickname" placeholder="Ton nom ou ton pseudo" required minLength={2} maxLength={120} value={values.blaze} onChange={event => updateValue("blaze", event.target.value)} aria-invalid={Boolean(errors.blaze)} aria-describedby={errors.blaze ? "booking-blaze-error" : undefined} />{fieldError("blaze")}</div><div className="booking-field"><label htmlFor="booking-email">Adresse e-mail <span>*</span></label><input id="booking-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="toi@exemple.com" required maxLength={254} value={values.email} onChange={event => updateValue("email", event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "booking-email-error" : undefined} />{fieldError("email")}</div></div>
              <div className="booking-field"><label htmlFor="booking-service">Prestation principale <span>*</span></label><select id="booking-service" name="service" required value={values.service} onChange={event => changeService(event.target.value as BookingValues["service"])} aria-invalid={Boolean(errors.service)} aria-describedby={`booking-service-help${errors.service ? " booking-service-error" : ""}`}><option value="">Choisir une prestation</option>{services.map(service => <option key={service.value} value={service.value}>{service.label}</option>)}</select><p className="booking-field-help" id="booking-service-help">Tu pourras ajouter le mixage ou le mastering à l’étape suivante.</p>{fieldError("service")}</div>
              <div className="booking-form-actions booking-form-actions--next"><span>* Champs obligatoires</span><button type="submit" className="studio-button studio-button--primary">Parler de mon projet <ArrowRight size={17} aria-hidden="true" /></button></div>
            </div> : <div className="booking-fields">
              <div className="booking-field booking-duration"><div className="booking-duration__heading"><label htmlFor="booking-duration"><Clock3 size={17} aria-hidden="true" /> Durée estimée <span>*</span></label><output htmlFor="booking-duration">{durationLabel(values.duration)}</output></div><input id="booking-duration" name="duration" type="range" min={values.service === "recording" ? 120 : 30} max={240} step={15} value={values.duration} onChange={event => updateValue("duration", Number(event.target.value))} aria-valuetext={`${values.duration} minutes`} aria-invalid={Boolean(errors.duration)} aria-describedby={`booking-duration-help${errors.duration ? " booking-duration-error" : ""}`} /><div className="booking-duration__scale"><span>{values.service === "recording" ? "2 h" : "30 min"}</span><span>{values.service === "recording" ? "3 h" : "2 h"}</span><span>4 h</span></div><p className="booking-field-help" id="booking-duration-help">Une estimation pour démarrer la discussion. {values.service === "recording" ? "De 2 à 4 h" : "De 30 min à 4 h"}, par pas de 15 min.</p>{fieldError("duration")}</div>
              {values.service === "recording" && <div className="booking-field booking-track-count"><label htmlFor="booking-trackCount">Nombre de morceaux à enregistrer <span>*</span></label><input id="booking-trackCount" name="trackCount" type="number" inputMode="numeric" min={1} step={1} required value={values.trackCount} onChange={event => updateValue("trackCount", event.target.value)} aria-invalid={Boolean(errors.trackCount)} aria-describedby={errors.trackCount ? "booking-trackCount-error" : undefined} />{fieldError("trackCount")}</div>}
              <fieldset className="booking-options"><legend>Les petits plus <span>Facultatif</span></legend><p>Indique tes besoins. Les modalités seront confirmées avec le studio.</p><div>
                {values.service !== "mixage" && <label><input type="checkbox" name="additionalServices" value="mixage" checked={extras.includes("mixage")} onChange={event => toggleExtra("mixage", event.target.checked)} /><span>Mixage en complément</span></label>}
                {values.service !== "mastering" && <label><input type="checkbox" name="additionalServices" value="mastering" checked={extras.includes("mastering")} onChange={event => toggleExtra("mastering", event.target.checked)} /><span>Mastering en complément</span></label>}
                <label><input type="checkbox" name="urgentDelivery" checked={values.urgentDelivery} onChange={event => updateValue("urgentDelivery", event.target.checked)} /><span>Livraison urgente <small>48 h souhaitées</small></span></label>
                <label><input type="checkbox" name="extraRevisions" checked={values.extraRevisions} onChange={event => updateValue("extraRevisions", event.target.checked)} /><span>Révisions supplémentaires <small>+2 révisions</small></span></label>
              </div></fieldset>
              <div className="booking-field"><label htmlFor="booking-description">Raconte ton projet <span>*</span></label><textarea id="booking-description" name="description" rows={6} minLength={10} maxLength={1200} required placeholder="Le morceau, tes influences, ce que tu veux créer, les détails qui comptent…" value={values.description} onChange={event => updateValue("description", event.target.value)} aria-invalid={Boolean(errors.description)} aria-describedby={`booking-description-help${errors.description ? " booking-description-error" : ""}`} /><div className="booking-field-meta"><p id="booking-description-help">Entre 10 et 1 200 caractères.</p><span>{values.description.length} / 1 200</span></div>{fieldError("description")}</div>
              <details className="booking-message-preview"><summary>Relire le texte de mon e-mail <ArrowDown size={14} aria-hidden="true" /></summary><textarea readOnly rows={9} value={draftBody(values)} aria-label="Texte du brouillon de demande" /><p>Tu peux aussi copier ce texte et écrire à <a href={`mailto:${studioEmail}`}>{studioEmail}</a>.</p></details>
              <div className="booking-form-actions"><button type="button" className="booking-back" onClick={goBack}><ArrowLeft size={16} aria-hidden="true" /> Retour</button><button type="submit" className="studio-button studio-button--primary">Ouvrir mon application e-mail <Mail size={17} aria-hidden="true" /></button></div>
              {draftPrepared && <div className="booking-draft-status" role="status"><Mail size={21} aria-hidden="true" /><div><strong>Le brouillon est prêt.</strong><p>Si ton application e-mail s’est ouverte, relis puis envoie ta demande. Le site n’a rien envoyé et aucun créneau n’est confirmé.</p></div></div>}
            </div>}
            {selectedOffer && <div className="booking-offer-note"><strong>{selectedOffer.name} · {offerPriceLabel(selectedOffer)}</strong><p>{selectedOffer.scope[0]} Les modalités et le total seront confirmés avant le travail.</p><Link to="/tarifs-studio">Relire le périmètre de l’offre</Link></div>}
            <p className="booking-field-help">Les sessions d’enregistrement commencent à 2 h. <Link to="/tarifs-studio">Consulter les tarifs et forfaits.</Link></p>
            <p id="booking-draft-note" className="booking-draft-note"><Mail size={15} aria-hidden="true" /><span>Ce formulaire prépare un brouillon dans ton application e-mail. Tu gardes la main sur son envoi.</span></p>
          </form>
        </div>
        <aside className="booking-summary" aria-labelledby="booking-summary-title"><div className="booking-summary__heading"><AudioLines size={27} strokeWidth={1.3} aria-hidden="true" /><span>LE BRIEF / EN PRÉPARATION</span></div><h3 id="booking-summary-title">Ton projet,<br /><em>en quelques lignes.</em></h3><dl><div><dt>Prestation</dt><dd>{currentService ?? "À choisir"}</dd></div><div><dt>Durée envisagée</dt><dd>{durationLabel(values.duration)}</dd></div>{values.service === "recording" && <div><dt>Morceaux</dt><dd>{Number.isSafeInteger(Number(values.trackCount)) && Number(values.trackCount) > 0 ? values.trackCount : "À préciser"}</dd></div>}<div><dt>Options</dt><dd>{optionCount ? <ul>{extras.map(extra => <li key={extra}>{extraLabels[extra]}</li>)}{values.urgentDelivery && <li>Urgence : 48 h souhaitées</li>}{values.extraRevisions && <li>2 révisions supplémentaires</li>}</ul> : "Aucune pour le moment"}</dd></div></dl><div className="booking-summary__next"><span>ET ENSUITE ?</span><ol><li><span>01</span>Tu relis et envoies ton e-mail.</li><li><span>02</span>Le studio te répond.</li><li><span>03</span>Vous confirmez les modalités ensemble.</li></ol></div><p className="booking-summary__note">Cette demande ne confirme ni disponibilité, ni tarif, ni réservation.</p><Link to="/contact" className="booking-summary__contact">Une question avant ? <ArrowUpRight size={16} aria-hidden="true" /></Link></aside>
        </div>
      </div></section>
      <section className="booking-outro studio-width"><span aria-hidden="true"><StudioSymbol name="asterisk" /></span><div><p>TOUT COMMENCE PAR UN ÉCHANGE.</p><h2>Le reste se joue<br /><em>dans la Cave.</em></h2></div><Link to="/artists" className="booking-inline-link">Rencontrer le collectif <ArrowUpRight size={17} aria-hidden="true" /></Link></section>
    </main></div><Footer />
  </div>;
}
