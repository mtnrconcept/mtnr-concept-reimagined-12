import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { offerPriceLabel, pricingNotes, serviceOffer, studioOffers } from "@/lib/studio-pricing";

export function ServiceRate({ path }: { path: string }) {
  const offer = serviceOffer(path);
  if (!offer) return null;
  return <div className="editorial-service-rate"><strong>{offerPriceLabel(offer)}</strong><p>{offer.scope[0]}</p><Link to="/tarifs-studio">Voir le périmètre et les forfaits<ArrowUpRight size={15} aria-hidden="true" /></Link></div>;
}

export function StudioPricing() {
  return <section className="studio-pricing studio-width" id="grille-tarifaire" aria-labelledby="studio-pricing-title">
    <div className="editorial-section-head" data-reveal><p className="studio-kicker">Les tarifs de la Cave / CHF</p><h2 id="studio-pricing-title">Un cadre clair.<br />De la place pour créer.</h2><p>Choisis une prestation ou un forfait. Le projet, le créneau et le total sont confirmés lors de notre échange.</p></div>
    <div className="studio-pricing-grid" data-reveal>{studioOffers.filter(offer => !offer.pack).map((offer, index) => <article className="studio-price-card" key={offer.id} data-tilt>
      <span className="studio-price-card__serial" aria-hidden="true">STUDIO / 0{index + 1}<i /></span>
      <h3>{offer.name}</h3><p className="studio-price-card__amount">{offer.startsAt && <small>À partir de</small>}<strong>{offer.amount}<span> CHF</span></strong><span>{offer.unit}</span></p>
      <ul>{offer.scope.map(line => <li key={line}><Check size={15} aria-hidden="true" /><span>{line}</span></li>)}</ul><p className="studio-price-card__note">{offer.note}</p><Link to={`/book?offre=${offer.id}`} className="editorial-text-link">Préparer ma demande<ArrowUpRight size={17} aria-hidden="true" /></Link>
    </article>)}</div>
    <div className="studio-pack-heading" data-reveal><p className="studio-kicker">Les forfaits</p><h3>Plus loin, ensemble.</h3></div>
    <div className="studio-pack-grid" data-reveal>{studioOffers.filter(offer => offer.pack).map((offer, index) => <article className="studio-price-card studio-price-card--pack" key={offer.id} data-tilt>
      <span className="studio-price-card__serial" aria-hidden="true">SESSION / 0{index + 1}<i /></span>
      <h3>{offer.name}</h3><p className="studio-price-card__amount"><strong>{offer.amount}<span> CHF</span></strong><span>{offer.unit}</span></p><ul>{offer.scope.map(line => <li key={line}><Check size={15} aria-hidden="true" /><span>{line}</span></li>)}</ul><p className="studio-price-card__note">{offer.note}</p><Link to={`/book?offre=${offer.id}`} className="editorial-text-link">Demander ce forfait<ArrowUpRight size={17} aria-hidden="true" /></Link>
    </article>)}</div>
    <div className="studio-pricing-notes"><h3>Avant de commencer</h3>{pricingNotes.map(note => <p key={note}>{note}</p>)}</div>
  </section>;
}
